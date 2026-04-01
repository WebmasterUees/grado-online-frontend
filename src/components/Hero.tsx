import React, { useEffect } from 'react'
import gsap from 'gsap'
import './Hero.css'
import { EXTERNAL_IMAGES } from '../config/imageLinks'

const Hero: React.FC = () => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      return
    }

    // Animación GSAP para el hero
    const ctx = gsap.context(() => {
      gsap.from('.hero h1', {
        duration: 0.8,
        opacity: 0,
        y: 20,
        delay: 0.2,
      })

      gsap.from('.hero p', {
        duration: 0.8,
        opacity: 0,
        y: 20,
        delay: 0.4,
      })

      gsap.from('.hero-badges', {
        duration: 0.8,
        opacity: 0,
        x: 20,
        delay: 0.6,
      })
    })

    return () => {
      ctx.revert()
    }
  }, [])

  const heroStyle = {
    '--hero-bg-image': `url('${EXTERNAL_IMAGES.heroBackground}')`,
  } as React.CSSProperties

  return (
    <>
      <section className="hero" style={heroStyle}>
        <div className="hero-content">
          <div>
            <img src={EXTERNAL_IMAGES.heroLogo} alt="UEES Online" className="hero-mark" width={250} height={84} />
            <h1>Carrera de Grado</h1>
            <p>100% Online</p>
          </div>

          <div className="hero-badges">
            <div className="hero-badge">Título válido en Estados Unidos</div>
            <div className="hero-badge">Top 1 en Iberoamérica: Excelencia online</div>
            <div className="hero-badge">Universidad #1 en Ecuador</div>
            <div className="hero-badge">Única 5 estrellas en Ecuador</div>
          </div>
        </div>
      </section>

      <div className="shell banner-wrap">
        <a href="https://uees.edu.ec/equivalencia" target="_blank" rel="noreferrer" className="equiv-card d-desktop">
          <img
            src={EXTERNAL_IMAGES.equivalenciaBanner}
            alt="Título equivalente en Estados Unidos"
            title="Título equivalente en Estados Unidos"
            width={1200}
            height={286}
          />
        </a>
        <a href="https://uees.edu.ec/equivalencia" target="_blank" rel="noreferrer" className="equiv-card d-mobile">
          <img
            src={EXTERNAL_IMAGES.equivalenciaBannerMobile}
            alt="Título equivalente en Estados Unidos"
            title="Título equivalente en Estados Unidos"
            width={720}
            height={900}
          />
        </a>
      </div>
    </>
  )
}

export default Hero
