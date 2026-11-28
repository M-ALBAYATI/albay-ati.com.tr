// "ALBAY ATI" logosu: ALBAY'ın A'sı albay kasketi takıyor, ATI'nın A'sı yeleli at başı.
// Harfler gerçek metin olduğu için yazı tipi değişse de kasket A'nın üstünde kalır.
// Animasyon (9 sn'de bir): kasket selam verir, yıldız parlar, ardından atın yelesinden ışık geçer.
const AlbayAtiLogo = ({ className = '' }) => (
  <span className={`aa-logo ${className}`} aria-hidden="true">
    <span className="aa-capped">
      A
      <img className="aa-cap" src="/brand/cap.svg" alt="" width="64" height="44" />
      <i className="aa-spark" />
    </span>
    LBAY
    <span className="aa-horse">
      <img className="aa-knight" src="/brand/horse.svg" alt="" width="857" height="904" />
      <i className="aa-shine" />
    </span>
    <span className="aa-ti">TI</span>
  </span>
)
export default AlbayAtiLogo
