import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import SkillCard from '../components/SkillCard'
import { skillCategories } from '../data/skills'

const filterTabs = [
  { id: 'all', label: 'All Skills' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'databases', label: 'Databases' },
  { id: 'tools', label: 'Tools' },
]

function Skills() {
  const [activeFilter, setActiveFilter] = useState('all')

  const visibleCategories =
    activeFilter === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeFilter)

  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">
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
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-md shadow-purple-600/20'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-700 hover:text-purple-600 dark:hover:text-purple-400'
                }`}
              >
                {tab.label}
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
