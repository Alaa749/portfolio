import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import KnightScene from './KnightScene'
import MailLink from './MailLink'
import { PHRASES } from '../data'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] } },
}

function Typed() {
  const [text, setText] = useState('')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(PHRASES[0])
      return
    }
    let p = 0, c = 0, del = false, t
    const tick = () => {
      const phrase = PHRASES[p]
      setText(phrase.slice(0, c))
      if (!del && c === phrase.length) { del = true; t = setTimeout(tick, 1800); return }
      if (del && c === 0) { del = false; p = (p + 1) % PHRASES.length; t = setTimeout(tick, 400); return }
      c += del ? -1 : 1
      t = setTimeout(tick, del ? 28 : 55)
    }
    tick()
    return () => clearTimeout(t)
  }, [])

  return (
    <p className="typed-line">
      {text}
      <span className="cursor">▌</span>
    </p>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div className="container hero-inner" variants={container} initial="hidden" animate="show">
        <motion.div className="status" variants={item}>
          <span className="dot" /> Stagiair bij IT Campus Rotterdam
        </motion.div>

        <motion.h1 className="name" variants={item}>
          <span>ALAA</span>
          <KnightScene />
          <span>ALMOUSA</span>
        </motion.h1>

        <motion.p className="role" variants={item}>Creative Software Developer</motion.p>
        <motion.div variants={item}><Typed /></motion.div>

        <motion.div className="cta" variants={item}>
          <a href="#projects" className="btn">Bekijk projecten</a>
          <a href="#contact" className="btn ghost">Neem contact op</a>
        </motion.div>

        <motion.div className="hero-links" variants={item}>
          <a href="https://www.linkedin.com/in/alaa-almousa-655562328" target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <MailLink>101450@glr.nl</MailLink>
        </motion.div>
      </motion.div>

      <a href="#about" className="scroll-cue" aria-label="Scroll naar beneden"><span /></a>
    </section>
  )
}