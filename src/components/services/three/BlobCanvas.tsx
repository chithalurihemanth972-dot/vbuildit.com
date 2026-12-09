import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  IcosahedronGeometry,
  Mesh,
  Points,
  PointsMaterial,
  ShaderMaterial,
} from 'three';
import { useThreeCanvas } from './useThreeCanvas';

// 3D simplex noise by Ashima Arts / Stefan Gustavson (MIT licence)
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

const VERTEX = /* glsl */ `
uniform float uTime;
uniform float uIntensity;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;
${NOISE}
vec3 displace(vec3 p){
  vec3 n=normalize(p);
  float d=(snoise(n*1.3+uTime*0.3)+0.35*snoise(n*3.2-uTime*0.25))*uIntensity;
  return p+n*d;
}
void main(){
  vec3 p=displace(position);
  // rebuild the normal from two nearby displaced points so the lighting follows the waves
  vec3 t=normalize(cross(normal,abs(normal.y)<0.99?vec3(0.0,1.0,0.0):vec3(1.0,0.0,0.0)));
  vec3 b=normalize(cross(normal,t));
  vec3 n=normalize(cross(displace(position+t*0.01)-p,displace(position+b*0.01)-p));
  if(dot(n,normal)<0.0) n=-n;
  vNormal=normalize(normalMatrix*n);
  vNoise=length(p)-length(position);
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  vView=normalize(-mv.xyz);
  gl_Position=projectionMatrix*mv;
}
`;

const FRAGMENT = /* glsl */ `
uniform float uTime;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;
void main(){
  vec3 n=normalize(vNormal);
  float fres=pow(1.0-max(dot(n,vView),0.0),2.2);
  vec3 lime=vec3(0.71,0.94,0.49);
  vec3 violet=vec3(0.45,0.32,0.98);
  vec3 teal=vec3(0.18,0.83,0.75);
  // violet in the hollows, teal on the slopes, lime on the peaks
  float k=clamp(0.5+vNoise*2.4+n.y*0.3+sin(uTime*0.4)*0.1,0.0,1.0);
  vec3 irid=mix(mix(violet,teal,smoothstep(0.1,0.6,k)),lime,smoothstep(0.6,1.0,k));
  vec3 col=mix(vec3(0.03,0.03,0.05),irid,0.6);
  vec3 L=normalize(vec3(0.5,0.8,0.6));
  float diff=max(dot(n,L),0.0);
  float spec=pow(max(dot(reflect(-L,n),vView),0.0),40.0);
  col=col*(0.3+0.8*diff)+spec*0.7;
  col+=mix(violet,lime,fres)*fres*0.9;
  gl_FragColor=vec4(col,1.0);
}
`;

const RING = 1100;

/** Morphing iridescent blob with an orbiting particle ring; leans toward the visitor's pointer. */
export const BlobCanvas = ({ className }: { className?: string }) => {
  const ref = useThreeCanvas(({ scene, camera, pointer }) => {
    camera.position.set(0, 0, 6.2);

    const geometry = new IcosahedronGeometry(1.45, 28);
    const material = new ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms: { uTime: { value: 0 }, uIntensity: { value: 0.3 } },
    });
    const blob = new Mesh(geometry, material);
    scene.add(blob);

    const ringGeo = new BufferGeometry();
    const rp = new Float32Array(RING * 3);
    for (let i = 0; i < RING; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 2.15 + Math.random() * 0.7 + (Math.random() < 0.15 ? Math.random() * 0.8 : 0);
      rp[i * 3] = Math.cos(a) * r;
      rp[i * 3 + 1] = (Math.random() - 0.5) * 0.12;
      rp[i * 3 + 2] = Math.sin(a) * r;
    }
    ringGeo.setAttribute('position', new BufferAttribute(rp, 3));
    const ringMat = new PointsMaterial({
      size: 0.028,
      color: '#b4f07c',
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const ring = new Points(ringGeo, ringMat);
    ring.rotation.set(1.15, 0, 0.35);
    scene.add(ring);

    let lastX = 0;
    let lastY = 0;
    let energy = 0;

    return {
      update: (t, dt) => {
        // moving the pointer stirs the surface; it calms down again on its own
        const moved = Math.hypot(pointer.x - lastX, pointer.y - lastY);
        lastX = pointer.x;
        lastY = pointer.y;
        energy = Math.min(1, energy * 0.94 + moved * 2.5);

        material.uniforms.uTime.value = t;
        material.uniforms.uIntensity.value = 0.26 + Math.sin(t * 0.8) * 0.05 + energy * 0.22;

        blob.rotation.y += dt * 0.18;
        blob.rotation.x += (pointer.y * 0.5 - blob.rotation.x) * 0.05;
        blob.position.x += (pointer.x * 0.25 - blob.position.x) * 0.05;
        ring.rotation.y = t * 0.12;
        ring.rotation.z = 0.35 + pointer.x * 0.15;
      },
      dispose: () => {
        geometry.dispose();
        material.dispose();
        ringGeo.dispose();
        ringMat.dispose();
      },
    };
  });

  return <canvas ref={ref} className={className} aria-hidden="true" />;
};
