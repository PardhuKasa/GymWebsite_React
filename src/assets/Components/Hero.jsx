import React from 'react'
import "./styles/hero.css"
const Hero = () => {
  return (
    <section className='hero' id='hero'>
      <div className='hero-overlay'>
        <div className="hero-content">
          <h1 className='hero-title'>TRANSFORM YOUR <span>BODY</span>&MIND</h1>
          <p className='hero-subtitle'>Unleash Your Inner Strength With <strong>FitnessHub</strong>-Where Passion Meets Power</p>
          <div className='hero-btns'>
            <button className='btn-primary'>Join Now</button>
            <button className='btn-secondary'>Explore Programs</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero