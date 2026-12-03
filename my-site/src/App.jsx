import { useState } from 'react'
import heroImg from './assets/hero.png'
import Hero from "./components/Hero" 
import About from "./components/About"
import Resources from './components/Resources'
import Contact from './components/contact'
const chapters = [Hero, About, Resources, Contact ]

export default function App() {
  const [Step, setStep] = useState(0)
  const finished = step === chapters.length - 1
  
  return (
    <main>
      {chapters.slice(0, step + 1).map((Chapter, i) => (
        <Chapter key={i} />
      ))}
      {!finished && (
        <button onClick={() => setStep(Steptep + 1)}>keep going → </button>
      )} 
    </main>
  );
}


