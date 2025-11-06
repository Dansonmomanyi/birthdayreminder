import { useState } from 'react'
import peopleData from './data'
import './App.css'

function App() {
  const [people, setPeople] = useState(peopleData)

  const removePerson = (id) => {
    setPeople((prev) => prev.filter((p) => p.id !== id))
  }

  const clearAll = () => setPeople([])
  const reset = () => setPeople(peopleData)

  return (
    <main className="app-container">
      <section className="card">
        <header className="card-header">
          <h2>{people.length} birthdays today</h2>
        </header>

        <div className="people-list">
          {people.map((person) => (
            <article className="person" key={person.id}>
              <img src={person.image} alt={person.name} className="avatar" />
              <div className="person-info">
                <h4>{person.name}</h4>
                <p className="age">{person.age === null ? 'Unknown' : `${person.age} years`}</p>
              </div>
              <button className="remove-btn" onClick={() => removePerson(person.id)} aria-label={`Remove ${person.name}`}>
                remove
              </button>
            </article>
          ))}
        </div>

        <footer className="card-footer">
          <button className="btn secondary" onClick={reset} aria-label="Reset list to original">Reset</button>
          <button className="btn" onClick={clearAll} aria-label="Clear all birthdays">Clear All</button>
        </footer>
      </section>
    </main>
  )
}

export default App
