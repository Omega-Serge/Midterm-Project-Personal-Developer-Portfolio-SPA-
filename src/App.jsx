import { useState } from 'react'
import { eras } from './data/eras'
import { content } from './data/content'
import EraPage from './components/EraPage'
import HamburgerMenu from './components/HamburgerMenu'
import BottomTabs from './components/BottomTabs'

function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const currentEra = eras[currentIndex]
  const currentContent = content[currentEra.id]

  const pageStyle = {
    background: currentEra.colors.background,
    backgroundImage: currentContent.backgroundImage ? `url(${currentContent.backgroundImage})` : undefined
  }

  function pickEra(index) {
    setCurrentIndex(index)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="page" style={pageStyle}>
      {eras.map((era, index) => (
        <EraPage
          key={era.id}
          era={era}
          content={content[era.id]}
          hidden={index !== currentIndex}
        />
      ))}

      <HamburgerMenu key={currentEra.id} era={currentEra} content={currentContent} />

      <BottomTabs eras={eras} currentIndex={currentIndex} onPick={pickEra} />
    </div>
  )
}

export default App
