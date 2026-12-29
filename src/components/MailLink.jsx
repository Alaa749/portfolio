import { MAIL, copyText, watchMailApp } from '../mail'
import { useToast } from './Toast'

export default function MailLink({ className, children }) {
  const toast = useToast()

  const onClick = () => {
    watchMailApp((opened) => {
      if (opened) return
      copyText(MAIL)
        .then(() => toast('Geen mail-app gevonden. E-mailadres gekopieerd: ' + MAIL))
        .catch(() => toast('Mail me op ' + MAIL))
    })
  }

  return (
    <a href={`mailto:${MAIL}`} className={className} onClick={onClick}>
      {children}
    </a>
  )
}
