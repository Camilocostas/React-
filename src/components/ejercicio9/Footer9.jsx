const links = ['Nulla', 'Pharetra', 'Luctus', 'Ipsum', 'Proin', 'Placerat']

function Footer9() {
  return (
    <footer className="footer9">
      <div className="footer9-links">
        {links.map((link) => (
          <span key={link} className="footer9-link">{link}</span>
        ))}
      </div>
      <span>© Copyright Lorem ipsum</span>
    </footer>
  )
}

export default Footer9