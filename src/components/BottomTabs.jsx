import { useEffect, useRef } from 'react'

function BottomTabs({ eras, currentIndex, onPick }) {
  const tabsRef = useRef(null)

  useEffect(() => {
    const activeTab = tabsRef.current.children[currentIndex]
    if (activeTab) {
      activeTab.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
    }
  }, [currentIndex])

  return (
    <nav className="bottom-tabs" ref={tabsRef}>
      {eras.map((era, index) => (
        <button
          key={era.id}
          style={{ '--tab-color': era.colors.accent }}
          aria-pressed={index === currentIndex}
          onClick={() => onPick(index)}
        >
          {era.name}
        </button>
      ))}
    </nav>
  )
}

export default BottomTabs
