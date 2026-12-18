import { SITE_CONFIG } from "@/data/content";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/12 bg-brand-black text-brand-white">
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
            >
              <span className="h-2.5 w-2.5 bg-brand-red" aria-hidden="true" />
              <span className="font-display text-base font-semibold tracking-[0.18em] text-brand-white uppercase">
                {SITE_CONFIG.shortWordmark}
              </span>
            </a>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/65">
              {SITE_CONFIG.footer.positioning}
            </p>
            <address className="mt-5 max-w-md text-sm leading-relaxed not-italic text-white/65">
              {SITE_CONFIG.footer.address}
            </address>
            <div className="mt-6 h-px w-12 bg-brand-red" aria-hidden="true" />
          </div>

          {/* Navigation Index */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.16em] text-white/45 uppercase">
              NAVIGATION
            </p>
            <ul className="mt-4 space-y-2.5">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/70 transition-colors duration-200 hover:text-brand-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Exact Services & Industries */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-white/45 uppercase">
                SERVICES
              </p>
              <ul className="mt-4 space-y-2.5">
                {SITE_CONFIG.services.map((service) => (
                  <li key={service}>
                    <a
                      href="#services"
                      className="text-sm text-white/70 transition-colors duration-200 hover:text-brand-white"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-white/45 uppercase">
                INDUSTRIES
              </p>
              <ul className="mt-4 space-y-2.5">
                {SITE_CONFIG.industries.map((industry) => (
                  <li key={industry}>
                    <a
                      href="#industries"
                      className="text-sm text-white/70 transition-colors duration-200 hover:text-brand-white"
                    >
                      {industry}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Static Notice */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {currentYear} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <p className="max-w-xl leading-relaxed md:text-right">
            {SITE_CONFIG.footer.legalNotice}
          </p>
        </div>
      </Container>
    </footer>
  );
}
