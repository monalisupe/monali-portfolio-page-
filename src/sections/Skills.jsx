import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import SkillCard from '../components/SkillCard'
import { useInView } from '../hooks/useInView'
import { skillCategories } from '../data/skills'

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

function Skills() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [sectionRef, isVisible] = useInView()

  const visibleCategories =
    activeFilter === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeFilter)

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
          subtitle="Core languages, frameworks, databases, and developer tools I use to build modern web and AI-backed software."
        />

        {/* Interactive Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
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

        {/* Skill Cards Grid */}
        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-xl mx-auto'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category) => (
            <SkillCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
