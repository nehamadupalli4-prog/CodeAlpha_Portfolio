import type { LucideIcon } from 'lucide-react';
import './PlaceholderImage.css';

interface PlaceholderImageProps {
  src?: string;
  alt: string;
  icon: LucideIcon;
  accent?: 'primary' | 'secondary' | 'accent';
}

export default function PlaceholderImage({ src, alt, icon: Icon, accent = 'primary' }: PlaceholderImageProps) {
  if (src) {
    return <img src={src} alt={alt} className="placeholder-img placeholder-img--real" loading="lazy" />;
  }

  return (
    <div className={`placeholder-img placeholder-img--empty placeholder-img--${accent}`} role="img" aria-label={alt}>
      <Icon size={34} strokeWidth={1.5} />
      <span className="placeholder-img__hint">image coming soon</span>
    </div>
  );
}
