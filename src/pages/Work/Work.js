import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import './Work.css'
import { Cards } from '../../components/Cards/Cards'
import ScrollDownIconCircle from '../../components/Button_animated/ScrollDownIconCircle'

export const Work = () => {
  const location = useLocation()
  const fromHome = location.state?.fromHome === true
  const [fadeIn, setFadeIn] = useState(fromHome ? false : true)

  useEffect(() => {
    if (fromHome) {
      const timer = setTimeout(() => setFadeIn(true), 50)
      return () => clearTimeout(timer)
    }
  }, [fromHome])
  return (
    <div className={`work-wrapper ${fadeIn ? 'fade-in' : ''}`}>
      <section className='HomeContainer'>
        <div className='HomeContainerTop'>
          <div className='AboutHome'>hiya, i&rsquo;m cynthia.</div>
          <div className='HomeSerif'>
            i design <span className='HomeSerif Bold'>beautiful</span>,
            <br /> <span className='HomeSerif Bold'>thoughtful</span> visual
            systems <br />
            through <span className='HomeSerif Bold comma'>typography</span>,
            <br />
            <span className='HomeSerif Bold'>storytelling</span>, and <br />
            digital craft.{' '}
            <h6 className='after_thought'>
              visual designer <span>available for freelance</span>
              <br />
            </h6>
            <ScrollDownIconCircle />
          </div>
        </div>
        <div className='HomeContainerBottom'>
          <Cards />
        </div>
      </section>
    </div>
  )
}
