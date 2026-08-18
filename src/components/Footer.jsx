import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="mono-tag">© {new Date().getFullYear()} Somya Jain</p>
        <p className="mono-tag">Built with real data, no placeholders.</p>
      </div>
    </footer>
  )
}
