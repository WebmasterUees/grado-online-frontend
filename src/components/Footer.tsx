import React from 'react'
import './Footer.css'

const Footer: React.FC = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-certifications">
        <div className="shell">
          <div className="footer-brand-panel">
            <div className="footer-main">
              <img
                src="https://www.uees.edu.ec/wp-content/uploads/2021/09/Logo-uess-onLine-1.png"
                alt="UEES Online"
                width={180}
                height={75}
                loading="lazy"
              />
              <div className="footer-contact">
                <div>(04) 500 0950 Ext. 1220 -1234</div>
                <div>
                  <a href="mailto:admisiones@uees.edu.ec">admisiones@uees.edu.ec</a>
                </div>
              </div>
            </div>
          </div>
          <img
            src="/images/uees-universidad-numero-1-del-ecuador-rancking.png"
            alt="Ranking QS reconocido a nivel mundial"
            title="Ranking QS"
            width={175}
            height={175}
            loading="lazy"
          />
          <img
            src="/images/uees-universidad-numero-1-del-ecuador-ranckings-en-qs-iberoamerica-scaled-2.png"
            alt="THE World University Rankings 2026"
            title="THE 2026"
            width={175}
            height={175}
            loading="lazy"
          />
          <img
            src="/images/uees-universidad-numero-1-del-ecuador-ranckings-en-qs-iberoamerica-scaled-3.png"
            alt="Ranking Educativo Innovatec Top 1"
            title="Innovatec Top 1"
            width={175}
            height={175}
            loading="lazy"
          />
        </div>
      </div>

      <div className="footer-bottom">
        <div className="shell">
          <div>© {year} UEES. Todos los derechos reservados.</div>
          <div>Non Progredi Regredi Est.</div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
