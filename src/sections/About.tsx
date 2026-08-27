import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Calendar, Code2, Sparkles, Cpu } from 'lucide-react'
import GradientIcon from '@/components/GradientIcon'
import Section from '@/components/Section'
import SectionHeader from '@/components/SectionHeader'
import { useSectionInView } from '@/hooks/use-section-in-view'
import { softIconGradient, softIconGroupHover } from '@/lib/styles'

const stats = [
  { label: 'Projects Completed', value: '15+', icon: Code2 },
  { label: 'Years Experience', value: '2+', icon: Calendar },
  { label: 'Technologies', value: '10+', icon: Cpu },
  { label: 'AI Models Built', value: '8+', icon: Sparkles },
]

const orbs = [
  'top-1/3 right-0 w-72 h-72 bg-blue-500/10 blur-[100px]',
  'bottom-1/3 left-0 w-72 h-72 bg-purple-500/10 blur-[100px]',
]

export default function About() {
  const { ref, isInView } = useSectionInView()

  return (
    <Section id="about" orbs={orbs}>
      <SectionHeader
        ref={ref}
        isInView={isInView}
        eyebrow="About Me"
        title="Passionate About"
        highlight="Innovation"
      />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Column - Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="space-y-6"
        >
          <div className="glass rounded-2xl p-6 md:p-8">
            <h3 className="text-xl md:text-2xl font-semibold mb-4 text-white">
              Who I Am
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              I'm a motivated Computer Science student at COMSATS University, Wah Campus, 
              with a strong passion for AI, mobile development, and creating impactful solutions. 
              My journey in tech has led me to work on diverse projects ranging from image processing 
              applications to full-stack mobile apps.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Currently working as a Python Developer at Cortexis Solutions Pvt. Ltd, 
              I specialize in building AI-powered applications, computer vision systems, 
              and cross-platform mobile solutions using Flutter.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="glass rounded-xl p-4 flex items-center gap-3">
              <GradientIcon
                icon={GraduationCap}
                size="sm"
                className="bg-blue-500/20"
                iconClassName="text-blue-400"
              />
              <div>
                <p className="text-sm text-muted-foreground">Education</p>
                <p className="font-medium text-white">BS Computer Science</p>
              </div>
            </div>
            <div className="glass rounded-xl p-4 flex items-center gap-3">
              <GradientIcon
                icon={MapPin}
                size="sm"
                className="bg-purple-500/20"
                iconClassName="text-purple-400"
              />
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium text-white">Wah Cantt, Pakistan</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Stats */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass rounded-2xl p-6 text-center group hover:bg-white/10 transition-colors"
            >
              <GradientIcon
                icon={stat.icon}
                gradient={softIconGradient}
                className={`mx-auto mb-4 ${softIconGroupHover}`}
                iconClassName="text-blue-400"
              />
              <p className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  )
}
