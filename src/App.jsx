import React from 'react'
import Header from './components/Header'
import About from './components/About'
import Hobbies from './components/Hobbies'
import Skills from './components/Skills'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <About />
        <Hobbies />
        <Skills />
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} Your Full Name
      </footer>
    </div>
  )
}
