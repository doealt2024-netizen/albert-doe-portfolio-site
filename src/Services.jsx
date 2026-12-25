import { useRef, useState } from 'react'
import { ChevronRight, X, Send } from 'lucide-react'
const f1 = `${import.meta.env.BASE_URL}f1.jpg`
const f2 = `${import.meta.env.BASE_URL}f2.jpg`
const f3 = `${import.meta.env.BASE_URL}f3.jpg`
const f4 = `${import.meta.env.BASE_URL}f4.jpg`
const f5 = `${import.meta.env.BASE_URL}f5.jpg`

// Edit the options inside each service here (same order as the service cards)
const options = [
  ['Printing', 'Photocopying', 'Scanning', 'Typing', 'Binding', 'Laminating'],
  ['Passport photos', 'ID card production'],
  ['Celebration flyer', 'Memorial flyer', 'Graduation poster', 'Invitation', 'Business design'],
  ['Computer maintenance', 'Software installation', 'Troubleshooting', 'Printer installation & repair', 'Networking & internet'],
  ['Website', 'Software project'],
  ['Database planning', 'MySQL implementation', 'Documentation']
]

export default function Services({ services, whatsapp }) {
  const box = useRef(null)
  const [open, setOpen] = useState(0)
  const [picked, setPicked] = useState([])
  const [note, setNote] = useState('')
  const show = i => { setOpen(i); setPicked([]); setNote(''); box.current.showModal() }
  const toggle = x => setPicked(picked.includes(x) ? picked.filter(y => y !== x) : [...picked, x])
  const [name, desc] = services[open]
  const text = `Hello Albert, I need: ${name}${picked.length ? ' (' + picked.join(', ') + ')' : ''}.${note ? ' ' + note : ''}`

  return <>
    <div className="services-grid">{services.map((s, i) => <button type="button" className="service-card" key={s[0]} onClick={() => show(i)}><span>0{i+1}</span><h3>{s[0]}</h3><p>{s[1]}</p><ChevronRight size={18}/></button>)}</div>
    <dialog ref={box} className="sheet" aria-label={name} onClick={e => e.target === box.current && box.current.close()}>
      <div className="sheet-body" key={open}>
        <button type="button" className="icon-button sheet-close" onClick={() => box.current.close()} aria-label="Close"><X size={18}/></button>
        <h3>{name}</h3><p>{desc}</p>
        <div className="chips">{options[open].map((x, i) => <button type="button" key={x} style={{ animationDelay: `${i*60}ms` }} aria-pressed={picked.includes(x)} onClick={() => toggle(x)}>{x}</button>)}</div>
        {open === 2 && <div className="samples">{[f1, f2, f3, f4, f5].map((src, i) => <img key={i} src={src} alt={`Design sample ${i+1}`} loading="lazy"/>)}</div>}
        <label>Details (quantity, date needed)<textarea rows="3" value={note} onChange={e => setNote(e.target.value)}/></label>
        <a className="button" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">Send request on WhatsApp <Send size={16}/></a>
      </div>
    </dialog>
  </>
}
