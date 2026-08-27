import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import {
  ExternalLink,
  Github,
  X,
  Mail,
  FileText,
  Users,
  Globe,
  Leaf,
  QrCode,
  Search,
  BrainCircuit
} from 'lucide-react'
import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import FilterPills from '@/components/FilterPills'
import GradientIcon from '@/components/GradientIcon'
import Section from '@/components/Section'
import SectionHeader from '@/components/SectionHeader'
import { useSectionInView } from '@/hooks/use-section-in-view'

const projects = [
  {
    title: 'PMNH Guide',
    description:
      "PMNH Smart Guide: A QR based mobile app for the Pakistan Museum of Natural History that transforms visitors' phones into interactive audio guides. Built with Flutter and Supabase (Auth, Storage, Edge Functions, Realtime), enabling dynamic content updates through an admin portal while keeping QR codes fixed. Designed for seamless, self guided museum exploration without physical audio equipment.",
    icon: QrCode,
    category: 'Flutter',
    tech: ['Flutter', 'Dart', 'Supabase', 'QR', 'Realtime'],
    color: 'from-emerald-500 to-teal-500',
    github: 'https://github.com/smian7847-creator',
    featured: true,
  },
  {
    title: 'Meeting Mind',
    description:
      'An AI-powered platform that transforms meetings into actionable insights through automated transcription, summarization, and intelligent analysis. Helps teams capture key decisions and action items without manual note-taking.',
    icon: BrainCircuit,
    category: 'AI/ML',
    tech: ['AI', 'NLP', 'Transcription', 'Summarization'],
    color: 'from-indigo-500 to-violet-500',
    github: 'https://github.com/smian7847-creator',
    featured: true,
  },
  {
    title: 'API Docs Generator',
    description: 'AI-powered API documentation generator that automatically scans codebases and produces comprehensive, beautiful HTML documentation with Groq AI integration.',
    icon: FileText,
    category: 'AI/ML',
    tech: ['Python', 'Flask', 'Groq AI', 'HTML'],
    color: 'from-purple-500 to-pink-500',
    github: 'https://github.com/Msaeed-cyber/API-Docx-generator',
    featured: true,
  },
  {
    title: 'Marketing Email Bot',
    description: 'Python-based email marketing automation bot with Gmail SMTP integration, lead validation, duplicate filtering, and location-based email personalization.',
    icon: Mail,
    category: 'Python',
    tech: ['Python', 'SMTP', 'Pandas', 'Automation'],
    color: 'from-blue-500 to-cyan-500',
    github: 'https://github.com/Msaeed-cyber/Marketing_Emailbot',
    featured: true,
  },
  {
    title: 'Crumble Website',
    description: 'Modern, responsive business website built with TypeScript featuring sleek animations, optimized performance, and a professional UI/UX design.',
    icon: Globe,
    category: 'Web',
    tech: ['TypeScript', 'React', 'Tailwind CSS'],
    color: 'from-orange-500 to-amber-500',
    github: 'https://github.com/Msaeed-cyber/crumble-website',
    featured: true,
  },
  {
    title: 'Plant Disease Classifier',
    description: 'Deep learning model using transfer learning to classify plant diseases from leaf images, helping farmers detect crop diseases early with high accuracy.',
    icon: Leaf,
    category: 'Computer Vision',
    tech: ['Python', 'TensorFlow', 'Keras', 'Jupyter'],
    color: 'from-green-500 to-emerald-500',
    github: 'https://github.com/Msaeed-cyber/plant_diseases_classifier',
    featured: true,
  },
  {
    title: 'Web Scraper',
    description: 'Powerful Python-based web scraping tool for automated data extraction from websites, with support for dynamic pages and structured data output.',
    icon: Search,
    category: 'Python',
    tech: ['Python', 'BeautifulSoup', 'Selenium', 'Requests'],
    color: 'from-teal-500 to-green-500',
    github: 'https://github.com/Msaeed-cyber/web-Scraper',
    featured: false,
  },

  {
    title: 'Committee Management App',
    description: 'Flutter-based financial management app for committee records, member tracking, payments, and reporting with offline SQLite storage.',
    icon: Users,
    category: 'Flutter',
    tech: ['Flutter', 'Dart', 'SQLite', 'Provider'],
    color: 'from-blue-500 to-indigo-500',
    github: 'https://github.com/Msaeed-cyber/New_Commitee_management',
    featured: false,
  },
]

