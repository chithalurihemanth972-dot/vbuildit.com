import { Link } from 'react-router-dom';

/** VBuildIt logo: the green V mark plus the teal wordmark from the brand artwork. */
export const Logo = ({ size = 'md' }: { size?: 'md' | 'lg' }) => (
  <Link to="/" aria-label="VBuildIt home" className="flex shrink-0 items-center gap-2.5">
    {/* width/height reserve the space before the images load, so the header doesn't jump */}
    <img src="/logo-mark.png" alt="" width={195} height={192} className={size === 'lg' ? 'h-12 w-auto' : 'h-9 w-auto'} />
    <img
      src="/logo-wordmark.png"
      alt="VBuildIt"
      width={666}
      height={96}
      className={size === 'lg' ? 'h-6 w-auto' : 'h-[17px] w-auto'}
    />
  </Link>
);
