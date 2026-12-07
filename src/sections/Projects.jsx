import { ArrowRight } from 'lucide-react'
import { GitHubIcon } from '../assets/icons/SocialIcons'
import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'
import Button from '../components/Button'
import { useInView } from '../hooks/useInView'
import { projects } from '../data/projects'
import { profile } from '../data/profile'

function Projects() {
  const [sectionRef, isVisible] = useInView()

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
          subtitle="Real-world applications combining full-stack web architecture, secure authentication, and applied NLP intelligence."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* GitHub Callout */}
        <div className="mt-12 text-center">
          <Button
            href={profile.socials.github}
            target="_blank"
            variant="outline"
            size="lg"
          >
            <GitHubIcon size={18} />
            <span>Explore More Repositories on GitHub</span>
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Projects
