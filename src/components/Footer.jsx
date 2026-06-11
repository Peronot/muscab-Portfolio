import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const socialLinks = [
  {
    href: '#',
    icon: FaLinkedinIn,
    label: 'LinkedIn',
  },
  {
    href: '#',
    icon: FaFacebookF,
    label: 'Facebook',
  },
  {
    href: '#',
    icon: FaXTwitter,
    label: 'X',
  },
  {
    href: '#',
    icon: FaInstagram,
    label: 'Instagram',
  },
  {
    href: 'https://wa.me/252614386457',
    icon: FaWhatsapp,
    label: 'WhatsApp',
  },
]

function Footer() {
  return (
    <footer id="contact" className="border-t border-red-500/10 bg-[#070708]/95">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-sm text-zinc-400 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-lg font-black text-white">
            Muscab<span className="text-red-500">.</span>
          </p>
          <p className="mt-3 max-w-sm leading-6">
            Banking and Finance graduate available for work, finance support,
            banking operations, and financial reporting projects.
          </p>
        </div>

        <div className="space-y-2">
          <p className="font-bold text-white">Contact</p>
          <p>Email: muscabfunny@gmail.com</p>
          <p>Phone: +252 61 4386457</p>
          <p>Location: Mogadishu, Somalia</p>
        </div>

        <div className="space-y-3">
          <p className="font-bold text-white">Social Media</p>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map((item) => {
              const Icon = item.icon

              return (
              <a
                aria-label={item.label}
                className="social-icon-link"
                href={item.href}
                key={item.label}
                rel="noreferrer"
                target={item.href === '#' ? undefined : '_blank'}
                title={item.label}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                <span className="sr-only">{item.label}</span>
              </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
