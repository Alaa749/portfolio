import { useEffect, useRef, useState } from 'react'
import {
  animate, motion, useInView, useMotionValue, useSpring, useTransform,
} from 'framer-motion'
import Reveal from './Reveal'
import { PROJECTS } from '../data'

function TiltPhoto() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 15 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 15 })

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { x.set(0); y.set(0) }

  return (
    <Reveal className="photo-wrap">
      <motion.div
        className="photo-tilt"
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <div className="photo">
          <img src={import.meta.env.BASE_URL + 'alaa.jpg'} alt="Portret van Alaa Almousa" loading="lazy" />
        </div>
        <div className="lvl">LVL 3 · MBO</div>
      </motion.div>
    </Reveal>
  )
}

function Counter({ to }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to])

  return <b ref={ref}>{n}</b>
}

export default function About() {
  return (
    <section id="about">
      <div className="container about-grid">
        <TiltPhoto />

        <div className="about-text">
          <Reveal><div className="eyebrow">01 / OVER MIJ</div></Reveal>
          <Reveal as="h2" className="title">
            Ik bouw dingen die je kunt <em>aanraken</em>, spelen en zien.
          </Reveal>
          <Reveal as="p">
            Ik ben Alaa, derdejaars MBO-student Creative Software Developer aan het Grafisch Lyceum Rotterdam.
            Mijn interesse ligt bij zowel webontwikkeling als game development: van webapplicaties met een eigen
            database tot 3D-games in Unity en complete werelden in Blender.
          </Reveal>
          <Reveal as="p">
            Op dit moment loop ik stage bij IT Campus Rotterdam, waar ik in een team werk aan frontend, design en
            3D-modellen. Ik leer snel, werk graag samen en vind het leuk om iets te bouwen waar mensen echt mee
            kunnen spelen.
          </Reveal>

          <Reveal className="stats">
            <div><Counter to={3} /><span>jaar MBO</span></div>
            <div><Counter to={PROJECTS.length} /><span>projecten</span></div>
            <div><Counter to={3} /><span>talen</span></div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}