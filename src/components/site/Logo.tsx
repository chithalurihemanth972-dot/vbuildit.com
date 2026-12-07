import { Link } from 'react-router-dom';

/** VBuildIt logo: the green V mark plus the teal wordmark from the brand artwork. */
export const Logo = ({ size = 'md' }: { size?: 'md' | 'lg' }) => (
  <Link to="/" aria-label="VBuildIt home" className="flex shrink-0 items-center gap-2.5">
    <img src="/logo-mark.png" alt="" className={size === 'lg' ? 'h-12 w-auto' : 'h-9 w-auto'} />
    <img src="/logo-wordmark.png" alt="VBuildIt" className={size === 'lg' ? 'h-6 w-auto' : 'h-[17px] w-auto'} />
  </Link>
);
