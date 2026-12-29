export default function Footer() {
  return (
    <footer>
      <div className="container foot">
        <span>© {new Date().getFullYear()} Alaa Almousa</span>
        <span>Gebouwd met React, Three.js &amp; Framer Motion</span>
        <a href="#home">Naar boven ↑</a>
      </div>
    </footer>
  )
}