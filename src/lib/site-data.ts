import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const contact = {
  email: 'saeedmian074@gmail.com',
  phoneLabel: '0334 6269777',
  phoneHref: 'tel:03346269777',
  location: 'Wah Cantt, Pakistan',
  github: 'https://github.com/Msaeed-cyber',
  linkedin: 'https://linkedin.com/in/mian-saeed-44a1432b7',
}

/** Brand colours applied via the `--brand` CSS variable on hover states. */
export const brandColors = {
  github: '#e6edf3',
  linkedin: '#0a66c2',
  email: '#ea4335',
  phone: '#25d366',
  location: '#a78bfa',
}

export type SocialLinkData = {
  icon: LucideIcon
  href: string
  label: string
  brand: string
}

const github: SocialLinkData = {
  icon: Github,
  href: contact.github,
  label: 'GitHub',
  brand: brandColors.github,
}

const linkedin: SocialLinkData = {
  icon: Linkedin,
  href: contact.linkedin,
  label: 'LinkedIn',
  brand: brandColors.linkedin,
}

const email: SocialLinkData = {
  icon: Mail,
  href: `mailto:${contact.email}`,
  label: 'Email',
  brand: brandColors.email,
}

const phone: SocialLinkData = {
  icon: Phone,
  href: contact.phoneHref,
  label: 'Phone',
  brand: brandColors.phone,
}

export const heroSocials = [github, linkedin, email, phone]
export const footerSocials = [github, linkedin, email]
export const profileSocials = [github, linkedin]

export const contactChannels = [
  {
    icon: Mail,
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}`,
    brand: brandColors.email,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: contact.phoneLabel,
    href: contact.phoneHref,
    brand: brandColors.phone,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: contact.location,
    href: '#',
    brand: brandColors.location,
  },
]
