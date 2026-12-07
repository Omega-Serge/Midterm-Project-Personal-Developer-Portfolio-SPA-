import { useEffect, useState } from 'react'

function ImageBox({ source = '', className = '' }) {
  const [imageUrl, setImageUrl] = useState(source)

  useEffect(() => {
    setImageUrl(source)
  }, [source])

  function chooseFile(event) {
    const file = event.target.files[0]
    if (file) {
      setImageUrl(URL.createObjectURL(file))
    }
  }

  return (
    <label className={'image-box ' + className}>
      {imageUrl && <img src={imageUrl} alt="" />}
      <input type="file" accept="image/*" hidden onChange={chooseFile} />
    </label>
  )
}

export default ImageBox
