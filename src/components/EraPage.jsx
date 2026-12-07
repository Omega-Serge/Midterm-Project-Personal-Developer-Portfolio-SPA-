import EditableText from './EditableText'
import ImageBox from './ImageBox'
import Gallery from './Gallery'
import Guestbook from './Guestbook'

function EraPage({ era, content, hidden }) {
  const text = content.text
  const images = content.images

  const style = {
    '--paper': era.colors.paper,
    '--text': era.colors.text,
    '--accent': era.colors.accent,
    '--heading-font': era.fonts.heading,
    '--body-font': era.fonts.body,
    '--border': era.border,
    '--letter-case': era.letterCase,
    '--letter-spacing': era.letterSpacing,
    '--tilt': era.tilt,
    '--image-filter': era.imageFilter
  }

  return (
    <main className={'era-page layout-' + era.layout} style={style} hidden={hidden}>
      <header className="header">
      <div className="header-box">
        <EditableText className="box-line">{text.topLeft}</EditableText>
        <EditableText className="box-line">{text.topLeftBottom}</EditableText>
        </div>        
        <EditableText tag="h1" className="title">{text.title}</EditableText>
        <div className="header-box">
          <EditableText className="box-line">{text.topRight}</EditableText>
          <EditableText className="box-line">{text.topRightBottom}</EditableText>
          </div>      
      </header>

      <hr className="divider" />

      <section className="intro" id={era.id + '-intro'}>
        <ImageBox source={images.hero} className="big-image" />
        <div className="column">
          <EditableText tag="h2" className="headline">{text.headline1}</EditableText>
          <EditableText className="article">{text.article1}</EditableText>
          <ImageBox source={images.extra} className="extra-image" />
        </div>
      </section>

      <hr className="divider" />

      <section className="story" id={era.id + '-story'}>
        <ImageBox source={images.side} className="small-image" />

        <div className="column">
          <EditableText tag="h2" className="headline small">{text.headline2}</EditableText>
          <EditableText className="article">{text.article2}</EditableText>
          <blockquote>
            <EditableText>{text.quote}</EditableText>
          </blockquote>
          <EditableText>{text.note}</EditableText>
        </div>

        <aside className="side-box">
          <EditableText tag="h3" className="headline small">{text.sideTitle}</EditableText>
          <EditableText className="article">{text.sideText}</EditableText>
          <div className="repeat-lines">
            {text.lines.map((line, index) => (
              <EditableText key={index}>{line}</EditableText>
              ))}
          </div>
        </aside>
      </section>

      <hr className="divider" />

      <div id={era.id + '-gallery'}>
        <Gallery images={images.gallery} />
      </div>

      <hr className="divider" />

      <div id={era.id + '-guestbook'}>
        <Guestbook />
      </div>

      <hr className="divider" />

      <EditableText tag="footer" className="article">{text.footer}</EditableText>
    </main>
  )
}

export default EraPage
