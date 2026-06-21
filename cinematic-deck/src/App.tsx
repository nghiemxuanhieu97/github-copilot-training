import { ParticleBackground } from './background/ParticleBackground'
import { SlideContainer }     from './components/SlideContainer'
import { slides }             from './slides/index'

export default function App() {
  return (
    <>
      <ParticleBackground count={90} />
      <SlideContainer slides={slides} />
    </>
  )
}
