import React, { useEffect, useMemo, useRef, useState } from 'react'
import './Programs.css'

type ProgramCategory = 'administracion' | 'educacion' | 'ingenieria' | 'negocios'

interface Program {
    id: number
    title: string
    category: ProgramCategory
    url: string
    background: string
}

export interface SelectedProgram {
    title: string
    categoryLabel: string
    background: string
    url: string
}

interface ProgramsProps {
    onSelectProgram: (program: SelectedProgram) => void
}

const PROGRAMS: Program[] = [
    { id: 1, title: 'Diseño de Interiores', category: 'administracion', url: 'https://online.uees.edu.ec/grado/diseno-de-interiores', background: 'linear-gradient(140deg, #4b2e83 0%, #2f194b 55%, #0f0b1d 100%)' },
    { id: 2, title: 'Producción de Contenidos Digitales', category: 'administracion', url: 'https://online.uees.edu.ec/grado/produccion-de-contenido-digitales', background: 'linear-gradient(140deg, #01579b 0%, #004072 52%, #02203a 100%)' },
    { id: 3, title: 'Relaciones Públicas y Producción de Eventos', category: 'administracion', url: 'https://online.uees.edu.ec/grado/relaciones-publicas-y-produccion-de-eventos', background: 'linear-gradient(140deg, #8e24aa 0%, #5d1a72 54%, #31123e 100%)' },
    { id: 4, title: 'Gestión de Medios Digitales', category: 'administracion', url: 'https://online.uees.edu.ec/grado/gestion-de-medios-digitales', background: 'linear-gradient(140deg, #00695c 0%, #004f46 52%, #022f2a 100%)' },
    { id: 5, title: 'Administración de Empresas', category: 'administracion', url: 'https://online.uees.edu.ec/grado/administracion-de-empresas-online', background: 'linear-gradient(140deg, #3f51b5 0%, #283593 52%, #1a237e 100%)' },
    { id: 6, title: 'Derecho', category: 'administracion', url: 'https://online.uees.edu.ec/grado/derecho-online', background: 'linear-gradient(140deg, #5d4037 0%, #4e342e 52%, #3e2723 100%)' },
    { id: 7, title: 'Seguridad Ciudadana y Ciencias Policiales', category: 'administracion', url: 'https://online.uees.edu.ec/grado/seguridad-ciudadana-y-ciencias-policiales', background: 'linear-gradient(140deg, #37474f 0%, #263238 52%, #11181c 100%)' },
    { id: 8, title: 'Marketing', category: 'administracion', url: 'https://online.uees.edu.ec/grado/marketing-online', background: 'linear-gradient(140deg, #d84315 0%, #bf360c 52%, #7f2208 100%)' },
    { id: 9, title: 'Ciencias del Fuego y Seguridad Contra Incendios', category: 'ingenieria', url: 'https://online.uees.edu.ec/grado/ciencias-del-fuego-y-seguridad-contra-incendios', background: 'linear-gradient(140deg, #b71c1c 0%, #8e0000 52%, #580000 100%)' },
    { id: 10, title: 'Ciencia de Datos', category: 'ingenieria', url: 'https://online.uees.edu.ec/grado/ciencia-de-datos', background: 'linear-gradient(140deg, #1565c0 0%, #0d47a1 52%, #082f6d 100%)' },
    { id: 11, title: 'Internet de las Cosas', category: 'ingenieria', url: 'https://online.uees.edu.ec/grado/internet-de-las-cosas', background: 'linear-gradient(140deg, #00838f 0%, #006064 52%, #00363b 100%)' },
    { id: 12, title: 'Computación', category: 'ingenieria', url: 'https://online.uees.edu.ec/grado/ciencias-de-la-computacion-online', background: 'linear-gradient(140deg, #283593 0%, #1a237e 52%, #10154f 100%)' },
    { id: 13, title: 'Desarrollo, Operación y Seguridad de Software', category: 'ingenieria', url: 'https://online.uees.edu.ec/grado/desarrollo-operacion-seguridad-software', background: 'linear-gradient(140deg, #6a1b9a 0%, #4a148c 52%, #2a0d52 100%)' },
    { id: 14, title: 'Gestión Ambiental', category: 'ingenieria', url: 'https://online.uees.edu.ec/grado/gestion-ambiental', background: 'linear-gradient(140deg, #2e7d32 0%, #1b5e20 52%, #103813 100%)' },
    { id: 15, title: 'Logística y Transporte', category: 'ingenieria', url: 'https://online.uees.edu.ec/grado/logistica-y-transporte', background: 'linear-gradient(140deg, #455a64 0%, #37474f 52%, #253238 100%)' },
    { id: 16, title: 'Psicología Organizacional', category: 'educacion', url: 'https://online.uees.edu.ec/grado/psicologia-organizacional', background: 'linear-gradient(140deg, #ad1457 0%, #880e4f 52%, #560a31 100%)' },
    { id: 17, title: 'Educación', category: 'educacion', url: 'https://online.uees.edu.ec/grado/educacion-online', background: 'linear-gradient(140deg, #00897b 0%, #00695c 52%, #004136 100%)' },
    { id: 18, title: 'Comercio Exterior', category: 'negocios', url: 'https://online.uees.edu.ec/grado/comercio-exterior-online', background: 'linear-gradient(140deg, #ef6c00 0%, #e65100 52%, #ac3d00 100%)' },
    { id: 19, title: 'Negocios Digitales', category: 'negocios', url: 'https://online.uees.edu.ec/grado/negocios-digitales', background: 'linear-gradient(140deg, #3949ab 0%, #303f9f 52%, #1f2a68 100%)' },
    { id: 20, title: 'Contabilidad y Auditoría', category: 'negocios', url: 'https://online.uees.edu.ec/grado/contabilidad-y-auditoria-online', background: 'linear-gradient(140deg, #6d4c41 0%, #5d4037 52%, #3f2c26 100%)' },
    { id: 21, title: 'Finanzas', category: 'negocios', url: 'https://online.uees.edu.ec/grado/finanzas-online', background: 'linear-gradient(140deg, #0277bd 0%, #01579b 52%, #01355d 100%)' },
    { id: 22, title: 'Gestión de Talento Humano', category: 'negocios', url: 'https://online.uees.edu.ec/grado/gestion-del-talento-humano', background: 'linear-gradient(140deg, #7b1fa2 0%, #6a1b9a 52%, #431263 100%)' },
    { id: 23, title: 'Gestión de Negocios Internacionales', category: 'negocios', url: 'https://online.uees.edu.ec/grado/negocios-internacionales', background: 'linear-gradient(140deg, #1565c0 0%, #0d47a1 52%, #072d69 100%)' },
    { id: 24, title: 'Gestión Comercial', category: 'negocios', url: 'https://online.uees.edu.ec/grado/gestion-comercial', background: 'linear-gradient(140deg, #00838f 0%, #006064 52%, #00363b 100%)' },
]

