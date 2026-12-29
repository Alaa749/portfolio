import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import { FILTERS, PROJECTS } from '../data'

// Spotlight die de muis volgt over de kaart
const spotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const list = PROJECTS.filter((p) => filter === 'all' || p.cat.includes(filter))

  return (
    <section id="projects">
      <div className="container">
        <Reveal><div className="eyebrow">04 / PROJECTEN</div></Reveal>
        <Reveal as="h2" className="title">Dingen die ik gebouwd heb</Reveal>

        <Reveal className="filters">
          {FILTERS.map(([id, label]) => (
            <button
              key={id}
              className={`chip ${filter === id ? 'active' : ''}`}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {list.map((p) => {
              const n = String(PROJECTS.indexOf(p) + 1).padStart(2, '0')
              return (
                <motion.article
                  layout
                  key={p.id}
                  className="project"
                  onMouseMove={spotlight}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="p-num">{n}</div>
                  <h3>{p.title}</h3>
                  <p className="p-sub">{p.sub}</p>
                  <p className="p-text">{p.text}</p>
                  <div className="tags">
                    {p.tags.map((t) => <span key={t}>{t}</span>)}
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}