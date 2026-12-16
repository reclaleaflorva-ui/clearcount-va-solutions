import { FOOTER_LINKS } from '../data/clearCountData';

export function Footer() {
  return (
    <footer className="bg-deep-navy text-pure-white border-t border-dark-teal">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="font-headline text-title-lg text-pure-white">ClearCount</span>
            <span className="text-bright-aqua font-label text-label-sm">•</span>
            <span className="font-body text-body-sm text-soft-cyan/90">
              Virtual Assistant &amp; Data Solutions
            </span>
          </div>
          <p className="font-label text-label-sm text-bright-aqua">Organize. Analyze. Grow.</p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-gutter-md sm:gap-gutter-lg">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-soft-cyan/90 hover:text-bright-aqua transition-colors duration-state-change whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col md:items-end gap-1">
          <a
            href="mailto:recla.leaflor.va@gmail.com"
            className="font-body text-body-sm text-pure-white hover:text-bright-aqua transition-colors duration-state-change"
          >
            recla.leaflor.va@gmail.com
          </a>
          <p className="font-body text-body-sm text-soft-cyan/75">
            © 2026 ClearCount. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