const CATEGORY_LABEL: Record<'todas' | ProgramCategory, string> = {
    todas: 'Todas',
    administracion: 'Administración',
    educacion: 'Educación',
    ingenieria: 'Ingeniería',
    negocios: 'Negocios',
}

const CATEGORY_ORDER: Array<'todas' | ProgramCategory> = ['todas', 'administracion', 'educacion', 'ingenieria', 'negocios']

const Programs: React.FC<ProgramsProps> = ({ onSelectProgram }) => {
    const [activeCategory, setActiveCategory] = useState<'todas' | ProgramCategory>('todas')
    const [activeCardIndex, setActiveCardIndex] = useState(0)
    const trackRef = useRef<HTMLDivElement>(null)

    const filteredPrograms = useMemo(() => {
        if (activeCategory === 'todas') {
            return PROGRAMS
        }
        return PROGRAMS.filter((program) => program.category === activeCategory)
    }, [activeCategory])

    const activeProgram = filteredPrograms[activeCardIndex] ?? filteredPrograms[0]

    const scrollToCard = (index: number, behavior: ScrollBehavior = 'smooth') => {
        const track = trackRef.current
        if (!track || filteredPrograms.length === 0) {
            return
        }

        const bounded = Math.max(0, Math.min(index, filteredPrograms.length - 1))
        const card = track.children[bounded] as HTMLElement | undefined
        if (!card) {
            return
        }

        const left = card.offsetLeft - Math.max(0, (track.clientWidth - card.clientWidth) / 2)
        track.scrollTo({ left, behavior })
        setActiveCardIndex(bounded)
    }

    useEffect(() => {
        setActiveCardIndex(0)
        requestAnimationFrame(() => {
            scrollToCard(0, 'auto')
        })
    }, [activeCategory, filteredPrograms.length])

    useEffect(() => {
        const track = trackRef.current
        if (!track) {
            return
        }

        let rafId = 0

        const syncActiveCard = () => {
            if (filteredPrograms.length === 0) {
                return
            }

            const center = track.scrollLeft + track.clientWidth / 2
            let nearestIndex = 0
            let nearestDistance = Number.POSITIVE_INFINITY

            for (let i = 0; i < track.children.length; i += 1) {
                const card = track.children[i] as HTMLElement
                const cardCenter = card.offsetLeft + card.clientWidth / 2
                const distance = Math.abs(center - cardCenter)

                if (distance < nearestDistance) {
                    nearestDistance = distance
                    nearestIndex = i
                }
            }

            if (nearestIndex !== activeCardIndex) {
                setActiveCardIndex(nearestIndex)
            }
        }

        const onScroll = () => {
            if (rafId) {
                cancelAnimationFrame(rafId)
            }
            rafId = requestAnimationFrame(syncActiveCard)
        }

        const onResize = () => {
            scrollToCard(activeCardIndex, 'auto')
        }

        track.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onResize)

        return () => {
            track.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onResize)
            if (rafId) {
                cancelAnimationFrame(rafId)
            }
        }
    }, [activeCardIndex, filteredPrograms.length])

    const canGoPrevious = activeCardIndex > 0
    const canGoNext = activeCardIndex < filteredPrograms.length - 1

    const sectionStyle = {
        '--program-bg': activeProgram?.background ?? 'linear-gradient(140deg, #1a1d2b 0%, #0f111a 100%)',
    } as React.CSSProperties

    return (
        <section className="programs" style={sectionStyle}>
            <div className="shell">
                <div className="section-head">
                    <h2>Carreras Online UEES</h2>
                </div>

                <div className="catalog-filter" aria-label="Filtro de carreras">
                    {CATEGORY_ORDER.map((category) => (
                        <button
                            key={category}
                            type="button"
                            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                            onClick={() => setActiveCategory(category)}
                            aria-pressed={activeCategory === category}
                        >
                            {CATEGORY_LABEL[category]}
                        </button>
                    ))}
                </div>

                <div className="programs-carousel">
                    <button
                        className="carousel-btn"
                        onClick={() => scrollToCard(activeCardIndex - 1)}
                        disabled={!canGoPrevious}
                        type="button"
                        aria-label="Ver carrera anterior"
                    >
                        <span className="carousel-btn-icon">&#8249;</span>
                    </button>

                    <div className="programs-grid" ref={trackRef}>
                        {filteredPrograms.map((program, index) => (
                            <article
                                key={program.id}
                                className={`program-item ${index === activeCardIndex ? 'is-active' : ''}`}
                                aria-current={index === activeCardIndex ? 'true' : 'false'}
                            >
                                <div className="program-card">
                                    <span className="program-tag">{CATEGORY_LABEL[program.category]}</span>
                                    <h3 className="program-title">{program.title}</h3>
                                    <p className="program-copy">Foto pendiente de adaptar</p>
                                    <div className="program-actions">
                                        <a className="program-ghost-link" href={program.url} target="_blank" rel="noreferrer">
                                            Ver detalle
                                        </a>
                                        <button
                                            type="button"
                                            className="program-cta"
                                            onClick={() =>
                                                onSelectProgram({
                                                    title: program.title,
                                                    categoryLabel: CATEGORY_LABEL[program.category],
                                                    background: program.background,
                                                    url: program.url,
                                                })
                                            }
                                        >
                                            Elegir carrera
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    <button
                        className="carousel-btn"
                        onClick={() => scrollToCard(activeCardIndex + 1)}
                        disabled={!canGoNext}
                        type="button"
                        aria-label="Ver siguiente carrera"
                    >
                        <span className="carousel-btn-icon">&#8250;</span>
                    </button>
                </div>

                <div className="carousel-pagination">
                    <span className="carousel-page">
                        Carrera {Math.min(activeCardIndex + 1, filteredPrograms.length)} de {filteredPrograms.length}
                    </span>
                </div>
            </div>
        </section>
    )
}

export default Programs
