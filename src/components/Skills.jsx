import Reveal from './Reveal'
import { SKILLS } from '../data'

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <Reveal><div className="eyebrow">02 / SKILLS</div></Reveal>
        <Reveal as="h2" className="title">Mijn toolbox</Reveal>

        <div className="skills-grid">
          {SKILLS.map((group, i) => (
            <Reveal key={group.title} className="skill-card" delay={i * 0.07}>
              <h3>{group.title}</h3>
              <div className="chips">
                {group.items.map((s) => <span key={s}>{s}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}