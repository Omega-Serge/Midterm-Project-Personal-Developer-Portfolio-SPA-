import { useState } from 'react'

function Guestbook() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [entries, setEntries] = useState([])

  function handleSubmit(event) {
    event.preventDefault()
    if (name === '' && message === '') {
      return
    }
    setEntries([{ name: name, message: message }, ...entries])
    setName('')
    setMessage('')
  }

  return (
    <section className="guestbook">
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={(event) => setName(event.target.value)} />
        <textarea rows="4" value={message} onChange={(event) => setMessage(event.target.value)} />
        <button type="submit" />
      </form>

      <ul>
        {entries.map((entry, index) => (
          <li key={index}>
            <strong>{entry.name}</strong>
            <p>{entry.message}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Guestbook
