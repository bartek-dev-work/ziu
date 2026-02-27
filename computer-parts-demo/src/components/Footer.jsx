import { Cpu } from 'lucide-react'

const footerSections = [
  {
    title: 'Products',
    links: ['Processors', 'Graphics Cards', 'Memory', 'Storage', 'Motherboards', 'Power Supplies'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Blog', 'Press'],
  },
  {
    title: 'Support',
    links: ['Help Center', 'Contact Us', 'Shipping Info', 'Returns'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-950" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <a href="/" className="flex items-center gap-2 text-lg font-bold" aria-label="ByteForge home">
              <Cpu className="h-6 w-6 text-brand-400" aria-hidden="true" />
              <span>
                Byte<span className="text-brand-400">Forge</span>
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Premium computer components for builders, gamers, and creators.
            </p>
          </div>

          {footerSections.map((section) => (
            <nav key={section.title} aria-label={`${section.title} links`}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                {section.title}
              </h3>
              <ul className="mt-3 space-y-2" role="list">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-sm text-gray-500 transition-colors hover:text-gray-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-8 sm:flex-row">
          <p className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()} ByteForge. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#twitter" className="text-sm text-gray-600 transition-colors hover:text-gray-400" aria-label="Twitter">
              Twitter
            </a>
            <a href="#github" className="text-sm text-gray-600 transition-colors hover:text-gray-400" aria-label="GitHub">
              GitHub
            </a>
            <a href="#discord" className="text-sm text-gray-600 transition-colors hover:text-gray-400" aria-label="Discord">
              Discord
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
