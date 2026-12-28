export function Footer() {
  return (
    <footer className="border-t border-[#E4E4DE] bg-[#F6F6F3]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-[#E4E4DE]">
          <div>
            <a
              href="#top"
              className="font-display text-xl font-semibold tracking-tight text-[#121210]"
            >
              Anteek Studio
            </a>
            <p className="mt-2 text-[14px] text-[#575751]">
              Custom mobile apps, web platforms, and editorial websites.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#575751]"
          >
            <a href="#work" className="hover:text-[#121210] transition-colors">
              Work
            </a>
            <a href="#services" className="hover:text-[#121210] transition-colors">
              Services
            </a>
            <a href="#process" className="hover:text-[#121210] transition-colors">
              Process
            </a>
            <a href="#about" className="hover:text-[#121210] transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-[#121210] transition-colors">
              Contact
            </a>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[#6E6E67]">
          <p className="tabular-nums">
            © 2026 Anteek Studio · Clerkenwell, London · Working globally
          </p>
          <a
            href="mailto:anteekstudio@gmail.com"
            className="hover:text-[#121210] transition-colors"
          >
            anteekstudio@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
