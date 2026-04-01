import { useState, type CSSProperties } from 'react'
import TopBar from './components/TopBar'
import Programs, { type SelectedProgram } from './components/Programs'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import './App.css'

type FunnelStage = 'careers' | 'form'

function App() {
  const [stage, setStage] = useState<FunnelStage>('careers')
  const [selectedProgram, setSelectedProgram] = useState<SelectedProgram | null>(null)

  const handleSelectProgram = (program: SelectedProgram) => {
    setSelectedProgram(program)
    setStage('form')
  }

  return (
    <div className="app">
      <TopBar />

      {stage === 'careers' && (
        <Programs onSelectProgram={handleSelectProgram} />
      )}

      {stage === 'form' && (
        <section
          className="contact-section"
          style={{ '--career-bg': selectedProgram?.background ?? 'linear-gradient(140deg, #2f3b63 0%, #131a31 100%)' } as CSSProperties}
        >
          <div className="shell shell--form-layout">
            {selectedProgram && (
              <aside className="selected-program-panel" aria-label="Carrera seleccionada">
                <article
                  className="selected-program-card"
                  style={{ '--selected-bg': selectedProgram.background } as CSSProperties}
                >
                  <span className="selected-program-tag">{selectedProgram.categoryLabel}</span>
                  <h3>{selectedProgram.title}</h3>
                  <p>
                    Esta es la carrera elegida. Completa el formulario para recibir información y asesoría personalizada.
                  </p>
                  <div className="selected-program-actions">
                    <a href={selectedProgram.url} target="_blank" rel="noreferrer">
                      Ver detalle
                    </a>
                    <button type="button" onClick={() => setStage('careers')}>
                      Cambiar carrera
                    </button>
                  </div>
                </article>
              </aside>
            )}

            <div className="form-panel">
              <ContactForm
                selectedProgram={selectedProgram?.title ?? ''}
                onChangeProgram={() => setStage('careers')}
              />
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  )
}

export default App
