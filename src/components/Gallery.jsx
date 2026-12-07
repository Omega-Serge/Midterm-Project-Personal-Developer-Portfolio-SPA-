import ImageBox from './ImageBox'

function Gallery({ images }) {
  return (
    <section className="gallery">
      {images.map((image, index) => (
        <ImageBox key={index} source={image} />
      ))}
    </section>
  )
}

export default Gallery
