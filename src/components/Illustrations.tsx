// Ilustrações geométricas simples, na paleta oliva e mostarda do site (decorativas, sem texto).
const C = { mustard: '#F4C14E', olive: '#66753A', cream: '#FFFDF7', dark: '#2A3B22', sage: '#C9D3A5' }

export function ShapesIllustration() {
  return <svg viewBox="0 0 200 110" role="presentation" aria-hidden="true" focusable="false">
    <rect x="14" y="34" width="46" height="46" rx="8" fill="none" stroke={C.cream} strokeWidth="4"/>
    <path d="M100 24 L140 84 L60 84 Z" transform="translate(12 -2)" fill={C.mustard}/>
    <circle cx="168" cy="52" r="26" fill={C.sage}/>
    <circle cx="168" cy="52" r="9" fill={C.olive}/>
    <path d="M98 16 v18 M89 25 h18" stroke={C.cream} strokeWidth="4" strokeLinecap="round"/>
    <circle cx="40" cy="96" r="4" fill={C.mustard}/><circle cx="62" cy="96" r="4" fill={C.sage}/><circle cx="84" cy="96" r="4" fill={C.cream}/>
  </svg>
}

export function NotebookIllustration() {
  return <svg viewBox="0 0 200 110" role="presentation" aria-hidden="true" focusable="false">
    <rect x="44" y="12" width="84" height="88" rx="10" fill={C.cream} stroke={C.olive} strokeWidth="3"/>
    {[26, 40, 54, 68, 82].map(y => <circle key={y} cx="44" cy={y} r="4.5" fill={C.olive}/>)}
    <path d="M62 34 h50 M62 50 h50 M62 66 h32" stroke={C.sage} strokeWidth="4" strokeLinecap="round"/>
    <rect x="62" y="22" width="22" height="6" rx="3" fill={C.mustard}/>
    <g transform="rotate(35 152 56)"><rect x="142" y="12" width="14" height="70" rx="3" fill={C.mustard}/><path d="M142 82 h14 l-7 14 Z" fill={C.dark}/><rect x="142" y="12" width="14" height="10" rx="3" fill={C.olive}/></g>
  </svg>
}

export function ChatIllustration() {
  return <svg viewBox="0 0 200 110" role="presentation" aria-hidden="true" focusable="false">
    <path d="M26 20 h84 a12 12 0 0 1 12 12 v28 a12 12 0 0 1 -12 12 h-46 l-18 16 v-16 h-20 a12 12 0 0 1 -12 -12 v-28 a12 12 0 0 1 12 -12 Z" fill={C.cream} stroke={C.olive} strokeWidth="3"/>
    <circle cx="48" cy="46" r="5" fill={C.olive}/><circle cx="68" cy="46" r="5" fill={C.mustard}/><circle cx="88" cy="46" r="5" fill={C.sage}/>
    <path d="M122 50 h44 a12 12 0 0 1 12 12 v22 a12 12 0 0 1 -12 12 h-14 v14 l-16 -14 h-14 a12 12 0 0 1 -12 -12 v-22 a12 12 0 0 1 12 -12 Z" transform="translate(4 -14)" fill={C.mustard}/>
    <path d="M142 66 l6 6 l12 -14" transform="translate(4 -14)" fill="none" stroke={C.dark} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
}

export function PlusMark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path d="M20 4 v32 M4 20 h32" stroke="currentColor" strokeWidth="7" strokeLinecap="round"/></svg>
}
