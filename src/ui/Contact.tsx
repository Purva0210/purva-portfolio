export default function Contact() {
  return (
    <section className="resume">
      <div className="resume-block">
        <h2 className="resume-title">Contact</h2>
        <div className="timeline">
          <div className="tl-entry" data-anchor="contact">
            <span className="tl-dot" aria-hidden="true" />
            <div className="tl-body">
              <ul className="tl-points">
                <li><a className="about-link" href="mailto:salgaonkarpurva02@gmail.com">salgaonkarpurva02@gmail.com</a></li>
                <li><a className="about-link" href="tel:+918693897960">+91 86938 97960</a></li>
                <li>Thane, Maharashtra</li>
                <li><a className="about-link" href="https://github.com/Purva0210" target="_blank" rel="noopener noreferrer">github.com/Purva0210</a></li>
              </ul>
              <p className="tl-credit">
                Inspired by Sen Zheng’s 3D portfolio ·{' '}
                <a className="about-link" href="https://github.com/dayinji/sen-3d-resume" target="_blank" rel="noopener noreferrer">
                  sen-3d-resume
                </a>{' '}
                (MIT)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
