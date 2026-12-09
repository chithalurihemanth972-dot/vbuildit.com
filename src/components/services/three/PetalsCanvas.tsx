import {
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  InstancedMesh,
  MeshStandardMaterial,
  Object3D,
  Points,
  PointsMaterial,
  Shape,
  ShapeGeometry,
} from 'three';
import { useThreeCanvas } from './useThreeCanvas';

const PETALS = 90;
const SPARKLES = 260;
// mostly rose petals with a few marigold ones, like a real Indian wedding shower
const COLORS = ['#b3123f', '#d81b60', '#8e0e33', '#f06292', '#e11d48', '#be123c', '#f59e0b'];

/** Soft round glow used for each gold sparkle. */
const glowTexture = () => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.25, 'rgba(255,236,180,0.85)');
  grad.addColorStop(1, 'rgba(255,200,90,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
};

/** Rose petals and gold sparkles drifting down in 3D, behind the wedding invite. */
export const PetalsCanvas = ({ className }: { className?: string }) => {
  const ref = useThreeCanvas(({ scene, camera, pointer }) => {
    camera.position.set(0, 0, 10);

    // a teardrop petal, cupped so light rolls across it as it turns
    const shape = new Shape();
    shape.moveTo(0, -0.5);
    shape.bezierCurveTo(0.48, -0.3, 0.42, 0.36, 0, 0.5);
    shape.bezierCurveTo(-0.42, 0.36, -0.48, -0.3, 0, -0.5);
    const petal = new ShapeGeometry(shape, 14);
    const pos = petal.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setZ(i, x * x * 1.1 + (y + 0.5) ** 2 * 0.18);
    }
    petal.computeVertexNormals();

    const material = new MeshStandardMaterial({ side: DoubleSide, roughness: 0.5, metalness: 0.05 });
    const mesh = new InstancedMesh(petal, material, PETALS);
    const color = new Color();
    const data = Array.from({ length: PETALS }, (_, i) => {
      mesh.setColorAt(i, color.set(COLORS[i % COLORS.length]));
      return {
        x: (Math.random() - 0.5) * 14,
        y: (Math.random() - 0.5) * 14,
        z: Math.random() * 8 - 5,
        fall: 0.5 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        spin: [(Math.random() - 0.5) * 2.4, (Math.random() - 0.5) * 2.4, (Math.random() - 0.5) * 1.2],
        scale: 0.28 + Math.random() * 0.3,
      };
    });
    scene.add(mesh);

    const sparkleGeo = new BufferGeometry();
    const sp = new Float32Array(SPARKLES * 3);
    for (let i = 0; i < SPARKLES; i++) {
      sp[i * 3] = (Math.random() - 0.5) * 16;
      sp[i * 3 + 1] = (Math.random() - 0.5) * 12;
      sp[i * 3 + 2] = Math.random() * 8 - 5;
    }
    sparkleGeo.setAttribute('position', new BufferAttribute(sp, 3));
    const glow = glowTexture();
    const sparkleMat = new PointsMaterial({
      size: 0.22,
      map: glow,
      color: '#f7d58b',
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const sparkles = new Points(sparkleGeo, sparkleMat);
    scene.add(sparkles);

    scene.add(new AmbientLight('#ffe4ec', 1.1));
    const key = new DirectionalLight('#ffd9a8', 2.4);
    key.position.set(3, 5, 6);
    const rim = new DirectionalLight('#ff7aa2', 0.9);
    rim.position.set(-4, -2, 3);
    scene.add(key, rim);

    const dummy = new Object3D();

    return {
      update: (t, dt) => {
        const halfH = 0.42 * (10 + 5); // tallest visible half-height at the farthest petals
        const halfW = halfH * camera.aspect;
        data.forEach((p, i) => {
          p.y -= p.fall * dt;
          p.x += Math.sin(t * 0.7 + p.phase) * 0.35 * dt;
          p.rx += p.spin[0] * dt;
          p.ry += p.spin[1] * dt;
          if (p.y < -halfH) {
            p.y = halfH;
            p.x = (Math.random() - 0.5) * halfW * 2;
          }
          dummy.position.set(p.x, p.y, p.z);
          dummy.rotation.set(p.rx, p.ry, t * p.spin[2] + p.phase);
          dummy.scale.setScalar(p.scale);
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
        });
        mesh.instanceMatrix.needsUpdate = true;

        sparkles.rotation.y = t * 0.04;
        sparkles.position.y = Math.sin(t * 0.3) * 0.3;
        sparkleMat.opacity = 0.65 + Math.sin(t * 2.2) * 0.25;

        camera.position.x += (pointer.x * 0.9 - camera.position.x) * 0.04;
        camera.position.y += (pointer.y * 0.6 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);
      },
      dispose: () => {
        petal.dispose();
        material.dispose();
        mesh.dispose();
        sparkleGeo.dispose();
        sparkleMat.dispose();
        glow.dispose();
      },
    };
  });

  return <canvas ref={ref} className={className} aria-hidden="true" />;
};
