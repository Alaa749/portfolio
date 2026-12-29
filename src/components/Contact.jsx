import { useState } from 'react'
import Reveal from './Reveal'
import MailLink from './MailLink'
import { useToast } from './Toast'
import { MAIL, copyText, watchMailApp } from '../mail'

export default function Contact() {
  const toast = useToast()
  const [form, setForm] = useState({ naam: '', email: '', bericht: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const naam = form.naam.trim()
    const email = form.email.trim()
    const bericht = form.bericht.trim()

    if (!naam || !email || !bericht) return toast('Vul alle velden in.')
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast('Vul een geldig e-mailadres in.')

    const subject = `Portfolio contact - ${naam}`
    const body = `Naam: ${naam}\nE-mail: ${email}\n\n${bericht}`

    watchMailApp((opened) => {
      if (opened) {
        setForm({ naam: '', email: '', bericht: '' })
      } else {
        copyText(`Aan: ${MAIL}\nOnderwerp: ${subject}\n\n${body}`)
          .then(() => toast('Geen mail-app gevonden. Je bericht is gekopieerd, plak het in een mail naar ' + MAIL))
          .catch(() => toast('Stuur je bericht handmatig naar ' + MAIL))
      }
    })

    window.location.href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="contact">
      <div className="container contact-grid">
        <div>
          <Reveal><div className="eyebrow">05 / CONTACT</div></Reveal>
          <Reveal as="h2" className="title">Laten we iets bouwen.</Reveal>
          <Reveal as="p" className="contact-lead">
            Heb je een vraag, een project of wil je gewoon kennismaken? Stuur me een bericht, ik reageer zo snel mogelijk.
          </Reveal>

          <div className="contact-cards">
            <Reveal>
              <MailLink className="contact-card">
                <small>E-MAIL</small>
                <strong>{MAIL}</strong>
              </MailLink>
            </Reveal>
            <Reveal delay={0.08}>
              <a
                className="contact-card"
                href="https://www.linkedin.com/in/alaa-almousa-655562328"
                target="_blank"
                rel="noopener noreferrer"
              >
                <small>LINKEDIN</small>
                <strong>linkedin.com/in/alaa-almousa ↗</strong>
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <form className="contact-form" onSubmit={submit} noValidate>
            <label>Naam
              <input type="text" value={form.naam} onChange={set('naam')} placeholder="Je naam" required />
            </label>
            <label>E-mail
              <input type="email" value={form.email} onChange={set('email')} placeholder="jij@voorbeeld.nl" required />
            </label>
            <label>Bericht
              <textarea rows="6" value={form.bericht} onChange={set('bericht')} placeholder="Waar kan ik je mee helpen?" required />
            </label>
            <button type="submit" className="btn">Verstuur</button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}