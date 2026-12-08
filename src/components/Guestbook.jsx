import { useState } from 'react'

function Guestbook() {
  const [message, setMessage] = useState('')
  const [entries, setEntries] = useState([])

  function handleSubmit(event) {
    event.preventDefault()
    if (message === '') {
      return
    }
    setEntries([message, ...entries])
    setMessage('')
  }

  return (
    <section className="guestbook">
      <form onSubmit={handleSubmit}>
        <div className="guestbook-title">YOUR MESSAGE FOR THIS WEBSITE</div>
        <textarea rows="4" value={message} onChange={(event) => setMessage(event.target.value)} />
        <button type="submit" />
      </form>

      <ul>
        {entries.map((entry, index) => (
          <li key={index}>
            <p>{entry}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Guestbook