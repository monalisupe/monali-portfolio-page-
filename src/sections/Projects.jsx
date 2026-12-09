import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { GitHubIcon } from '../assets/icons/SocialIcons'
import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'
import Button from '../components/Button'
import { useInView } from '../hooks/useInView'
import { projects } from '../data/projects'
import { profile } from '../data/profile'

const categories = ['All', ...new Set(projects.map((p) => p.category))]

function Projects({ onSelectProject }) {
  const [sectionRef, isVisible] = useInView()
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory]
  )

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-slate-50/70 dark:bg-slate-900/35 border-y border-slate-200/60 dark:border-slate-800/70"
    >
      <div
        className={`max-w-7xl mx-auto px-6 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <SectionTitle
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="Real-world applications combining full-stack web architecture, secure authentication, and applied NLP intelligence. Click any project to inspect details."
        />

        {/* Interactive Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat
            const count =
              cat === 'All'
                ? projects.length
                : projects.filter((p) => p.category === cat).length
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:scale-95 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white shadow-md shadow-purple-600/20'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-700 hover:text-purple-600 dark:hover:text-purple-400'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[11px] font-mono ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <div
          key={activeCategory}
          className={`grid gap-8 ${
            filteredProjects.length === 1
              ? 'grid-cols-1 max-w-2xl mx-auto'
              : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelectProject={onSelectProject}
              isVisible={isVisible}
              delayMs={idx * 130}
            />
          ))}
        </div>

        {/* GitHub Callout */}
        <div className="mt-12 text-center">
          <Button
            href={profile.socials.github}
            target="_blank"
            variant="outline"
            size="lg"
            className="group"
          >
            <GitHubIcon size={18} />
            <span>Explore More Repositories on GitHub</span>
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Projects
