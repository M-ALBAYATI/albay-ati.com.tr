// "ALBAY ATI" logosu: ALBAY'ın A'sı albay kasketi takıyor, ATI'nın A'sı satranç atı.
// Harfler gerçek metin olduğu için yazı tipi değişse de kasket A'nın üstünde kalır.
const AlbayAtiLogo = ({ className = '' }) => (
  <span className={`aa-logo ${className}`} aria-hidden="true">
    <span className="aa-capped">
      A
      <img className="aa-cap" src="/brand/cap.svg" alt="" width="64" height="44" />
    </span>
    LBAY
    <img className="aa-knight" src="/brand/knight.svg" alt="" width="120" height="160" />
    <span className="aa-ti">TI</span>
  </span>
)
export default AlbayAtiLogo
