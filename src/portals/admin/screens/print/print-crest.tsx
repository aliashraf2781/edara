const CREST = {
  // The print rows are forced LTR, so the "start" crest sits on the left.
  start: { src: '/topleft.png', alt: 'شعار إدارة شئون الطلبة والامتحانات' },
  end: { src: '/topright.png', alt: 'محافظة الدقهلية — مديرية التربية والتعليم' },
} as const

/** The two official crests printed at the top of every document; the text is fixed Arabic by design. */
export function PrintCrest({ side }: { side: keyof typeof CREST }) {
  return <img className={`crest crest-${side}`} src={CREST[side].src} alt={CREST[side].alt} />
}
