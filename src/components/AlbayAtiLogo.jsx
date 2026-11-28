// "ALBAY ATI" logosu: ALBAY'ın A'sı albay kasketi takıyor, ATI'nın A'sı yeleli at başı.
// Harfler gerçek metin olduğu için yazı tipi değişse de kasket A'nın üstünde kalır.
const AlbayAtiLogo = ({ className = '' }) => (
  <span className={`aa-logo ${className}`} aria-hidden="true">
    <span className="aa-capped">
      A
      <img className="aa-cap" src="/brand/cap.svg" alt="" width="64" height="44" />
    </span>
    LBAY
    <img className="aa-knight" src="/brand/horse.svg" alt="" width="857" height="904" />
    <span className="aa-ti">TI</span>
  </span>
)
export default AlbayAtiLogo
