// Atlas ve JobRadar'ın kendi uygulamalarındaki başlıkları: aynı logo, aynı yazı, aynı animasyon.
import atlasLogo from '../brands/atlas-logo.svg?raw'
import '../brands/brands.css'

export const AtlasBrand = () => (
  <div className="brand-chip atlas-chip" role="img" aria-label="Atlas Medical">
    <span className="atlas-logo" aria-hidden="true" dangerouslySetInnerHTML={{ __html: atlasLogo }} />
    <span className="pbrand" aria-hidden="true">
      <b className="pb1">
        <i className="pbl">Λ</i>TLΛS
      </b>
      <svg className="pbk" viewBox="0 0 46 36" width="46" height="36">
        <path
          d="M0 31H7q2.5-4 5 0h2.5l1.8 2.2L22.5 4l5.4 41 2.4-14h2.2q3-6 6 0H46"
          fill="none"
          stroke="#f472b6"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="pbk-p"
          d="M0 31H7q2.5-4 5 0h2.5l1.8 2.2L22.5 4l5.4 41 2.4-14h2.2q3-6 6 0H46"
          pathLength="100"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <b className="pb2">MEDICΛL</b>
    </span>
  </div>
)

// JobRadar panelindeki logo dosyasının aynısı, panelde olduğu gibi <img> ile:
// radar aynı hızda döner, ışın her turda "Radar" yazısının üzerinden geçer.
export const JobRadarBrand = () => (
  <div className="brand-chip jobradar-chip">
    <img className="jr-logo" src="/jobradar/logo.svg" alt="JobRadar" width="150" height="32" />
  </div>
)
