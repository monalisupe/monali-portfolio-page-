import { useMemo, useState } from 'react'
import { ArrowRight, Sparkles, X } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import SkillCard from '../components/SkillCard'
import { useInView } from '../hooks/useInView'
import { skillCategories } from '../data/skills'
import { projects } from '../data/projects'
import { experiences } from '../data/experience'
import { certifications } from '../data/certifications'

const totalSkillCount = skillCategories.reduce(
  (acc, cat) => acc + cat.skills.length,
  0
)

const filterTabs = [
  { id: 'all', label: 'All Skills', count: totalSkillCount },
  ...skillCategories.map((cat) => ({
    id: cat.id,
    label: cat.title.split(' ')[0],
    count: cat.skills.length,
  })),
]

function findSkillMatches(skill) {
  if (!skill) return null
  const lower = skill.toLowerCase()

  const matchedProjects = projects.filter((p) =>
    p.tech.some((t) => t.toLowerCase().includes(lower) || lower.includes(t.toLowerCase()))
  )
  const matchedExp = experiences.filter((e) =>
    e.tech.some((t) => t.toLowerCase().includes(lower) || lower.includes(t.toLowerCase()))
  )
  const matchedCerts = certifications.filter(
    (c) =>
      c.title.toLowerCase().includes(lower) ||
      (lower === 'git' && c.title.toLowerCase().includes('git'))
  )

  return {
    projects: matchedProjects,
    experiences: matchedExp,
    certifications: matchedCerts,
  }
}

function Skills({
  selectedSkill: controlledSkill,
  onSelectSkill: controlledSetSkill,
  onInspectProject,
}) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [localSkill, setLocalSkill] = useState(null)
  const [sectionRef, isVisible] = useInView()

  const selectedSkill =
    controlledSkill !== undefined ? controlledSkill : localSkill
  const setSelectedSkill = controlledSetSkill || setLocalSkill

  const visibleCategories =
    activeFilter === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeFilter)

  const skillContext = useMemo(
    () => findSkillMatches(selectedSkill),
    [selectedSkill]
  )

  return (
    <section id="skills" ref={sectionRef} className="py-20 lg:py-28">
      <div
        className={`max-w-7xl mx-auto px-6 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <SectionTitle
          eyebrow="Technical Stack"
          title="Skills & Technologies"
          subtitle="Filter by domain or click any technology badge to see where I have applied it across projects, internships, and certifications."
        />

        {/* Interactive Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:scale-95 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white shadow-md shadow-purple-600/20'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-700 hover:text-purple-600 dark:hover:text-purple-400'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[11px] font-mono ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Interactive Selected Skill Context Banner */}
        {selectedSkill && skillContext && (
          <div
            key={selectedSkill}
            className="max-w-3xl mx-auto mb-8 animate-pop-in"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-purple-50/90 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-800/70 px-5 py-3.5 text-sm shadow-sm shadow-purple-500/5">
              <div className="flex items-start sm:items-center gap-2.5 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-600 text-white text-xs font-mono font-semibold shrink-0">
                  <Sparkles size={12} />
                  {selectedSkill}
                </span>
                <span className="text-slate-700 dark:text-slate-200">
                  {[
                    skillContext.experiences.length > 0 &&
                      `Internships: ${skillContext.experiences.map((e) => e.company).join(', ')}`,
                    skillContext.certifications.length > 0 &&
                      `Certified: ${skillContext.certifications.map((c) => c.title).join(', ')}`,
                  ]
                    .filter(Boolean)
                    .join(' · ') ||
                    (skillContext.projects.length > 0
                      ? 'Applied in featured projects:'
                      : 'Core engineering skill in my toolkit.')}
                </span>
                {skillContext.projects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => onInspectProject?.(proj)}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-700 hover:border-purple-400 hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <span>{proj.title.split(':')[0]}</span>
                    <ArrowRight size={11} />
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                {skillContext.projects.length > 0 && (
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 dark:text-purple-300 hover:underline"
                  >
                    <span>All Projects</span>
                    <ArrowRight size={12} />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Clear selected skill"
                  className="p-1 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Skill Cards Grid */}
        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-xl mx-auto'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category, idx) => (
            <SkillCard
              key={`${activeFilter}-${category.id}`}
              category={category}
              selectedSkill={selectedSkill}
              onSelectSkill={setSelectedSkill}
              animationDelayMs={idx * 70}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
