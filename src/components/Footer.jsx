import BrandLogo from './BrandLogo'
import { FOOTER_CONTENT } from '../data/siteContent'

export default function Footer({ onNavigate, content = FOOTER_CONTENT }) {
  const handleLink = (e, target) => {
    e.preventDefault()
    if (onNavigate) {
      onNavigate(target)
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer
      id="contacto"
      className="bg-[#0A0A0A] text-white border-t border-white/10 pt-20 pb-14 bg-grain"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
        {/* Main Footer Grid: Brand + Phrase on Left, 3 Link Columns on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15">
          <div className="lg:col-span-5">
            <a
              href="#hero"
              onClick={(e) => handleLink(e, '#hero')}
              aria-label="BlackRiver Inicio"
              className="inline-block"
            >
              <BrandLogo className="h-12 w-auto" />
            </a>

            <p className="mt-7 text-lg sm:text-xl font-bold tracking-[-0.02em] text-white/75 leading-snug max-w-xs">
              {content.headline}
            </p>
            <p className="mt-3 text-sm font-light text-white/60 leading-relaxed max-w-sm">
              {content.description}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10">
            {content.columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50 mb-5">
                  {column.title}
                </h3>
                <ul className="space-y-3 text-sm font-light text-white/85">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.target}
                        onClick={(e) => handleLink(e, link.target)}
                        className="hover:text-white hover:underline underline-offset-4 transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-light text-white/75">
            {content.legalLinks.map((item) => (
              <a
                key={item.label}
                href={item.target}
                onClick={(e) => handleLink(e, item.target)}
                className="underline underline-offset-4 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <p className="text-xs font-light text-white/45">{content.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
