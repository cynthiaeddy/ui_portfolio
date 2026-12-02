import me from '../../assets/about/me.png'
import outside from '../../assets/about/outside.png'
import quilt from '../../assets/about/quilt.png'
import cynthia_eddy_resume from '../../assets/about/cynthia_eddy_resume.pdf'

import './About.css'
export const About = () => {
  return (
    <section className='Container about mobile'>
      <div className='AboutContainerNew'>
        <div className='AboutImages'>
          <img src={me} className='AboutImage me' alt={me} />
          <img src={quilt} className='AboutImage' alt={quilt} />
          <img src={outside} className='AboutImage' alt={outside} />
        </div>
        <div className='AboutHi'>i&rsquo;ve been lucky</div>
        <div className='HomeSerif about'>
          enough to <span className='HomeSerif Bold'>design</span> across
          <span className='HomeSerif Bold'> mediums, </span>
          starting in <span className='HomeSerif Bold'>print</span> and
          transitioning to
          <span className='HomeSerif Bold'> digital</span> early —
          <br />
        </div>

        <h3 className='AboutText'>
          working on iPad and iPhone interfaces before they became the norm.
          I’ve also completed programs in UX/UI and software development. My
          work spans editorial, websites, ecommerce, and custom web
          applications. I enjoy the variety, from the creative process to the
          technical challenges of bringing a project to life.
          <br />
          <br />
          Outside of work, I like to keep my hands busy — quilting,
          silversmithing, or experimenting in the kitchen. I find inspiration
          everywhere: walking through the city, catching outdoor concerts, or
          heading to a hiking trail just beyond it. Travel sparks ideas too —
          most recently in Croatia and Mérida, Mexico.
        </h3>
        <footer className='AboutInfo'>
          <a
            href={cynthia_eddy_resume}
            target='_blank'
            rel='noopener noreferrer'
            /* eslint-disable */
            className='About_link'>
            <div className='AboutResume view'>
              view my resume <span className='AboutResume_span'> |</span>{' '}
            </div>
          </a>
          <a href={cynthia_eddy_resume} download>
            <div className='AboutResume download'> download my resume</div>
          </a>
        </footer>
      </div>
    </section>
  )
}
