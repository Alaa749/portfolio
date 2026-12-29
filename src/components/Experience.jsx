import Reveal from './Reveal'
import { EXPERIENCE } from '../data'

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <Reveal><div className="eyebrow">03 / ERVARING</div></Reveal>
        <Reveal as="h2" className="title">Stage &amp; opleiding</Reveal>

        <div className="timeline">
          {EXPERIENCE.map((e) => (
            <Reveal as="article" className="t-item" key={e.title}>
              <div className="t-date">{e.date}</div>
              <h3>{e.title}</h3>
              <div className="t-org">{e.org}</div>
              {e.points.length > 0 && (
                <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}