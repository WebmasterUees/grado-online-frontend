import React from 'react'
import './TopBar.css'

const TopBar: React.FC = () => {
  return (
    <div className="topbar">
      <div className="shell">
        <div className="topbar-inner">
          <div className="contact">
            <a href="mailto:gradoonline@uees.edu.ec" target="_blank" rel="noreferrer">
              <i className="fa fa-envelope-open-o" aria-hidden="true"></i> gradoonline@uees.edu.ec
            </a>
            <a href="https://wa.me/593980068660" target="_blank" rel="noreferrer">
              <i className="fa fa-whatsapp" aria-hidden="true"></i> +593980068660
            </a>
          </div>
          <div className="quick-links">
            <a href="https://online.uees.edu.ec/validacion-de-conocimientos" target="_blank" rel="noreferrer">
              Validación
            </a>
            <a href="https://online.uees.edu.ec/homologacion-de-estudios" target="_blank" rel="noreferrer">
              Homologación
            </a>
            <a
              href="https://api.whatsapp.com/send?phone=593980068660&text=Hola%20solicito%20informaci%C3%B3n%20de%20las%20carreras%20de%20grado%20en%20l%C3%ADnea"
              className="wa-button"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fa fa-whatsapp" aria-hidden="true"></i> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopBar
