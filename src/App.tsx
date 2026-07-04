
import { Hero } from './sections/Hero';
import { Navbar } from './components/Navbar';
import { ValueProps } from './sections/ValueProps';
import { Pricing } from './sections/Pricing';

function App() {

  return (
    <>
      <main className="min-h-screen bg-[#020205] text-slate-100 font-sans selection:bg-purple-500/30">
      <Navbar />
      <Hero />
      <ValueProps/>
      <Pricing />
    </main>
    </>
  )
}

export default App
