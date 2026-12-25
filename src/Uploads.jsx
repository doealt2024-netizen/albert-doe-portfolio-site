import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const cfg = window.PORTFOLIO_UPLOADS || {}
const db = cfg.url && cfg.key ? createClient(cfg.url.trim(), cfg.key.trim()) : null
const kinds = ['Project', 'Image', 'Code', 'File']

export default function Uploads() {
  const [items, setItems] = useState([])
  const [user, setUser] = useState(null)
  const [open, setOpen] = useState(false)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  async function load() {
    const { data, error } = await db.from('uploads').select('*').order('created_at', { ascending: false })
    if (error) setMsg('Could not load uploads. ' + error.message)
    else setItems(data)
  }
  useEffect(() => {
    if (!db) return
    load()
    const { data } = db.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null))
    return () => data.subscription.unsubscribe()
  }, [])

  async function signIn(e) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const { error } = await db.auth.signInWithPassword({ email: f.get('email'), password: f.get('password') })
    setMsg(error ? error.message : '')
  }

  async function upload(e) {
    e.preventDefault()
    const form = e.currentTarget, f = new FormData(form), file = f.get('file')
    if (file.size > 50 * 1024 * 1024) return setMsg('That file is over 50 MB. Choose a smaller one.')
    setBusy(true); setMsg('Uploading…')
    const path = `${Date.now()}-${file.name.replace(/[^\w.-]+/g, '_')}`
    let { error } = await db.storage.from('portfolio').upload(path, file)
    if (!error) {
      ({ error } = await db.from('uploads').insert({ title: f.get('title'), kind: f.get('kind'), path }))
      if (error) await db.storage.from('portfolio').remove([path])
    }
    setBusy(false)
    if (error) return setMsg('Upload failed. ' + error.message)
    form.reset(); setMsg('Uploaded.'); load()
  }

  async function remove(item) {
    if (!window.confirm(`Delete "${item.title}"?`)) return
    const { error } = await db.storage.from('portfolio').remove([item.path])
    if (!error) await db.from('uploads').delete().eq('id', item.id)
    setMsg(error ? error.message : 'Deleted.'); load()
  }

  return (
    <section id="uploads" className="section section-wrap">
      <div className="section-heading"><h2>Latest uploads</h2><p>Projects, images, code and files.</p></div>
      <button className="button" onClick={() => setOpen(!open)}>Upload</button>
      {open && !db && <p className="upload-msg">Uploads are not connected yet. The site owner needs to finish the setup.</p>}
      {open && db && !user && <form className="contact-form upload-form" onSubmit={signIn}>
        <label>Email<input name="email" type="email" required/></label>
        <label>Password<input name="password" type="password" required/></label>
        <button className="button">Sign in</button></form>}
      {open && user && <form className="contact-form upload-form" onSubmit={upload}>
        <label>Title<input name="title" required/></label>
        <label>Type<select name="kind">{kinds.map(k => <option key={k}>{k}</option>)}</select></label>
        <label>File<input name="file" type="file" required/></label>
        <button className="button" disabled={busy}>Upload</button>
        <button type="button" className="button button-ghost" onClick={() => db.auth.signOut()}>Sign out</button></form>}
      <p className="upload-msg" role="status">{msg}</p>
      <div className="gallery">{items.map(i => {
        const url = db.storage.from('portfolio').getPublicUrl(i.path).data.publicUrl
        return <figure className="shot" key={i.id}>
          {/\.(png|jpe?g|jfif|gif|webp)$/i.test(i.path) && <img src={url} alt={i.title} loading="lazy"/>}
          <figcaption><b>{i.title}</b> · {i.kind}<br/><a href={url} target="_blank" rel="noreferrer">Open</a>
          {user && <> · <button className="link-button" onClick={() => remove(i)}>Delete</button></>}</figcaption>
        </figure>})}</div>
    </section>
  )
}