const categories = ['All', 'AI/ML', 'Computer Vision', 'Flutter', 'Web', 'Python']

const orbs = [
  'top-1/4 right-0 w-96 h-96 bg-purple-500/5 blur-[150px]',
  'bottom-1/4 left-0 w-96 h-96 bg-blue-500/5 blur-[150px]',
]

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: typeof projects[0]
  index: number
  onOpen: (project: typeof projects[0]) => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 + index * 0.05 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen(project)
        }
      }}
      aria-label={`View details for ${project.title}`}
      className="group relative h-full flex flex-col glass rounded-2xl overflow-hidden transition-all duration-500 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      {/* Gradient Background on Hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
      />

      {/* Glow Effect */}
      <div
        className={`absolute -inset-px bg-gradient-to-br ${project.color} rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500`}
      />

      <div className="relative p-6 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <GradientIcon
            icon={project.icon}
            gradient={project.color}
            className="shrink-0"
          />
          <Badge variant="secondary" className="bg-white/5 text-muted-foreground shrink-0">
            {project.category}
          </Badge>
        </div>

        {/* Content */}
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gradient transition-colors line-clamp-2 min-h-[3.5rem]">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3 min-h-[3.75rem]">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs rounded-md bg-white/5 text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-auto" onClick={(e) => e.stopPropagation()}>
          <Button
            size="sm"
            variant="outline"
            className="flex-1 border-white/10 hover:bg-white/5"
            asChild
          >
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2"
            >
              <Github className="w-4 h-4" />
              Code
            </a>
          </Button>
          <Button
            size="sm"
            onClick={() => onOpen(project)}
            className={`flex-1 bg-gradient-to-r ${project.color} text-white hover:opacity-90`}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Details
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

function ProjectModal({
  project,
  onClose,
}: {
  project: typeof projects[0] | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg glass rounded-2xl overflow-hidden max-h-[85vh] overflow-y-auto"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-10 pointer-events-none`} />

            <div className="relative p-6 md:p-8">
              <button
                onClick={onClose}
                aria-label="Close details"
                className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-muted-foreground hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <GradientIcon
                icon={project.icon}
                gradient={project.color}
                size="lg"
                className="mb-5"
              />

              <Badge variant="secondary" className="bg-white/5 text-muted-foreground mb-3">
                {project.category}
              </Badge>

              <h3 className="text-2xl font-bold text-white mb-3 pr-10">{project.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {project.description}
              </p>

              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-xs rounded-lg bg-white/5 border border-white/10 text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <Button
                className={`w-full bg-gradient-to-r ${project.color} text-white hover:opacity-90`}
                asChild
              >
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  View on GitHub
                </a>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function Projects() {
  const { ref, isInView } = useSectionInView()
  const [activeCategory, setActiveCategory] = useState('All')
  const [selected, setSelected] = useState<typeof projects[0] | null>(null)

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <Section id="projects" orbs={orbs}>
      <SectionHeader
        ref={ref}
        isInView={isInView}
        eyebrow="My Work"
        title="Featured"
        highlight="Projects"
        description="A showcase of my work across AI, mobile development, and software engineering"
      />

      {/* Category Filter */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-12"
      >
        <FilterPills
          items={categories}
          activeItem={activeCategory}
          onSelect={setActiveCategory}
          variant="gradient"
        />
      </motion.div>

      {/* Projects Grid */}
      <motion.div
        layout
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
      >
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            onOpen={setSelected}
          />
        ))}
      </motion.div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  )
}
