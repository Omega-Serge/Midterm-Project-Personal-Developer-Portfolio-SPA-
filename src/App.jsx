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

  const tintAmount = 0.55

  const pageStyle = {
    position: 'relative',
    zIndex: 0,
    background: currentEra.colors.background,
    backgroundImage: currentContent.backgroundImage ? `url(${currentContent.backgroundImage})` : undefined
  }

  const videoStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    zIndex: -1
  }

  const tintStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: -1,
    background: currentEra.colors.background,
    opacity: tintAmount
  }

  function pickEra(index) {
    setCurrentIndex(index)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="page" style={pageStyle}>
      {currentContent.backgroundVideo && (
        <>
          <video
            key={currentContent.backgroundVideo}
            style={videoStyle}
            src={currentContent.backgroundVideo}
            autoPlay
            loop
            muted
            playsInline
          />
          <div style={tintStyle} />
        </>
      )}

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