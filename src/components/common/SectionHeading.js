import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function SectionHeading({ eyebrow, title, subtitle, linkHref, linkLabel }) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {linkHref && linkLabel && (
        <Link href={linkHref} className="text-link">
          {linkLabel}
          <ArrowLeft size={16} />
        </Link>
      )}
    </div>
  );
}
