import { useState } from 'react'
import './App.css'
import Hero from "./components/Hero" 
import About from "./components/About"
import Resources from './components/Resources'
import Contact from './components/Contact'
const chapters = [Hero, About, Resources, Contact ]

export default function App() {
  const [step, setStep] = useState(0)
  const finished = step === chapters.length - 1
  const Chapter = chapters[step]
  
  return (
    <main className="page">
      <Chapter />
      {!finished && (
        <button className="next-button" onClick={() => setStep(step + 1)}>
          Keep going →
        </button>
      )} 
    </main>
  );
}


