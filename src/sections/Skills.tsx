import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  Code2,
  Database,
  Brain,
  Smartphone,
  Layers,
  Cpu,
  Eye,
  MessageSquare,
  TrendingUp,
  Bot
} from 'lucide-react'
import FilterPills from '@/components/FilterPills'
import GradientIcon from '@/components/GradientIcon'
import Section from '@/components/Section'
import SectionHeader from '@/components/SectionHeader'
import { useSectionInView } from '@/hooks/use-section-in-view'
import { softIconGradient, softIconGroupHover } from '@/lib/styles'

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code2,
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'Python' },
      { name: 'C++' },
      { name: 'Dart' },
      { name: 'JavaScript' },
    ],
  },
  {
    title: 'AI & Machine Learning',
    icon: Brain,
    color: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'TensorFlow/Keras' },
      { name: 'OpenCV' },
      { name: 'Scikit-learn' },
      { name: 'NLP' },
    ],
  },
  {
    title: 'Mobile Development',
    icon: Smartphone,
    color: 'from-green-500 to-emerald-500',
    skills: [
      { name: 'Flutter' },
      { name: 'Supabase' },
      { name: 'SQLite' },
      { name: 'Firebase' },
      { name: 'REST APIs' },
    ],
  },
  {
    title: 'Web Development',
    icon: Layers,
    color: 'from-orange-500 to-red-500',
    skills: [
      { name: 'React' },
      { name: 'Supabase' },
      { name: 'HTML/CSS' },
      { name: 'Tailwind CSS' },
      { name: 'TypeScript' },
    ],
  },
]

const specializedSkills = [
  { name: 'Computer Vision', icon: Eye, description: 'Object detection, face recognition, OCR' },
  { name: 'Image Processing', icon: Cpu, description: 'Upscaling, enhancement, filtering' },
  { name: 'Chatbot Development', icon: Bot, description: 'FAQ bots, travel assistants' },
  { name: 'Data Analysis', icon: TrendingUp, description: 'Portfolio tracking, sentiment analysis' },
  { name: 'Database Design', icon: Database, description: 'Supabase, SQLite, PostgreSQL, data modeling' },
  { name: 'API Integration', icon: MessageSquare, description: 'RESTful services, third-party APIs' },
]

const categoryTitles = skillCategories.map((category) => category.title)

const orbs = [
  'top-1/2 left-1/4 w-96 h-96 bg-blue-500/5 blur-[150px]',
  'bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 blur-[150px]',
]

function SkillChip({ skill, index }: { skill: { name: string }; index: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 + index * 0.05 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-white hover:bg-white/10 hover:border-white/20 transition-colors cursor-default"
    >
      {skill.name}
    </motion.span>
  )
}

export default function Skills() {
  const { ref, isInView } = useSectionInView()
  const [activeCategory, setActiveCategory] = useState(categoryTitles[0])

  const category =
    skillCategories.find((item) => item.title === activeCategory) ?? skillCategories[0]

  return (
    <Section id="skills" orbs={orbs}>
      <SectionHeader
        ref={ref}
        isInView={isInView}
        eyebrow="My Expertise"
        title="Skills &"
        highlight="Technologies"
        description="A comprehensive toolkit built through hands-on project experience and continuous learning"
      />

      {/* Skills Categories Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-12"
      >
        <FilterPills
          items={categoryTitles}
          activeItem={activeCategory}
          onSelect={setActiveCategory}
        />
      </motion.div>

      {/* Active Category Skills */}
      <motion.div
        key={activeCategory}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto mb-20"
      >
        <div className="glass rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <GradientIcon icon={category.icon} gradient={category.color} />
            <h3 className="text-xl font-semibold text-white">
              {category.title}
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {category.skills.map((skill, index) => (
              <SkillChip key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Specialized Skills Grid */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h3 className="text-2xl md:text-3xl font-bold text-center mb-10">
          Specialized <span className="text-gradient">Expertise</span>
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {specializedSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass rounded-xl p-6 group hover:bg-white/10 transition-all cursor-pointer"
            >
              <GradientIcon
                icon={skill.icon}
                gradient={softIconGradient}
                className={`mb-4 ${softIconGroupHover}`}
                iconClassName="text-blue-400"
              />
              <h4 className="text-lg font-semibold text-white mb-2">
                {skill.name}
              </h4>
              <p className="text-sm text-muted-foreground">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  )
}
