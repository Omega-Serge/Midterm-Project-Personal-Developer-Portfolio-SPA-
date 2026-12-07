import { useEffect, useState } from 'react'
import EditableText from './EditableText'

const sections = ['intro', 'story', 'gallery', 'guestbook']

function HamburgerMenu({ era, content }) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  function jumpTo(section) {
    const element = document.getElementById(era.id + '-' + section)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  const style = {
    '--bg': era.colors.background,
    '--paper': era.colors.paper,
    '--text': era.colors.text,
    '--accent': era.colors.accent,
    '--body-font': era.fonts.body,
    '--border': era.border
  }

  return (
    <div className="hamburger-menu" style={style} data-open={isOpen}>
      <button
        className="hamburger-button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span />
        <span />
        <span />
      </button>

      {isOpen && (
        <div className="menu-panel">
          {sections.map((section, index) => (
            <div className="menu-row" key={section}>
              <EditableText className="menu-label">{content.text.menu[index]}</EditableText>
              <button className="menu-go" onClick={() => jumpTo(section)} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default HamburgerMenu
