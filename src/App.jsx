import { useEffect, useRef, useState } from 'react'
import { eras } from './eras'

function Edit({ as: T = 'div', className = '' }) {
  return <T className={'ed ' + className} contentEditable suppressContentEditableWarning />
}

function Slot({ src = '', className = '' }) {
  const [url, setUrl] = useState(src)
  useEffect(() => setUrl(src), [src])
  const pick = (ev) => {
    const f = ev.target.files[0]
    if (f) setUrl(URL.createObjectURL(f))
  }
  return (
    <label className={'slot ' + className}>
      {url && <img src={url} alt="" />}
      <input type="file" accept="image/*" hidden onChange={pick} />
    </label>
  )
}

function Gallery({ items }) {
  return (
    <section className="gallery">
      {items.map((s, n) => (
        <Slot key={n} src={s} />
      ))}
    </section>
  )
}

function Guest() {
  const [list, setList] = useState([])
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const submit = (ev) => {
    ev.preventDefault()
    if (!a && !b) return
    setList([{ a, b }, ...list])
    setA('')
    setB('')
  }
  return (
    <section className="guest">
      <form onSubmit={submit}>
        <input value={a} onChange={(ev) => setA(ev.target.value)} />
        <textarea rows="4" value={b} onChange={(ev) => setB(ev.target.value)} />
        <button type="submit" />
      </form>
      <ul>
        {list.map((x, n) => (
          <li key={n}>
            <strong>{x.a}</strong>
            <p>{x.b}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Era({ e, hidden }) {
  const vars = {
    '--paper': e.paper,
    '--ink': e.ink,
    '--accent': e.accent,
    '--head': e.head,
    '--body': e.body,
    '--frame': e.frame,
    '--tt': e.tt,
    '--ls': e.ls,
    '--tilt': e.tilt,
    '--filter': e.filter
  }
  return (
    <main className={'paper l-' + e.layout} style={vars} hidden={hidden}>
      <header className="mast">
        <Edit className="box" />
        <Edit as="h1" className="title" />
        <Edit className="box" />
      </header>
      <hr className="rule" />
      <section className="hero" id={e.id + "-hero"}>
        <Slot src={e.images.hero} className="hero-img" />
        <div className="copy">
          <Edit as="h2" className="head" />
          <Edit className="tall" />
        </div>
      </section>
      <hr className="rule" />
      <section className="lower" id={e.id + "-story"}>
        <Slot src={e.images.side} className="side-img" />
        <div className="copy">
          <Edit as="h2" className="head sm" />
          <Edit className="tall" />
          <blockquote>
            <Edit />
          </blockquote>
          <Edit />
        </div>
        <aside className="side">
          <Edit as="h3" className="head sm" />
          <Edit className="tall" />
          <div className="stack">
            <Edit />
            <Edit />
            <Edit />
            <Edit />
          </div>
        </aside>
      </section>
      <hr className="rule" />
      <div id={e.id + "-gallery"}>
        <Gallery items={e.images.gallery} />
      </div>
      <hr className="rule" />
      <div id={e.id + "-guest"}>
        <Guest />
      </div>
      <hr className="rule" />
      <Edit as="footer" className="tall" />
    </main>
  )
}

const targets = ['hero', 'story', 'gallery', 'guest']

function Menu({ e, hidden }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const k = (ev) => ev.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])
  useEffect(() => {
    if (hidden) setOpen(false)
  }, [hidden])
  const go = (t) => {
    document.getElementById(e.id + '-' + t)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }
  const vars = { '--paper': e.paper, '--ink': e.ink, '--accent': e.accent, '--head': e.head, '--body': e.body, '--frame': e.frame, '--bg': e.bg }
  if (hidden) return null
  return (
    <div className="menu" style={vars} data-open={open}>
      <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span />
        <span />
        <span />
      </button>
      {open && (
        <div className="panel">
          {targets.map((t) => (
            <div className="row" key={t}>
              <Edit className="grow" />
              <button className="go" onClick={() => go(t)} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [i, setI] = useState(0)
  const cur = eras[i]
  const navRef = useRef(null)
  useEffect(() => {
    navRef.current?.children[i]?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [i])
  return (
    <div
      className="page"
      style={{
        background: cur.bg,
        backgroundImage: cur.backdrop ? `url(${cur.backdrop})` : undefined
      }}
    >
      {eras.map((e, n) => (
        <Era key={e.id} e={e} hidden={n !== i} />
      ))}
      {eras.map((e, n) => (
        <Menu key={e.id} e={e} hidden={n !== i} />
      ))}
      <nav className="nav" ref={navRef}>
        {eras.map((e, n) => (
          <button
            key={e.id}
            style={{ '--c': e.accent }}
            aria-pressed={n === i}
            onClick={() => {
              setI(n)
              window.scrollTo({ top: 0 })
            }}
          >
            {e.name}
          </button>
        ))}
      </nav>
    </div>
  )
}
