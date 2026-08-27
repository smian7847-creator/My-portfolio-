import { motion } from 'framer-motion'
import { Code2, Heart } from 'lucide-react'
import GradientIcon from '@/components/GradientIcon'
import { SectionBackground } from '@/components/Section'
import SocialLink from '@/components/SocialLink'
import { scrollToSection } from '@/lib/scroll'
import { contact, footerSocials, navItems } from '@/lib/site-data'

const orbs = [
  'bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/5 blur-[150px]',
]

export default function Footer() {
  return (
    <footer className="relative py-16 overflow-hidden">
      <SectionBackground orbs={orbs} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <a 
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('#home')
              }}
              className="flex items-center gap-2 mb-4"
            >
              <GradientIcon
                icon={Code2}
                gradient="from-blue-500 to-purple-600"
                size="sm"
                className="rounded-xl"
              />
              <span className="text-lg font-bold text-gradient">
                Muhammad Saeed
              </span>
            </a>
            <p className="text-sm text-muted-foreground mb-6">
              AI Engineer & Flutter Developer passionate about creating 
              innovative solutions and impactful applications.
            </p>
            <div className="flex gap-3">
              {footerSocials.map((social) => (
                <SocialLink key={social.label} social={social} size="sm" />
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navItems.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(link.href)
                    }}
                    className="text-sm text-muted-foreground hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">
              Get In Touch
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sm text-muted-foreground hover:text-white transition-colors"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.phoneHref}
                  className="text-sm text-muted-foreground hover:text-white transition-colors"
                >
                  {contact.phoneLabel}
                </a>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">
                  {contact.location}
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-white/5"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {new Date().getFullYear()} Muhammad Saeed. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              Built with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> using React & Three.js
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
