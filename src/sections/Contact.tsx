import { motion } from 'framer-motion'
import { useState } from 'react'
import { Mail, Send, MessageSquare, User, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import GradientIcon from '@/components/GradientIcon'
import Section from '@/components/Section'
import SectionHeader from '@/components/SectionHeader'
import SocialLink from '@/components/SocialLink'
import { useSectionInView } from '@/hooks/use-section-in-view'
import { contactChannels, profileSocials } from '@/lib/site-data'
import { formFieldClass, gradientButtonClass, softIconGradient } from '@/lib/styles'

const orbs = [
  'top-1/4 right-0 w-96 h-96 bg-blue-500/5 blur-[150px]',
  'bottom-1/4 left-0 w-96 h-96 bg-purple-500/5 blur-[150px]',
]

export default function Contact() {
  const { ref, isInView } = useSectionInView()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: '', email: '', message: '' })
    }, 3000)
  }

  return (
    <Section id="contact" orbs={orbs}>
      <SectionHeader
        ref={ref}
        isInView={isInView}
        eyebrow="Get In Touch"
        title="Let's"
        highlight="Connect"
        description="Have a project in mind or want to collaborate? I'd love to hear from you."
      />

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-8"
        >
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">
              Contact Information
            </h3>
            <p className="text-muted-foreground mb-8">
              Feel free to reach out through any of these channels. I'm always open 
              to discussing new projects, creative ideas, or opportunities.
            </p>
          </div>

          <div className="space-y-4">
            {contactChannels.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.05 }}
                whileHover={{ scale: 1.02, x: 5 }}
                style={{ '--brand': item.brand } as React.CSSProperties}
                className="flex items-center gap-4 p-4 rounded-xl glass hover:bg-white/10 transition-colors group"
              >
                <GradientIcon
                  icon={item.icon}
                  gradient={softIconGradient}
                  className="group-hover:bg-[var(--brand)]/20 transition-colors"
                  iconClassName="w-5 h-5 text-blue-400 group-hover:text-[var(--brand)] transition-colors duration-300"
                />
                <div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="text-white font-medium">{item.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Follow Me
            </h4>
            <div className="flex gap-3">
              {profileSocials.map((social) => (
                <SocialLink key={social.label} social={social} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <div className="glass rounded-2xl p-6 md:p-8">
            <h3 className="text-xl font-bold text-white mb-6">
              Send a Message
            </h3>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">
                  Message Sent!
                </h4>
                <p className="text-muted-foreground">
                  Thank you for reaching out. I'll get back to you soon.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Your Name
                  </label>
                  <Input
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className={formFieldClass}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className={formFieldClass}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    <MessageSquare className="w-4 h-4 inline mr-2" />
                    Message
                  </label>
                  <Textarea
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className={`${formFieldClass} resize-none`}
                  />
                </div>

                <Button
                  type="submit"
                  className={`w-full py-6 ${gradientButtonClass}`}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
