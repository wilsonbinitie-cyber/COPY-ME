import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const icons: Record<string, ReactNode> = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>, up: <path d="M6 18 18 6M7 6h11v11"/>, back: <path d="M19 12H5m6 6-6-6 6-6"/>, play: <path d="m8 5 12 7-12 7z"/>, home: <path d="m3 10 9-7 9 7v10H3zM9 20v-6h6v6"/>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/></>, spark: <path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Zm7 1v4m-2-2h4"/>,
  mic: <><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/></>, wave: <path d="M2 12h2m2-4v8m4-12v16m4-13v10m4-8v6m2-3h2"/>,
  image: <><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m3 18 6-6 4 4 3-3 5 5"/></>, live: <><circle cx="12" cy="12" r="2"/><path d="M8 8a6 6 0 0 0 0 8m8-8a6 6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/></>,
  camera: <><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-4v12l-6-4"/></>, folder: <path d="M3 5h7l2 3h9v12H3z"/>, card: <><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20m-16 5h4"/></>,
  settings: <><path d="m9 3-1 3-3 1-2 4 2 2v4l4 3 3-1 3 1 4-3v-4l2-2-2-4-3-1-1-3z"/><circle cx="12" cy="12" r="3"/></>,
  plus: <path d="M12 5v14M5 12h14"/>, menu: <path d="M4 6h16M4 12h16M4 18h16"/>, close: <path d="m6 6 12 12M18 6 6 18"/>, chevron: <path d="m6 9 6 6 6-6"/>, dots: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
  upload: <path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5"/>, check: <path d="m5 12 4 4L19 6"/>, stop: <rect x="6" y="6" width="12" height="12" rx="1"/>, pause: <path d="M9 5v14m6-14v14"/>, globe: <><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,
}
function Icon({ name, size = 19 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{icons[name] || icons.spark}</svg>
}
const container = 'mx-auto w-full max-w-[1440px] px-5 sm:px-9 xl:px-[64px]'
const rainbow = 'bg-spectrum bg-clip-text text-transparent'
const panel = 'rounded-2xl border border-line bg-panel'
const input = 'min-h-11 w-full rounded-lg border border-line bg-[#08080b] px-3 py-2.5 text-sm text-white placeholder:text-muted'
const art = (name: string) => `/copyme/${name}.webp`
const path = (route: string) => `#/${route}`
const go = (route: string) => { window.location.hash = path(route) }
type ButtonProps = { children: ReactNode; icon?: string; after?: string; to?: string; onClick?: () => void; variant?: 'primary' | 'solid' | 'secondary' | 'ghost' | 'danger'; type?: 'button' | 'submit'; disabled?: boolean; label?: string }
function Button({ children, icon, after, to, onClick, variant = 'secondary', type = 'button', disabled, label }: ButtonProps) {
  const style = `inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-center text-sm font-bold transition focus-visible:outline-white disabled:opacity-60 ${{
    primary: 'bg-spectrum text-[#100b15] hover:brightness-110', solid: 'bg-white text-black hover:bg-lilac', secondary: 'border border-[#373740] bg-[#111115] text-white hover:border-[#a28abf] hover:bg-[#19181f]', ghost: 'text-muted hover:bg-[#15151b] hover:text-white', danger: 'border border-[#75404c] bg-[#241118] text-[#ffb3c0] hover:bg-[#421923]',
  }[variant]}`
  const content = <>{icon && <Icon name={icon} size={17}/>}<span>{children}</span>{after && <Icon name={after} size={17}/>}</>
  return to !== undefined ? <a href={path(to)} className={style} aria-label={label}>{content}</a> : <button type={type} className={style} onClick={onClick} disabled={disabled} aria-label={label}>{content}</button>
}
function BrandArtwork({ splash = false }: { splash?: boolean }) {
  const [broken, setBroken] = useState(false)
  if (broken) return <span className={`font-display font-bold tracking-tight ${rainbow} ${splash ? 'text-5xl sm:text-7xl' : 'text-xl'}`}>COPY ME</span>
  return <img src={art('logo')} alt="COPY ME" width={1500} height={385} onError={() => setBroken(true)} className={`block h-auto mix-blend-screen ${splash ? 'w-[min(82vw,520px)]' : 'w-[116px] sm:w-[160px]'}`}/>
}
function Logo() {
  return <a href={path('')} aria-label="COPY ME home" className="inline-flex min-h-11 min-w-0 items-center">
    <BrandArtwork/>
  </a>
}
function Picture({ src, label, className = '', motion = false }: { src: string; label: string; className?: string; motion?: boolean }) {
  const [broken, setBroken] = useState('')
  return <div className={`relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_70%_25%,#28213e,transparent_70%),linear-gradient(130deg,#25101f,#081827)] ${className}`}>
    {src && broken !== src ? <img src={src} alt={label} onError={() => setBroken(src)} className={`absolute inset-0 size-full object-cover ${motion ? 'animate-perform' : ''}`}/> : <div className="absolute inset-0 grid place-content-center gap-2 text-center text-sm text-muted"><span className="mx-auto"><Icon name="image" size={30}/></span>{label}</div>}
  </div>
}
function Eyebrow({ children, number }: { children: ReactNode; number?: string }) {
  return <div className="flex items-center gap-2.5 text-xs font-bold tracking-[.18em] uppercase text-muted">{number ? <span className="text-lilac">{number} /</span> : <span className="h-px w-5 bg-spectrum"/>}{children}</div>
}
const features = [
  { name: 'COPY ME Live', tag: 'REAL-TIME PERFORMANCE', image: 'live', icon: 'live', route: 'live', copy: 'Go live as your character. Your expressions, movement, and voice, in sync.' },
  { name: 'COPY ME Studio', tag: 'VIDEO PRODUCTION', image: 'studio', icon: 'camera', route: 'studio', copy: 'Record, refine, and export character-driven videos in your virtual studio.' },
]
const questions = [
  ['What is COPY ME?', 'COPY ME is a creative workspace for designing digital characters, giving them distinct voices, and performing with them.'],
  ['Do I need any special equipment?', 'A webcam and microphone are enough to explore the studio. You can also try the simulated preview without granting device access.'],
  ['Can I use different voices with the same character?', 'Yes. Voices, characters, and environments are separate assets you can mix and match.'],
  ['How does the free trial work?', 'The product offers a three-day trial. In this prototype, billing and checkout are simulated and no payment is collected.'],
]
function Landing({ jump, onDemo }: { jump: string; onDemo: () => void }) {
  useEffect(() => { if (jump) document.getElementById(jump)?.scrollIntoView() }, [jump])
  return <>
    <header className="border-b border-[#1d1d22]">
      <div className={`${container} flex min-h-[72px] items-center justify-between gap-4`}>
        <Logo/>
        <nav aria-label="Public navigation" className="hidden items-center gap-8 md:flex">
          {[['platform','Platform'],['workflow','How it works'],['pricing','Pricing']].map(([id, name]) => <a key={id} href={path(`info/${id}`)} className="flex min-h-11 items-center text-sm font-semibold text-muted hover:text-white">{name}</a>)}
        </nav>
        <div className="flex items-center gap-1 sm:gap-3"><Button to="login" variant="ghost">Log in</Button><Button to="signup" variant="solid" after="up">Sign up</Button></div>
      </div>
    </header>
    <main>
      <section className={`${container} grid items-center gap-9 pt-12 pb-11 md:pt-[62px] md:pb-[54px] lg:grid-cols-[.9fr_1.1fr] xl:gap-[55px]`}>
        <div className="min-w-0">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#33303a] bg-[#101015] px-3 py-1.5 text-xs font-bold tracking-[.14em] text-[#e8d9f3]"><span className="size-1.5 rounded-full bg-[#e8a1f6] shadow-[0_0_9px_#d78de8]"/> AI CHARACTER STUDIO</div>
          <h1 className="font-display text-[clamp(2.8rem,5.28vw,5.15rem)] leading-[.96] font-bold tracking-[-.075em]">
            YOUR<br className="hidden min-[360px]:block sm:hidden"/> MOVEMENT.<br/>YOUR<br className="hidden min-[360px]:block sm:hidden"/> CHARACTER.<br/><span className={rainbow}>YOUR VOICE.</span>
          </h1>
          <p className="mt-6 max-w-[360px] text-base leading-7 text-muted sm:text-[18px]">Create an AI version of yourself, give it a voice, and bring it to life.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button to="signup" after="arrow" variant="primary">Create your character</Button>
            <Button to="info/platform" icon="play">Explore COPY ME</Button>
          </div>
          <div className="mt-6 flex items-center gap-2 text-sm text-muted"><span className="size-1.5 rounded-full bg-[#9deccb]"/> 3-day free trial <span className="text-[#777584]">·</span> No credit card required</div>
        </div>
        <div className="relative min-w-0">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-4 rounded-[34px] bg-[linear-gradient(112deg,#f32e642c,transparent_55%,#5ea2f52e)] blur-2xl"/>
          <figure className="relative overflow-hidden rounded-[20px] border border-[#423441] bg-[#0b090f] shadow-[0_8px_70px_#a04b8d1a]">
            <Picture src={art('nova')} label="Nova, a digital character lit by pink and blue arcs" className="aspect-[1.16] min-[500px]:aspect-[1.38] lg:aspect-[1.27] xl:aspect-[1.36]"/>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#0504084d,transparent_29%,transparent_58%,#050408_100%)]"/>
            <div className="absolute inset-x-4 top-4 flex justify-between gap-2 sm:inset-x-6 sm:top-6">
              <span className="rounded-md border border-white/20 bg-black/70 px-2.5 py-1.5 text-xs font-bold tracking-[.13em]">CHARACTER PREVIEW</span>
              <span className="flex items-center gap-1.5 rounded-md border border-[#fa77a868] bg-[#190814d9] px-2.5 py-1.5 text-xs font-bold tracking-[.13em] text-[#ffc7da]"><span className="size-1.5 rounded-full bg-[#ff6797]"/> LIVE</span>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-[19%] bottom-[22%] hidden sm:block">
              {['top-0 left-0 border-t border-l','top-0 right-0 border-t border-r','bottom-0 left-0 border-b border-l','bottom-0 right-0 border-b border-r'].map(c => <span key={c} className={`absolute size-3 border-white/45 ${c}`}/>)}
            </div>
            <figcaption className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
              <div><div className="text-xs font-bold tracking-[.18em] text-[#e1c9ed]">CHARACTER / 001</div><div className="mt-1 font-display text-3xl leading-none font-bold tracking-[-.05em] sm:text-[37px]">NOVA<span className="text-[#f09bce]">.</span></div></div>
              <button type="button" onClick={onDemo} className="grid size-11 place-items-center rounded-full border border-white/35 bg-black/65 text-white backdrop-blur-sm hover:bg-white hover:text-black" aria-label="Play Nova character demo"><Icon name="play" size={18}/></button>
            </figcaption>
          </figure>
          <div className="mt-3 flex justify-between gap-2 font-mono text-xs tracking-wider text-muted"><span>FIG. 01 — DIGITAL PERSONA</span><span className="hidden min-[390px]:inline">COPY ME ENGINE / V.01</span></div>
        </div>
      </section>
      <section id="platform" className="scroll-mt-5 border-t border-[#222229] bg-[#070709] py-10 sm:py-12">
        <div className={container}>
          <Eyebrow number="01">The platform</Eyebrow>
          <div className="mt-3 mb-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-2"><h2 className="font-display text-4xl font-bold tracking-[-.055em] sm:text-[49px]">Two ways to perform<span className="text-[#e6a9fc]">.</span></h2><p className="max-w-[360px] text-sm leading-6 text-muted sm:mb-1 sm:text-base">Two purpose-built workspaces. One digital identity.</p></div>
          <div className="grid gap-4 sm:grid-cols-2">{features.map(f => <a href={path(f.route)} key={f.route} className="group relative isolate flex min-h-[245px] flex-col justify-end overflow-hidden rounded-2xl border border-line p-5 transition hover:border-[#9a7ab4] sm:min-h-[287px] sm:p-6">
            <Picture src={art(f.image)} label={f.name + ' virtual workspace'} className="absolute inset-0 -z-20 transition duration-500 group-hover:scale-105"/>
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-black/15"/>
            <span className="absolute top-5 right-5 grid size-11 place-items-center rounded-full border border-white/25 bg-black/60"><Icon name="up"/></span>
            <span className={`mb-2 text-xs font-bold tracking-[.16em] ${f.route === 'live' ? 'text-[#9df1ef]' : 'text-[#e8adff]'}`}>{f.tag}</span>
            <h3 className="font-display text-3xl font-bold tracking-tight">{f.name}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-[#e6e1eb]">{f.copy}</p>
          </a>)}</div>
        </div>
      </section>
      <section id="workflow" className={`${container} scroll-mt-6 py-14 sm:py-20`}><Eyebrow number="02">How it works</Eyebrow><h2 className="my-4 font-display text-4xl font-bold tracking-tight">From idea to on-screen.</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-3">{[['user','Build a character','Upload a portrait or start with a prompt.'],['wave','Give it a voice','Shape the accent, tone, and delivery.'],['camera','Take the stage','Go live or record a video in Studio.']].map(([icon,title,copy], i) => <div className={`${panel} p-5 sm:p-6`} key={title}><div className="flex justify-between text-lilac"><Icon name={icon} size={24}/><span className="text-xs tracking-widest">0{i+1}</span></div><h3 className="mt-6 font-display text-xl font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{copy}</p></div>)}</div>
      </section>
      <section id="pricing" className="scroll-mt-6 border-y border-line bg-[#08080c] py-14 sm:py-20"><div className={`${container} grid gap-8 md:grid-cols-2 md:items-center`}><div><Eyebrow number="03">Pricing</Eyebrow><h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">Make it yours.</h2><p className="mt-3 text-muted">Try the full workspace free for three days.</p></div><div className={`${panel} relative overflow-hidden p-6 sm:p-8`}><div className="absolute inset-x-0 top-0 h-px bg-spectrum"/><p className="text-sm font-bold tracking-widest text-lilac">COPY ME CREATOR</p><p className="my-4 text-sm text-muted"><strong className="mr-2 font-display text-5xl text-white">$10</strong> USD / month</p><p className="mb-5 text-sm text-muted">Local pricing is available in Nigeria.</p><Button to="signup" variant="primary" after="arrow">Start free trial</Button></div></div></section>
      <section id="faq" className={`${container} scroll-mt-6 py-14 sm:py-20`}><Eyebrow number="04">FAQ</Eyebrow><h2 className="my-4 font-display text-4xl font-bold tracking-tight">Good to know.</h2><div className="max-w-3xl divide-y divide-line">{questions.map(([q,a]) => <details key={q} className="group"><summary className="flex min-h-14 list-none items-center justify-between gap-3 font-bold">{q}<Icon name="plus"/></summary><p className="pb-4 text-sm leading-6 text-muted">{a}</p></details>)}</div></section>
    </main>
    <footer className="border-t border-line"><div className={`${container} flex flex-wrap items-center justify-between gap-4 py-6`}><Logo/><span className="text-sm text-muted">© {new Date().getFullYear()} COPY ME</span><nav aria-label="Footer links" className="flex flex-wrap gap-4"><Button to="info/faq" variant="ghost">FAQ</Button><Button to="admin" variant="ghost">Admin demo</Button></nav></div></footer>
  </>
}

type Character = { id: string; name: string; src: string; voice: string; env: string; style: string }
type Voice = { id: string; name: string; desc: string; accent: string; presentation: string; values: number[]; emotion: string }
type Environment = { id: string; name: string; src: string; category: string }
type Project = { id: string; name: string; src: string; character: string; date: number; duration: number; video?: string }
const voicesSeed: Voice[] = [
  { id: 'amara', name: 'Amara', desc: 'Warm, confident delivery with playful energy.', accent: 'Nigerian English', presentation: 'Feminine', values: [49,54,72,61], emotion: 'Confident' },
  { id: 'atlas', name: 'Atlas', desc: 'A deep, measured voice with a cinematic edge.', accent: 'American English', presentation: 'Masculine', values: [38,43,55,41], emotion: 'Calm' },
  { id: 'lumi', name: 'Lumi', desc: 'Bright and effortless with a light, expressive cadence.', accent: 'British English', presentation: 'Androgynous', values: [63,60,56,73], emotion: 'Playful' },
]
const envSeed: Environment[] = [
  { id: 'apartment', name: 'Skyline Suite', src: art('apartment'), category: 'Luxury Apartment' },
  { id: 'podcast', name: 'After Hours', src: art('podcast'), category: 'Podcast Studio' },
  { id: 'holostage', name: 'Holo Stage', src: art('live'), category: 'Futuristic' },
  { id: 'backlot', name: 'Violet Backlot', src: art('studio'), category: 'Cinematic' },
]
const charsSeed: Character[] = [
  { id: 'nova', name: 'Nova', src: art('nova'), voice: 'amara', env: 'holostage', style: 'Realistic' },
  { id: 'kai', name: 'Kai', src: art('kai'), voice: 'atlas', env: 'podcast', style: 'Realistic' },
  { id: 'mira', name: 'Mira', src: art('mira'), voice: 'lumi', env: 'apartment', style: 'Realistic' },
]
const projectsSeed: Project[] = [
  { id: 'midnight', name: 'Midnight transmission', src: art('nova'), character: 'Nova', date: Date.now() - 86400000, duration: 34 },
  { id: 'neon', name: 'Neon soundcheck', src: art('kai'), character: 'Kai', date: Date.now() - 3*86400000, duration: 19 },
]
const makeId = () => crypto.randomUUID()
const stamp = (date: number) => new Intl.DateTimeFormat(undefined,{ month: 'short', day: 'numeric', year: 'numeric' }).format(date)
const timer = (time: number) => `${String(Math.floor(time/60)).padStart(2,'0')}:${String(time%60).padStart(2,'0')}`
const categories = ['Luxury Apartment', 'Modern Office', 'Bedroom', 'Podcast Studio', 'Fashion Studio', 'Outdoor', 'Futuristic', 'Cinematic']
const nav = [
  ['WORKSPACE', [['home','Home','home'],['characters','My Characters','user'],['create-character','Create Character','spark'],['voices','Voice Studio','wave'],['my-voices','My Voices','mic'],['environments','Environments','image']]],
  ['PRODUCTION', [['live','COPY ME Live','live'],['studio','COPY ME Studio','camera'],['projects','My Projects','folder']]],
  ['ACCOUNT', [['billing','Billing','card'],['settings/profile','Settings','settings']]],
] as const
function Field({ label, children }: { label: string; children: ReactNode }) { return <label className="grid min-w-0 gap-1.5 text-sm font-semibold">{label}{children}</label> }
function Select({ value, onChange, options, label }: { value: string; onChange: (v: string) => void; options: readonly (string | { id: string; name: string })[]; label: string }) {
  return <Field label={label}><select className={input} value={value} onChange={e => onChange(e.target.value)}>{options.map(o => typeof o === 'string' ? <option key={o}>{o}</option> : <option key={o.id} value={o.id}>{o.name}</option>)}</select></Field>
}
function PageHeader({ tag, title, copy, action }: { tag: string; title: string; copy?: string; action?: ReactNode }) {
  return <header className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-9"><div><Eyebrow>{tag}</Eyebrow><h1 className="mt-3 font-display text-[clamp(2.15rem,5vw,3.7rem)] leading-[1] font-bold tracking-[-.065em]">{title}<span className="text-[#e7a5ff]">.</span></h1>{copy && <p className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-base">{copy}</p>}</div>{action}</header>
}
function Empty({ text, action }: { text: string; action?: ReactNode }) { return <div className={`${panel} grid justify-items-center gap-3 border-dashed px-4 py-12 text-center text-sm text-muted`}><Icon name="folder" size={28}/>{text}{action}</div> }
function Wave({ active = false }: { active?: boolean }) {
  return <div aria-hidden="true" className="flex h-9 items-center gap-[3px]">{[6,12,19,10,23,30,17,24,34,18,29,11,21,16,8,12].map((h,i) => <span key={i} className={`w-[3px] rounded-full ${active ? 'animate-pulse' : ''}`} style={{ height: h, backgroundColor: `hsl(${330 - i*8} 80% 72%)`, animationDelay: `${i*55}ms` }}/>)}</div>
}
function Dialog({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const el = ref.current; el?.showModal(); return () => el?.close() }, [])
  return <dialog ref={ref} aria-label={title} onCancel={e => {e.preventDefault();onClose()}} onClick={e => {if (e.target === e.currentTarget) onClose()}} className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-[630px] rounded-2xl border border-line bg-[#101015] p-0 text-white shadow-2xl backdrop:bg-black/75">
    <div className="p-5 sm:p-7"><div className="mb-5 flex items-center justify-between gap-3"><h2 className="font-display text-2xl font-bold">{title}</h2><Button onClick={onClose} variant="ghost" icon="close" label="Close dialog">{null}</Button></div>{children}</div>
  </dialog>
}
type Profile = { name: string; email: string; src: string; notifications: boolean; privacy: boolean }
function Auth({ route, complete, notify }: { route: string; complete: (name: string, email: string) => void; notify: (s: string) => void }) {
  const isSignup = route === 'signup', forgot = route === 'forgot-password', reset = route === 'reset-password'
  const [sent, setSent] = useState(false)
  const names = isSignup ? 'Create your account' : forgot ? 'Forgot your password?' : reset ? 'Reset your password' : 'Welcome back'
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (forgot) { setSent(true); return }
    if (reset) { notify('Demo password reset complete.'); go('login'); return }
    const email = String(data.get('email'))
    complete(String(data.get('name') || email.split('@')[0]), email)
  }
  return <div className="relative min-h-dvh bg-[radial-gradient(ellipse_at_20%_80%,#241023,transparent_55%),radial-gradient(ellipse_at_80%_10%,#111e33,transparent_45%)]">
    <header className={`${container} flex min-h-[72px] items-center justify-between gap-3`}><Logo/><Button to="" icon="back" variant="ghost">Back to site</Button></header>
    <main className={`${container} grid items-center gap-7 pb-10 pt-5 md:grid-cols-[1fr_.9fr] md:pt-12`}>
      <div className={`${panel} mx-auto w-full max-w-[475px] p-5 sm:p-8`}>
        <Eyebrow>Copy Me ID</Eyebrow><h1 className="mt-4 font-display text-4xl leading-none font-bold tracking-[-.05em]">{names}</h1>
        <p className="mt-3 mb-6 text-sm leading-6 text-muted">{isSignup ? 'Start your three-day trial. No card required.' : forgot ? 'Enter your email to start the reset flow.' : reset ? 'Choose a new password for the demo flow.' : 'Log in to step back into your studio.'}</p>
        {sent ? <div className="grid gap-4"><p role="status" className="text-sm text-muted">The email step is simulated. Continue to the reset screen below.</p><Button to="reset-password" variant="primary">Open demo reset link</Button></div> :
        <form onSubmit={submit} className="grid gap-4">
          {isSignup && <Field label="Full name"><input className={input} name="name" autoComplete="name" required placeholder="Alex Morgan"/></Field>}
          {!reset && <Field label="Email address"><input className={input} name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></Field>}
          {!forgot && <Field label={reset ? 'New password' : 'Password'}><input className={input} name="password" type="password" minLength={8} autoComplete={isSignup || reset ? 'new-password' : 'current-password'} required placeholder="At least 8 characters"/></Field>}
          {route === 'login' && <a className="flex min-h-11 items-center justify-self-end text-sm text-lilac hover:underline" href={path('forgot-password')}>Forgot password?</a>}
          <Button type="submit" variant="primary" after="arrow">{isSignup ? 'Create account' : forgot ? 'Continue' : reset ? 'Reset password' : 'Log in'}</Button>
        </form>}
        <div className="mt-4 text-sm text-muted">{isSignup ? 'Already have an account? ' : route === 'login' ? 'New to COPY ME? ' : ''}<a className="inline-flex min-h-11 items-center font-bold text-lilac hover:underline" href={path(isSignup || forgot || reset ? 'login' : 'signup')}>{isSignup || forgot || reset ? 'Log in' : 'Create an account'}</a></div>
        <p className="border-t border-line pt-4 text-sm leading-6 text-muted">Prototype only. Use demo details, not a real password.</p>
      </div>
      <div className="relative hidden overflow-hidden rounded-2xl border border-line md:block"><Picture src={art('nova')} label="Nova digital persona" className="aspect-[.93]"/><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black to-transparent p-8 pt-16"><Eyebrow number="01">Digital persona</Eyebrow><p className="mt-2 font-display text-5xl font-bold tracking-tighter">NOVA<span className="text-[#ff9ccf]">.</span></p></div></div>
    </main>
  </div>
}

type ModalSpec = { title: string; content: (close: () => void) => ReactNode }
type OpenModal = (modal: ModalSpec) => void
type Notify = (text: string) => void
function FileDrop({ label, onFile }: { label: string; onFile: (url: string) => void }) {
  const [error, setError] = useState('')
  const [over, setOver] = useState(false)
  function useFile(file?: File) {
    if (!file) return
    if (!file.type.startsWith('image/') || file.size > 12*1024*1024) { setError('Choose an image smaller than 12 MB.'); return }
    setError(''); onFile(URL.createObjectURL(file))
  }
  return <div><label onDragOver={e => {e.preventDefault();setOver(true)}} onDragLeave={() => setOver(false)} onDrop={e => {e.preventDefault();setOver(false);useFile(e.dataTransfer.files[0])}} className={`relative flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-3 text-center text-sm text-muted focus-within:outline-2 focus-within:outline-lilac ${over ? 'border-lilac bg-[#23152e]' : 'border-[#45434e] bg-black/30'}`}><Icon name="upload"/><strong className="text-white">{label}</strong><span>Drag and drop, or browse files</span><input aria-label={label} type="file" accept="image/*" className="absolute inset-0 cursor-pointer opacity-0" onChange={e => useFile(e.target.files?.[0])}/></label>{error && <p role="alert" className="mt-2 text-sm text-[#ffb3c0]">{error}</p>}</div>
}
function AssetEditor({ environment = false, existing, onSave }: { environment?: boolean; existing?: Character | Environment; onSave: (data: { name: string; src: string; style: string }) => void }) {
  const [mode, setMode] = useState(existing ? 'upload' : '')
  const [src, setSrc] = useState(existing?.src || '')
  const [name, setName] = useState(existing?.name || '')
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState(existing ? ('style' in existing ? existing.style : existing.category) : environment ? categories[0] : 'Realistic')
  const [appearance, setAppearance] = useState('Natural')
  const [clothing, setClothing] = useState('Editorial')
  const [pending, setPending] = useState(false)
  const [version, setVersion] = useState(0)
  const [error, setError] = useState('')
  const task = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(task.current), [])
  const word = environment ? 'environment' : 'character'
  function generate() {
    if (!prompt.trim()) {setError('Add a prompt to generate a demo preview.');return}
    setError(''); setPending(true)
    const choices = environment ? ['apartment','podcast','live','studio'] : ['nova','kai','mira']
    const fingerprint = [...`${prompt}|${appearance}|${clothing}`].reduce((sum, letter) => sum + letter.charCodeAt(0), 0)
    task.current = window.setTimeout(() => {
      setSrc(art(choices[(version + fingerprint + (environment ? categories : ['Realistic','3D','Anime','Cartoon','Illustration']).indexOf(style)) % choices.length]))
      setVersion(v => v+1); setPending(false)
    }, 550)
  }
  return <>
    <PageHeader tag={environment ? 'Environment studio' : 'Character workshop'} title={`${existing ? 'Edit' : 'Create'} ${word}`} copy={environment ? 'Set the scene for your next performance.' : 'Start with a portrait or imagine someone new.'} action={<Button to={environment ? 'environments' : 'characters'} icon="back">Library</Button>}/>
    <div className="mb-5 grid gap-3 sm:grid-cols-2">
      {[['upload','upload',environment ? 'Upload background' : 'Upload image','Start with an image you already have.'],['ai','spark','Create with AI','Describe your idea and explore a preview.']].map(([id,icon,title,desc]) => <button type="button" key={id} aria-pressed={mode === id} onClick={() => {setMode(id);setError('')}} className={`${panel} flex min-h-24 items-center gap-4 p-4 text-left hover:border-lilac ${mode === id ? 'border-lilac' : ''}`}><span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#211629] text-lilac"><Icon name={icon}/></span><span><strong className="block font-display text-xl">{title}</strong><span className="mt-1 block text-sm text-muted">{desc}</span></span></button>)}
    </div>
    {mode && <div className="grid gap-5 lg:grid-cols-[1fr_.85fr]">
      <div className={`${panel} relative overflow-hidden`}><Picture src={src} label={src ? `${word} preview` : `No ${word} preview yet`} className="aspect-[1.12]"/>{pending && <div role="status" className="absolute inset-0 grid place-items-center bg-black/70 text-sm font-bold">Preparing preview…</div>}</div>
      <form className={`${panel} grid content-start gap-4 p-5`} onSubmit={e => {e.preventDefault();if (!src) {setError('Add or generate an image before saving.');return}onSave({ name: name.trim(),src,style })}}>
        <Field label={environment ? 'Environment name' : 'Character name'}><input className={input} value={name} onChange={e => setName(e.target.value)} required pattern=".*\S.*" placeholder={environment ? 'e.g. Skyline Suite' : 'e.g. Nova'}/></Field>
        {mode === 'upload' ? <FileDrop label={src ? 'Replace image' : `Upload ${environment ? 'background' : 'portrait'}`} onFile={url => {setSrc(url);setError('')}}/> :
          <><Field label="Prompt"><textarea className={input} rows={3} value={prompt} onChange={e => setPrompt(e.target.value)} placeholder={environment ? 'A modern loft at midnight, with city lights…' : 'A futuristic fashion editorial portrait, with cyan rim light…'}/></Field>
          {!environment && <div className="grid gap-3 sm:grid-cols-2"><Select label="Appearance" value={appearance} onChange={setAppearance} options={['Natural','Neo-futuristic','Soft lighting','Bold makeup']}/><Select label="Clothing" value={clothing} onChange={setClothing} options={['Editorial','Streetwear','Formal','Techwear']}/></div>}
          <p className="text-sm text-muted">Demo generation selects from curated artwork.</p><Button onClick={generate} icon="spark" disabled={pending}>{src ? 'Regenerate preview' : 'Generate preview'}</Button></>}
        {(environment || mode === 'ai') && <Select label={environment ? 'Category' : 'Style'} value={style} onChange={setStyle} options={environment ? categories : ['Realistic','3D','Anime','Cartoon','Illustration']}/>}
        {error && <p role="alert" className="text-sm text-[#ffb3c0]">{error}</p>}
        <Button variant="primary" disabled={pending} type="submit" after="check">Save {word}</Button>
      </form>
    </div>}
  </>
}
function speak(voice: Voice, notify: Notify) {
  if (!('speechSynthesis' in window)) {notify('Speech preview is unavailable in this browser.');return}
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(`Hello, I'm ${voice.name || 'your new voice'}. Welcome to the Copy Me studio. Let's make something together.`)
  utterance.lang = voice.accent.startsWith('Nigerian') ? 'en-NG' : voice.accent.startsWith('British') ? 'en-GB' : 'en-US'
  utterance.pitch = .55 + voice.values[0]/100
  utterance.rate = .55 + voice.values[1]/100
  utterance.onerror = e => {if (e.error !== 'interrupted' && e.error !== 'canceled') notify('No compatible speech preview is available on this device.')}
  window.speechSynthesis.speak(utterance)
}
function VoiceEditor({ existing, save, notify }: { existing?: Voice; save: (v: Voice) => void; notify: Notify }) {
  const [draft, setDraft] = useState<Voice>(existing || { id: makeId(), name: '', desc: '', accent: 'Nigerian English', presentation: 'Feminine', values: [50,50,50,50], emotion: 'Confident' })
  const [sample, setSample] = useState<Voice | null>(existing || null)
  const [loading, setLoading] = useState(false)
  const ref = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(ref.current), [])
  function edit(patch: Partial<Voice>) { setDraft(v => ({...v,...patch}));setSample(null) }
  function generate(e: FormEvent<HTMLFormElement>) { e.preventDefault();setLoading(true);ref.current = window.setTimeout(() => {setSample(draft);setLoading(false);notify('Browser speech preview ready.')}, 450) }
  return <><PageHeader tag="Voice Studio" title={existing ? 'Edit voice' : 'Create a voice'} copy="Give your character a delivery that feels like their own." action={<Button to="voices" icon="back">Voice library</Button>}/><div className="grid items-start gap-5 lg:grid-cols-[1fr_.65fr]">
    <form onSubmit={generate} className={`${panel} grid gap-4 p-5 sm:p-6`}>
      <Field label="Voice name"><input className={input} value={draft.name} onChange={e => edit({name:e.target.value})} placeholder="e.g. Amara" required pattern=".*\S.*"/></Field>
      <Field label="Voice description"><textarea className={input} rows={3} value={draft.desc} onChange={e => edit({desc:e.target.value})} placeholder="A smooth, confident Nigerian English feminine voice with warm pronunciation, playful energy and subtle Warri influence." required/></Field>
      <div className="grid gap-3 sm:grid-cols-2"><Select label="Accent" value={draft.accent} onChange={v => edit({accent:v})} options={['Nigerian English','American English','British English']}/><Select label="Voice presentation" value={draft.presentation} onChange={v => edit({presentation:v})} options={['Feminine','Masculine','Androgynous']}/></div>
      <div className="grid gap-3 sm:grid-cols-2">{['Pitch','Speed','Warmth','Energy'].map((label,i) => <Field key={label} label={`${label} · ${draft.values[i]}`}><input className="h-11 w-full accent-[#dfabff]" type="range" min={0} max={100} value={draft.values[i]} onChange={e => edit({values:draft.values.map((v,j) => i === j ? Number(e.target.value) : v)})}/></Field>)}</div>
      <Select label="Emotion" value={draft.emotion} onChange={v => edit({emotion:v})} options={['Confident','Calm','Playful','Excited','Serious']}/>
      <Button type="submit" icon="spark" variant="primary" disabled={loading}>{loading ? 'Preparing voice…' : 'Generate voice'}</Button>
    </form>
    <div className={`${panel} grid gap-4 p-5 sm:p-6`}><Eyebrow>Sound check</Eyebrow><Wave active={loading}/><h2 className="font-display text-2xl font-bold">{sample?.name || 'Voice preview'}</h2><p className="text-sm leading-6 text-muted">Uses your device’s speech synthesis. Accent availability varies; warmth, energy, and emotion are saved as demo settings.</p><Button icon="play" disabled={!sample} onClick={() => sample && speak(sample, notify)}>Play preview</Button><Button variant="primary" disabled={!sample} onClick={() => sample && save({...sample,name:sample.name.trim()})}>Save voice</Button></div>
  </div></>
}
function VoiceLibrary({ mine, voices, onAssign, onDelete, notify }: { mine: boolean; voices: Voice[]; onAssign: (id: string) => void; onDelete: (v: Voice) => void; notify: Notify }) {
  return <><PageHeader tag="Audio workspace" title={mine ? 'My Voices' : 'Voice Studio'} copy={mine ? 'Your saved voices, ready to use with any character.' : 'Create expressive voices and pair them with any character.'} action={<Button variant="primary" icon="plus" to="voice/new">Create new voice</Button>}/>
    {!voices.length ? <Empty text="No saved voices yet." action={<Button to="voice/new">Create a voice</Button>}/> : <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{voices.map(v => <article key={v.id} className={`${panel} flex flex-col gap-4 p-5`}><div className="flex items-center justify-between gap-2"><Wave/><Button icon="play" onClick={() => speak(v, notify)} label={`Play ${v.name}`}>{null}</Button></div><div><h2 className="font-display text-2xl font-bold break-words">{v.name}</h2><p className="mt-1 text-sm leading-6 text-muted">{v.desc}</p></div><div className="flex flex-wrap gap-2 text-xs font-bold text-lilac">{[v.accent,v.presentation].map(label => <span key={label} className="rounded-full border border-[#473a53] bg-[#1b1323] px-2.5 py-1.5">{label}</span>)}</div><div className="mt-auto flex flex-wrap gap-2 border-t border-line pt-4"><Button to={`voice/${v.id}`}>Edit</Button><Button onClick={() => onAssign(v.id)}>Assign</Button><Button variant="ghost" onClick={() => onDelete(v)}>Delete</Button></div></article>)}</div>}
  </>
}
function EnvironmentLibrary({ list, onAssign }: { list: Environment[]; onAssign: (id: string) => void }) {
  const [filter, setFilter] = useState('All')
  const visible = list.filter(x => filter === 'All' || x.category === filter)
  return <><PageHeader tag="Environment studio" title="Environments" copy="Choose the world your character performs in." action={<Button to="environment/new" variant="primary" icon="plus">Create environment</Button>}/>
    <div className="mb-5 flex flex-wrap gap-2" aria-label="Environment category">{['All',...categories].map(category => <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${filter === category ? 'border-lilac bg-[#23172f] text-lilac' : 'border-line text-muted hover:text-white'}`}>{category}</button>)}</div>
    {!visible.length ? <Empty text={`No ${filter.toLowerCase()} environments yet.`} action={<Button to="environment/new">Create environment</Button>}/> : <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{visible.map(e => <article key={e.id} className={`${panel} overflow-hidden`}><Picture src={e.src} label={e.name} className="aspect-video"/><div className="p-4"><p className="text-xs font-bold tracking-widest text-lilac uppercase">{e.category}</p><h2 className="my-2 font-display text-2xl font-bold break-words">{e.name}</h2><div className="flex flex-wrap gap-2"><Button to={`environment/${e.id}`}>Preview / edit</Button><Button onClick={() => onAssign(e.id)}>Assign</Button></div></div></article>)}</div>}
  </>
}
function CharacterLibrary({ list, voices, envs, remove }: { list: Character[]; voices: Voice[]; envs: Environment[]; remove: (x: Character) => void }) {
  const [query,setQuery] = useState('')
  const filtered = list.filter(x => x.name.toLowerCase().includes(query.trim().toLowerCase()))
  return <><PageHeader tag="Asset library" title="My Characters" copy="Your digital cast, ready for the camera." action={<Button variant="primary" icon="plus" to="create-character">Create new character</Button>}/>
    <div className="mb-5 max-w-xs"><Field label="Find a character"><input type="search" className={input} placeholder="Search your library" value={query} onChange={e => setQuery(e.target.value)}/></Field></div>
    {!filtered.length ? <Empty text={query ? 'No characters match your search.' : 'Your character library is empty.'} action={<Button to="create-character">Create a character</Button>}/> : <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filtered.map(c => <article className={`${panel} group overflow-hidden`} key={c.id}>
      <a href={path(`character/${c.id}`)} className="relative block" aria-label={`View ${c.name}`}><Picture src={c.src} label={c.name} className="aspect-[1.28] transition group-hover:brightness-110"/><span className="absolute top-3 left-3 rounded-full border border-white/20 bg-black/75 px-2.5 py-1.5 text-xs font-bold uppercase tracking-widest">{c.style}</span></a>
      <div className="p-4"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><a className="flex min-h-11 items-center font-display text-2xl font-bold break-all hover:text-lilac" href={path(`character/${c.id}`)}>{c.name}</a><p className="text-sm text-muted">{voices.find(v => v.id === c.voice)?.name || 'No voice'} · {envs.find(e => e.id === c.env)?.name || 'No environment'}</p></div>
      <details className="relative"><summary aria-label={`More options for ${c.name}`} className="grid size-11 list-none place-items-center rounded-lg border border-line hover:bg-black"><Icon name="dots"/></summary><div className="absolute right-0 z-10 mt-1 rounded-lg border border-line bg-panel p-1"><Button variant="danger" onClick={() => remove(c)}>Delete character</Button></div></details></div>
      <div className="mt-4 flex flex-wrap gap-2"><Button to={`create-character/${c.id}`}>Edit</Button><Button to={`live/${c.id}`}>Use Live</Button><Button to={`studio/${c.id}`}>Create video</Button></div></div>
    </article>)}</div>}
  </>
}
function Home({ profile, trial, chars, projects }: { profile: Profile; trial: string; chars: Character[]; projects: Project[] }) {
  const c = chars[0]
  const actions = [['spark','Create character','Design a digital persona.','create-character'],['wave','Create voice','Find your sound.','voice/new'],['live','Start live','Step onto the virtual stage.','live'],['camera','Create video','Make a new recording.','studio']]
  return <><PageHeader tag="Creator workspace / 01" title={`Welcome, ${profile.name.split(' ')[0] || 'Creator'}`} copy="What will you bring to life today?" action={<Button to="billing" icon="card">{trial}</Button>}/>
    <div className={`${panel} relative isolate mb-6 flex min-h-64 items-end overflow-hidden sm:min-h-[300px]`}>
      <Picture src={c?.src || art('nova')} label={c?.name || 'Nova'} className="absolute inset-y-0 right-0 -z-20 w-full sm:w-[72%]"/>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/65 to-black/10"/>
      <div className="p-5 sm:p-8"><Eyebrow number="01">Character spotlight</Eyebrow><h2 className="my-3 max-w-sm font-display text-5xl font-bold tracking-tighter break-words sm:text-6xl">{c?.name || 'Your first character'}</h2><Button to={c ? `character/${c.id}` : 'create-character'} variant="solid" after="arrow">{c ? 'View character' : 'Create character'}</Button></div>
    </div>
    <div className="mb-9 grid grid-cols-1 gap-3 min-[470px]:grid-cols-2 xl:grid-cols-4">{actions.map(([icon,title,copy,to]) => <a href={path(to)} key={to} className={`${panel} block p-4 hover:border-lilac`}><div className="flex items-center justify-between text-lilac"><Icon name={icon}/><Icon name="up" size={16}/></div><h2 className="mt-4 font-display text-lg font-bold">{title}</h2><p className="mt-1 text-sm text-muted">{copy}</p></a>)}</div>
    <div className="grid gap-5 md:grid-cols-2">{['Recent projects','Recent recordings'].map((title,i) => <section key={title} className={`${panel} p-4 sm:p-5`}><div className="flex flex-wrap items-center justify-between gap-1"><h2 className="font-display text-xl font-bold">{title}</h2><Button to={i ? 'studio' : 'projects'} variant="ghost" after="arrow">{i ? 'Open Studio' : 'View all'}</Button></div>{(i ? projects.filter(p => p.duration > 0) : projects).slice(0,3).map(p => <a href={path(`project/${p.id}`)} key={p.id} className="mt-2 flex min-h-14 items-center gap-3 rounded-lg p-2 hover:bg-black"><Picture src={p.src} label="" className="h-10 w-14 shrink-0 rounded"/><span className="min-w-0 flex-1 break-words text-sm font-semibold">{p.name}</span><span className="text-sm text-muted">{timer(p.duration)}</span></a>)}{!projects.length && <p className="py-4 text-sm text-muted">Nothing here yet.</p>}</section>)}</div>
  </>
}

function download(project: Project) {
  if (!project.video) return
  const a = document.createElement('a'); a.href = project.video; a.download = `${project.name.replace(/[^a-z0-9 -]/gi,'') || 'copy-me-take'}.${project.video.endsWith('#mp4') ? 'mp4' : 'webm'}`; a.click()
}
function Production({ live, initial, chars, voices, environments, onSave, notify }: { live: boolean; initial?: string; chars: Character[]; voices: Voice[]; environments: Environment[]; onSave: (p: Project) => void; notify: Notify }) {
  const seed = chars.find(c => c.id === initial) || chars[0]
  const [charId, setChar] = useState(seed?.id || '')
  const [voice, setVoice] = useState(seed?.voice || '')
  const [env, setEnv] = useState(seed?.env || '')
  const [ratio, setRatio] = useState('Landscape')
  const [mode, setMode] = useState<'ready'|'active'|'paused'|'review'>('ready')
  const [seconds, setSeconds] = useState(0)
  const [camera, setCamera] = useState<MediaStream>()
  const [mic, setMic] = useState<MediaStream>()
  const [level, setLevel] = useState(0)
  const [deviceError, setDeviceError] = useState('')
  const [video, setVideo] = useState('')
  const [finalizing, setFinalizing] = useState(false)
  const localVideo = useRef<HTMLVideoElement>(null)
  const recorder = useRef<MediaRecorder | null>(null)
  const running = useRef(true)
  const captureSources = useRef<{ camera?: MediaStream; mic?: MediaStream; stop: () => void }>({stop: () => {}})
  const c = chars.find(x => x.id === charId)
  const v = voices.find(x => x.id === voice)
  const background = environments.find(x => x.id === env)
  const locked = mode !== 'ready'
  useEffect(() => { running.current = true; const sources = captureSources.current; return () => { running.current = false; sources.camera?.getTracks().forEach(t => t.stop());sources.mic?.getTracks().forEach(t => t.stop());if (recorder.current && recorder.current.state !== 'inactive') recorder.current.stop();sources.stop() } }, [])
  useEffect(() => {if (localVideo.current && camera) localVideo.current.srcObject = camera}, [camera])
  useEffect(() => {if (mode !== 'active') return; const tick = window.setInterval(() => setSeconds(s => s+1),1000);return () => window.clearInterval(tick)}, [mode])
  useEffect(() => {
    if (!mic) {setLevel(0);return}
    if (!window.AudioContext) return
    const context = new AudioContext()
    const analyser = context.createAnalyser()
    context.createMediaStreamSource(mic).connect(analyser)
    const data = new Uint8Array(analyser.fftSize)
    const tick = window.setInterval(() => {
      analyser.getByteTimeDomainData(data)
      setLevel(Math.min(1, Math.sqrt(data.reduce((total,x) => total + ((x-128)/128)**2,0)/data.length)*6))
    },80)
    return () => {window.clearInterval(tick);void context.close()}
  }, [mic])
  async function device(kind: 'camera'|'mic') {
    const old = captureSources.current[kind]
    const setter = kind === 'camera' ? setCamera : setMic
    setDeviceError('')
    if (old) {old.getTracks().forEach(t => t.stop());captureSources.current[kind] = undefined;setter(undefined);return}
    try {
      const stream = await navigator.mediaDevices.getUserMedia(kind === 'camera' ? {video:true} : {audio:true})
      if (!running.current) {stream.getTracks().forEach(t => t.stop());return}
      captureSources.current[kind]?.getTracks().forEach(t => t.stop());captureSources.current[kind] = stream;setter(stream)
    } catch { if (running.current) setDeviceError(`Could not access your ${kind === 'mic' ? 'microphone' : 'camera'}. Check permissions or continue in demo mode.`) }
  }
  function choose(id: string) {const character = chars.find(x => x.id === id);setChar(id);setVoice(character?.voice || '');setEnv(character?.env || '')}
  function record() {
    if (!c) return
    try {
      if (typeof MediaRecorder === 'undefined' || !HTMLCanvasElement.prototype.captureStream) throw new Error('Unsupported')
      const canvas = document.createElement('canvas')
      ;[canvas.width,canvas.height] = ratio === 'Portrait' ? [450,800] : ratio === 'Square' ? [600,600] : [800,450]
      const ctx = canvas.getContext('2d')
      if (!ctx) throw new Error('Canvas unavailable')
      const img = new Image()
      img.src = c.src
      const bg = new Image()
      if (background) bg.src = background.src
      const stream = canvas.captureStream(24)
      const mime = ['video/webm;codecs=vp8','video/webm','video/mp4'].find(t => MediaRecorder.isTypeSupported(t))
      const rec = mime ? new MediaRecorder(stream,{mimeType:mime}) : new MediaRecorder(stream)
      recorder.current = rec
      const frames: Blob[] = []
      function cover(image: HTMLImageElement, x: number, y: number, w: number, h: number, zoom = 1) {
        if (!image.complete || !image.naturalWidth || !ctx) return
        const s = Math.max(w/image.naturalWidth,h/image.naturalHeight)*zoom
        const iw = image.naturalWidth*s, ih = image.naturalHeight*s
        ctx.save(); ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.drawImage(image,x+(w-iw)/2,y+(h-ih)/2,iw,ih);ctx.restore()
      }
      function render(now: number) {
        if (!ctx) return
        const w = canvas.width, h = canvas.height
        ctx.fillStyle = '#100b1b';ctx.fillRect(0,0,w,h)
        if (background) cover(bg,0,0,w,h)
        const inset = background ? Math.round(w*.06) : 0
        cover(img,inset,inset,w-inset*2,h-inset*2,1 + .025*(1+Math.sin(now/1700)))
        const fade = ctx.createLinearGradient(0,h*.60,0,h);fade.addColorStop(0,'#00000000');fade.addColorStop(1,'#000000df')
        ctx.fillStyle = fade;ctx.fillRect(0,h*.60,w,h*.40)
        ctx.fillStyle = '#ffffff';ctx.font = 'bold 24px sans-serif';ctx.fillText(c?.name || '',25,h-28,w-50)
        ctx.fillStyle = '#ffd0fd';ctx.font = '13px sans-serif';ctx.fillText('COPY ME / STUDIO DEMO',25,32)
      }
      rec.ondataavailable = e => {if (e.data.size) frames.push(e.data)}
      rec.onstop = () => {
        captureSources.current.stop()
        if (!running.current) return
        const mimeType = rec.mimeType || mime || 'video/webm'
        const blob = new Blob(frames,{type:mimeType})
        if (blob.size) setVideo(URL.createObjectURL(blob) + (mimeType.includes('mp4') ? '#mp4' : ''))
        else notify('No video data was captured. Try another take.')
        setFinalizing(false)
      }
      rec.onerror = () => {captureSources.current.stop();if (running.current) {setFinalizing(false);setMode('ready');notify('Recording failed. Try another take.')}}
      render(performance.now())
      rec.start(200)
      const task = window.setInterval(() => {if (rec.state === 'recording') render(performance.now())},42)
      captureSources.current.stop = () => {window.clearInterval(task);stream.getTracks().forEach(t => t.stop())}
    } catch {notify('This browser could not create a demo video. You can still try the recording flow.')}
    setMode('active');setSeconds(0)
  }
  function end() {
    if (live) {setMode('ready');setSeconds(0);notify('Live rehearsal ended.');return}
    if (recorder.current && recorder.current.state !== 'inactive') {setFinalizing(true);recorder.current.stop()}
    setMode('review')
  }
  function project(): Project { return { id: makeId(), name: `${c?.name || 'Untitled'} — ${new Date().toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'})}`, src: c?.src || '', character: c?.name || 'Unassigned', date: Date.now(), duration: Math.max(1,seconds), video: video || undefined } }
  return <><PageHeader tag={live ? 'Virtual production / Live' : 'Virtual production / Studio'} title={live ? 'COPY ME Live' : 'COPY ME Studio'} copy={live ? 'Rehearse a live performance with your digital cast.' : 'Record, review, and save a take.'} action={<span className="flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-bold"><span className={`size-2 rounded-full ${mode === 'active' ? 'bg-[#ff80a3]' : 'bg-[#9be2bf]'}`}/>{mode === 'active' ? (live ? 'Rehearsal live' : 'Recording') : mode === 'paused' ? 'Paused' : 'Local preview'}</span>}/>
    {!chars.length ? <Empty text="Create a character before opening the production workspace." action={<Button to="create-character">Create character</Button>}/> : <>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className={`${panel} min-w-0 overflow-hidden`}><div className="flex min-h-12 items-center justify-between gap-3 border-b border-line px-4 text-sm font-bold"><span>01 / Camera input</span><span className="text-muted">{camera ? 'Camera on' : 'Camera off'}</span></div><div className="relative grid aspect-video place-items-center bg-[#09090e]"><div className="pointer-events-none absolute inset-0 bg-[linear-gradient(#1e1e28_1px,transparent_1px),linear-gradient(90deg,#1e1e28_1px,transparent_1px)] bg-size-[36px_36px] opacity-40"/>{camera ? <video ref={localVideo} className="absolute inset-0 size-full object-cover" autoPlay muted playsInline aria-label="Local camera feed"/> : <div className="relative grid justify-items-center gap-2 text-sm text-muted"><Icon name="camera" size={34}/> Camera is off</div>}</div>
          <div className="flex flex-wrap items-center gap-2 p-3"><Button icon="camera" onClick={() => void device('camera')}>Camera {camera ? 'off' : 'on'}</Button><Button icon="mic" disabled={!live && locked} onClick={() => void device('mic')}>Mic {mic ? 'off' : 'on'}</Button><div className="flex min-h-11 flex-1 items-center gap-2 px-1 text-sm text-muted"><span id="audio-level-label">Level</span><meter aria-labelledby="audio-level-label" className="h-2 w-full min-w-12 accent-[#b9eac7]" min={0} max={1} value={level}/></div></div></section>
        <section className={`${panel} min-w-0 overflow-hidden`}><div className="flex min-h-12 items-center justify-between gap-3 border-b border-line px-4 text-sm font-bold"><span>02 / {mode === 'review' ? 'Playback' : 'Character output'}</span><span className="text-lilac">{c?.name}</span></div><div className="relative grid aspect-video place-items-center overflow-hidden bg-black">
          {mode === 'review' && video ? <video className="absolute inset-0 size-full" src={video} controls playsInline aria-label="Recorded demo take"/> : <div className={`relative h-full max-h-full max-w-full overflow-hidden ${!live && ratio === 'Portrait' ? 'aspect-[9/16]' : !live && ratio === 'Square' ? 'aspect-square' : 'w-full'}`}>
            {background && <Picture src={background.src} label={background.name} className="absolute inset-0"/>}<Picture src={c?.src || ''} label={c?.name || 'Character'} motion={mode === 'active'} className={`absolute rounded-sm ${background ? 'inset-[7%]' : 'inset-0'}`}/>
            <span className="absolute bottom-2 left-2 rounded bg-black/80 px-2 py-1 text-xs font-semibold text-white">{finalizing ? 'Preparing playback…' : 'Simulated output'}</span>
          </div>}
        </div><div className="flex min-h-[68px] items-center justify-between gap-3 px-4 text-sm text-muted"><span>{v ? `Voice: ${v.name}` : 'No voice selected'}</span><span className="font-mono text-base text-white" aria-label="Elapsed time">{timer(seconds)}</span></div></section>
      </div>
      {deviceError && <p role="alert" className="mt-3 text-sm text-[#ffb3c0]">{deviceError}</p>}
      <div className={`${panel} mt-4 p-4 sm:p-5`}><fieldset disabled={locked} className="grid gap-3 disabled:opacity-70 sm:grid-cols-3"><legend className="sr-only">Production assets</legend><Select label="Character" value={charId} onChange={choose} options={chars}/><Select label="Voice" value={voice} onChange={setVoice} options={[{id:'',name:'No voice'},...voices]}/><Select label="Environment" value={env} onChange={setEnv} options={[{id:'',name:'No environment'},...environments]}/></fieldset>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        {live ? <p className="max-w-sm text-sm leading-6 text-muted">Movement is simulated. This rehearsal does not stream or track your face.</p> : <div className="flex flex-wrap gap-1" aria-label="Aspect ratio">{['Portrait','Landscape','Square'].map(r => <button type="button" key={r} disabled={locked} aria-pressed={ratio === r} onClick={() => setRatio(r)} className={`min-h-11 rounded-lg border px-3 text-sm font-bold ${ratio === r ? 'border-lilac bg-[#291b33] text-lilac' : 'border-transparent text-muted hover:text-white'}`}>{r}</button>)}</div>}
        <div className="flex flex-wrap gap-2">
          {live ? (mode === 'active' ? <Button onClick={end} icon="stop" variant="danger">End Live</Button> : <Button onClick={() => {setSeconds(0);setMode('active')}} icon="live" variant="primary">Start Live</Button>) :
            mode === 'ready' ? <Button icon="camera" variant="primary" onClick={record}>Record</Button> :
            mode === 'review' ? <><Button onClick={() => {setMode('ready');setVideo('');setSeconds(0)}} disabled={finalizing}>Retake</Button><Button onClick={() => download(project())} disabled={finalizing || !video}>Export video</Button><Button onClick={() => onSave(project())} variant="primary" disabled={finalizing}>Save project</Button></> :
            <><Button onClick={() => {if (mode === 'active') {if (recorder.current?.state === 'recording') recorder.current.pause();setMode('paused')} else {if (recorder.current?.state === 'paused') recorder.current.resume();setMode('active')}}} icon={mode === 'active' ? 'pause' : 'play'}>{mode === 'active' ? 'Pause' : 'Resume'}</Button><Button icon="stop" onClick={end} variant="danger">Stop</Button></>}
        </div></div>
      {!live && <p className="mt-3 text-sm leading-6 text-muted">Exports contain the animated character preview only, without camera footage or microphone audio.</p>}
      {v && <div className="mt-2"><Button variant="ghost" onClick={() => speak(v, notify)} icon="wave">Test selected voice</Button></div>}</div>
    </>}
  </>
}
function Projects({ list, active, rename, remove, open }: { list: Project[]; active?: Project; rename: (id: string, name: string) => void; remove: (p: Project) => void; open: OpenModal }) {
  function edit(p: Project) {
    open({title:'Rename project',content: close => <form className="grid gap-4" onSubmit={e => {e.preventDefault();const name = String(new FormData(e.currentTarget).get('name')).trim();if (name) {rename(p.id,name);close()}}}><Field label="Project name"><input className={input} name="name" defaultValue={p.name} required pattern=".*\S.*"/></Field><Button type="submit" variant="primary">Save name</Button></form>})
  }
  function preview(p: Project) {
    open({title:p.name,content: () => <>{p.video ? <video className="aspect-video w-full rounded-xl bg-black" controls playsInline src={p.video} aria-label="Project video"/> : <Picture src={p.src} label={p.character} className="aspect-video rounded-xl"/>}<p className="mt-3 text-sm text-muted">{p.video ? 'Local export' : 'Sample project · still preview'} · {timer(p.duration)}</p></>})
  }
  function actions(p: Project) {return <div className="flex flex-wrap gap-2"><Button icon="play" onClick={() => preview(p)}>Preview</Button>{!active && <Button to={`project/${p.id}`}>Open project</Button>}<Button onClick={() => edit(p)}>Edit</Button>{p.video && <Button icon="upload" onClick={() => download(p)}>Download</Button>}<Button variant="ghost" onClick={() => remove(p)}>Delete</Button></div>}
  return <><PageHeader tag="Production library" title={active?.name || 'My Projects'} copy={active ? `${active.character} · ${stamp(active.date)} · ${timer(active.duration)}` : 'Review your recordings and revisit your best takes.'} action={active ? <Button to="projects" icon="back">All projects</Button> : <Button to="studio" variant="primary" icon="plus">New recording</Button>}/>
    {active ? <article className={`${panel} overflow-hidden`}>{active.video ? <video src={active.video} controls playsInline aria-label="Project playback" className="aspect-video max-h-[62vh] w-full bg-black"/> : <Picture src={active.src} label={active.character} className="aspect-video max-h-[62vh]"/>}<div className="p-4">{actions(active)}</div></article> :
      !list.length ? <Empty text="No projects yet. Record your first take in Studio." action={<Button to="studio">Open Studio</Button>}/> : <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{list.map(p => <article key={p.id} className={`${panel} overflow-hidden`}><a href={path(`project/${p.id}`)} className="relative block" aria-label={`Open ${p.name}`}><Picture src={p.src} label={p.character} className="aspect-video"/><span className="absolute right-3 bottom-3 rounded-md bg-black/80 px-2 py-1 font-mono text-xs">{timer(p.duration)}</span></a><div className="p-4"><h2 className="font-display text-xl font-bold break-words">{p.name}</h2><p className="mt-1 mb-4 text-sm text-muted">{p.character} · {stamp(p.date)}</p>{actions(p)}</div></article>)}</div>}
  </>
}

type Plan = { status: 'trial' | 'active' | 'cancelled'; start: number; renewal?: number; history: { date: number; amount: string; provider: string }[] }
type Config = { ngn: number; days: number; providers: string[] }
const defaultConfig: Config = { ngn: 15000, days: 3, providers: ['Paystack','Flutterwave','OPay','Credit / debit card','PayPal'] }
const profileSeed: Profile = {name:'Alex Morgan',email:'alex@example.com',src:'',notifications:true,privacy:false}
const getTrial = (plan: Plan, config: Config, now: number) => {
  if (plan.status === 'active') return 'Creator plan'
  if (plan.status === 'cancelled') return 'Subscription cancelled'
  const days = Math.ceil((plan.start + config.days*86400000-now)/86400000)
  return days > 0 ? `Trial · ${days} day${days === 1 ? '' : 's'} left` : 'Trial expired'
}
function Checkout({ config, onPay }: { config: Config; onPay: (amount: string, provider: string) => void }) {
  const [region, setRegion] = useState('International')
  const [provider, setProvider] = useState('')
  const options = (region === 'Nigeria' ? ['Paystack','Flutterwave','OPay'] : ['Credit / debit card','PayPal']).filter(p => config.providers.includes(p))
  const amount = region === 'Nigeria' ? new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(config.ngn) : '$10 USD'
  return <div className="grid gap-4"><Select label="Billing region" value={region} onChange={r => {setRegion(r);setProvider('')}} options={['International','Nigeria']}/><div className="font-display text-3xl font-bold">{amount}<span className="ml-2 text-sm font-normal text-muted">/ month</span></div>{options.length ? <Select label="Payment provider" value={provider || options[0]} onChange={setProvider} options={options}/> : <p className="text-sm text-muted">No providers available in this region.</p>}<p className="text-sm text-muted">Demo checkout. No payment details or money are collected.</p><Button variant="primary" disabled={!options.length} onClick={() => onPay(amount,provider || options[0])}>Confirm demo subscription</Button></div>
}
function Billing({ plan, config, now, save, open, confirm, notify }: { plan: Plan; config: Config; now: number; save: (p: Plan) => void; open: OpenModal; confirm: (title: string, copy: string, action: () => void) => void; notify: Notify }) {
  function checkout() {open({title:'Creator checkout',content:close => <Checkout config={config} onPay={(amount,provider) => {const date = Date.now();const renewal = new Date(date);renewal.setMonth(renewal.getMonth()+1);save({...plan,status:'active',renewal:renewal.getTime(),history:[{amount,provider,date},...plan.history]});close();notify('Demo subscription activated.')}}/>})}
  const trialEnd = plan.start + config.days*86400000
  const next = plan.status === 'active' && plan.renewal ? stamp(plan.renewal) : 'Not scheduled'
  return <><PageHeader tag="Your subscription" title="Billing" copy="Manage your plan and review your payment history."/>
    <div className="grid gap-4 lg:grid-cols-[1fr_.72fr]"><section className={`${panel} relative overflow-hidden p-5 sm:p-7`}><span className="absolute inset-x-0 top-0 h-px bg-spectrum"/><Eyebrow>Current plan</Eyebrow><h2 className="mt-3 font-display text-3xl font-bold">COPY ME Creator</h2><p className="mt-2 text-sm font-semibold text-lilac">{getTrial(plan,config,now)}</p>{plan.status === 'trial' && <><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-black" role="progressbar" aria-label="Trial time remaining" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(Math.max(0,Math.min(1,(trialEnd-now)/(config.days*86400000)))*100)}><div className="h-full bg-spectrum" style={{width:`${Math.max(0,Math.min(1,(trialEnd-now)/(config.days*86400000)))*100}%`}}/></div><p className="mt-2 text-sm text-muted">Trial ends {stamp(trialEnd)}</p></>}<div className="mt-5 flex flex-wrap gap-2"><Button variant="primary" onClick={checkout} after="arrow">{plan.status === 'trial' ? 'Upgrade plan' : 'Renew plan'}</Button>{plan.status !== 'cancelled' && <Button onClick={() => confirm('Cancel subscription?', 'This updates your subscription status for this demo session.', () => {save({...plan,status:'cancelled',renewal:undefined});notify('Demo subscription cancelled.')})}>Cancel subscription</Button>}</div></section>
    <section className={`${panel} grid content-start gap-4 p-5 sm:p-7`}><Eyebrow>Billing details</Eyebrow><dl className="grid gap-3 text-sm"><div><dt className="text-muted">Next billing date</dt><dd className="mt-1 font-bold">{next}</dd></div><div><dt className="text-muted">International price</dt><dd className="mt-1 font-bold">$10 USD monthly</dd></div><div><dt className="text-muted">Nigerian price</dt><dd className="mt-1 font-bold">₦{config.ngn.toLocaleString()} monthly</dd></div></dl></section></div>
    <section className={`${panel} mt-5 p-5 sm:p-7`}><h2 className="font-display text-2xl font-bold">Payment history</h2>{plan.history.length ? <ul className="mt-3 divide-y divide-line">{plan.history.map((p,i) => <li key={i} className="flex flex-wrap justify-between gap-3 py-3 text-sm"><span>{stamp(p.date)} · {p.provider}</span><span>{p.amount} · Demo paid</span></li>)}</ul> : <p className="mt-3 text-sm text-muted">No payments yet.</p>}</section>
  </>
}
function Settings({ tab, profile, save, notify, deleteAccount }: { tab: string; profile: Profile; save: (p: Profile) => void; notify: Notify; deleteAccount: () => void }) {
  const [draft,setDraft] = useState(profile)
  const sections = [['profile','Profile'],['security','Security'],['privacy','Privacy'],['account','Account Management']]
  return <><PageHeader tag="Account preferences" title="Settings" copy="Control your profile, security, and privacy."/>
    <nav aria-label="Settings pages" className="mb-5 flex flex-wrap gap-2">{sections.map(([id,label]) => <a key={id} href={path(`settings/${id}`)} aria-current={tab === id ? 'page' : undefined} className={`inline-flex min-h-11 items-center rounded-lg border px-3 text-sm font-bold ${tab === id ? 'border-lilac bg-[#25192d] text-lilac' : 'border-line text-muted hover:text-white'}`}>{label}</a>)}</nav>
    <section className={`${panel} max-w-2xl p-5 sm:p-7`}><h2 className="mb-5 font-display text-2xl font-bold">{sections.find(x => x[0] === tab)?.[1]}</h2>
      {tab === 'profile' && <form className="grid gap-4" onSubmit={e => {e.preventDefault();save({...draft,name:draft.name.trim()});notify('Profile saved for this session.')}}><div className="flex flex-wrap items-center gap-4"><Avatar profile={draft} big/><div className="min-w-[180px] flex-1"><FileDrop label="Change profile picture" onFile={src => setDraft({...draft,src})}/></div></div><Field label="Full name"><input className={input} value={draft.name} onChange={e => setDraft({...draft,name:e.target.value})} required pattern=".*\S.*"/></Field><Field label="Email address"><input className={input} type="email" value={draft.email} onChange={e => setDraft({...draft,email:e.target.value})} required/></Field><Button type="submit" variant="primary">Save profile</Button></form>}
      {tab === 'security' && <form className="grid gap-4" onSubmit={e => {e.preventDefault();e.currentTarget.reset();notify('Password update simulated. No credentials were stored.')}}><p className="text-sm text-muted">Use sample passwords only. This form does not store credentials.</p><Field label="Current password"><input className={input} type="password" autoComplete="current-password" required minLength={8}/></Field><Field label="New password"><input className={input} type="password" required minLength={8} autoComplete="new-password"/></Field><Button type="submit" variant="primary">Update password</Button></form>}
      {tab === 'privacy' && <form className="grid gap-3" onSubmit={e => {e.preventDefault();save(draft);notify('Privacy preferences saved for this session.')}}>{([['notifications','Product notifications'],['privacy','Private profile']] as const).map(([key,label]) => <label key={key} className="flex min-h-11 items-center justify-between gap-2 text-sm font-semibold">{label}<span className="grid size-11 place-items-center"><input type="checkbox" className="size-5 accent-[#d7aaff]" checked={draft[key]} onChange={e => setDraft({...draft,[key]:e.target.checked})}/></span></label>)}<Button type="submit" variant="primary">Save preferences</Button></form>}
      {tab === 'account' && <div className="grid justify-items-start gap-4"><p className="text-sm leading-6 text-muted">Deleting the demo account clears the edits, assets, and projects created in this session.</p><Button variant="danger" onClick={deleteAccount}>Delete account</Button></div>}
    </section>
  </>
}
const adminSeed = [
  {name:'Alex Morgan', region:'International', status:'Trial'},
  {name:'Tomi Adeyemi', region:'Nigeria', status:'Active', provider:'Paystack'},
  {name:'Clara Rossi', region:'International', status:'Active', provider:'Credit / debit card'},
  {name:'Chidi Okafor', region:'Nigeria', status:'Expired'},
  {name:'Mia Park', region:'International', status:'Failed payment'},
  {name:'Zain Bello', region:'Nigeria', status:'Trial'},
  {name:'Ife Obi', region:'Nigeria', status:'Active', provider:'Flutterwave'},
]
function Admin({ config, save, notify, users, updateUser }: { config: Config; save: (c: Config) => void; notify: Notify; users: typeof adminSeed; updateUser: (name: string, status: string) => void }) {
  const [draft,setDraft] = useState(config)
  const [query,setQuery] = useState('')
  const active = users.filter(x => x.status === 'Active')
  const ngn = active.filter(x => x.region === 'Nigeria').length*config.ngn
  const usd = active.filter(x => x.region === 'International').length*10
  const metrics = [['Total users',users.length],['Active subscriptions',active.length],['Trial users',users.filter(x => x.status === 'Trial').length],['Expired subscriptions',users.filter(x => x.status === 'Expired').length],['Failed payments',users.filter(x => x.status === 'Failed payment').length],['Monthly recurring revenue',`$${usd} + ₦${ngn.toLocaleString()}`],['Nigerian revenue',`₦${ngn.toLocaleString()}`],['International revenue',`$${usd} USD`]]
  return <div className="min-h-dvh bg-[#070709]"><header className="border-b border-line"><div className={`${container} flex min-h-[72px] flex-wrap items-center justify-between gap-2 py-2`}><Logo/><Button to="home" icon="back">Creator workspace</Button></div></header>
    <main className={`${container} py-8 sm:py-12`}><PageHeader tag="Operations / Demo" title="Admin dashboard" copy="Manage sample users, subscription status, regional pricing, and checkout providers."/>
    <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">{metrics.map(([label,value]) => <section key={label} className={`${panel} p-4 sm:p-5`}><h2 className="text-sm font-semibold text-muted">{label}</h2><p className="mt-2 font-display text-2xl font-bold break-words sm:text-3xl">{value}</p></section>)}</div>
    <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1fr_.85fr]"><section className={`${panel} min-w-0 p-5`}><h2 className="mb-4 font-display text-2xl font-bold">Users & subscriptions</h2><Field label="Search sample users"><input type="search" className={input} value={query} onChange={e => setQuery(e.target.value)}/></Field><div className="mt-3 divide-y divide-line">{users.filter(u => `${u.name} ${u.region}`.toLowerCase().includes(query.toLowerCase())).map(u => <div key={u.name} className="grid items-end gap-2 py-3 min-[480px]:grid-cols-2"><div><strong className="text-sm">{u.name}</strong><p className="mt-1 text-sm text-muted">{u.region}</p></div><Select label={`${u.name} · status`} value={u.status} onChange={status => updateUser(u.name,status)} options={['Trial','Active','Expired','Failed payment']}/></div>)}</div></section>
    <div className="grid gap-5"><section className={`${panel} p-5`}><h2 className="font-display text-2xl font-bold">Payment provider breakdown</h2><ul className="mt-3 grid gap-2">{defaultConfig.providers.map(p => <li className="flex justify-between gap-2 text-sm text-muted" key={p}><span>{p}</span><strong className="text-white">{active.filter(x => x.provider === p).length}</strong></li>)}</ul></section>
    <form className={`${panel} grid gap-4 p-5`} onSubmit={e => {e.preventDefault();save(draft);notify('Demo billing configuration saved.')}}><h2 className="font-display text-2xl font-bold">Pricing & checkout settings</h2><Field label="Nigeria monthly price (NGN)"><input className={input} type="number" required min={1} value={draft.ngn || ''} onChange={e => setDraft({...draft,ngn:Number(e.target.value)})}/></Field><Field label="Trial duration (days)"><input className={input} type="number" required min={1} max={365} value={draft.days || ''} onChange={e => setDraft({...draft,days:Number(e.target.value)})}/></Field><fieldset><legend className="text-sm font-bold">Enabled providers</legend>{defaultConfig.providers.map(p => <label key={p} className="flex min-h-11 items-center gap-2 text-sm"><span className="grid size-11 place-items-center"><input className="size-5 accent-[#d7aaff]" type="checkbox" checked={draft.providers.includes(p)} onChange={e => setDraft({...draft,providers:e.target.checked ? [...draft.providers,p] : draft.providers.filter(x => x !== p)})}/></span>{p}</label>)}</fieldset><Button type="submit" variant="primary">Save settings</Button></form></div></div>
    </main></div>
}
function Avatar({ profile, big = false }: { profile: Profile; big?: boolean }) {
  const shape = `${big ? 'size-16 text-xl' : 'size-8 text-xs'} shrink-0 rounded-full`
  return profile.src ? <Picture src={profile.src} label="Profile picture" className={shape}/> : <span className={`${shape} grid place-items-center bg-[#302044] font-bold text-lilac`}>{profile.name.split(' ').slice(0,2).map(x => x[0]?.toUpperCase()).join('') || 'CM'}</span>
}
function Shell({ route, profile, trial, children }: { route: string; profile: Profile; trial: string; children: ReactNode }) {
  function links() {
    return nav.map(([group, items]) => <div key={group} className="mb-4"><div className="mb-1 px-3 text-xs font-bold tracking-[.13em] text-muted">{group}</div>{items.map(([to,label,icon]) => {
      const active = route === to || route.startsWith(`${to}/`) || (to.startsWith('settings') && route.startsWith('settings')) || (to === 'characters' && route.startsWith('character/')) || (to === 'voices' && route.startsWith('voice/')) || (to === 'environments' && route.startsWith('environment/')) || (to === 'projects' && route.startsWith('project/'))
      return <a key={to} href={path(to)} aria-current={active ? 'page' : undefined} className={`relative flex min-h-11 items-center gap-2.5 rounded-lg px-3 text-sm font-semibold ${active ? 'bg-[#24182e] text-[#f1d6ff]' : 'text-muted hover:bg-[#16161d] hover:text-white'}`}>{active && <span className="absolute left-0 h-5 w-0.5 rounded-r bg-spectrum"/>}<Icon name={icon} size={17}/>{label}</a>
    })}</div>)
  }
  return <div className="min-h-dvh bg-[#070709] lg:grid lg:grid-cols-[236px_minmax(0,1fr)]">
    <aside className="sticky top-0 hidden h-dvh flex-col border-r border-line bg-[#0b0b0e] lg:flex"><div className="flex min-h-[68px] items-center border-b border-line px-5"><Logo/></div><nav aria-label="Studio navigation" className="flex-1 overflow-y-auto px-3 pt-5">{links()}</nav><div className="border-t border-line p-3"><a href={path('billing')} className="flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 text-sm font-bold text-lilac hover:border-lilac"><span className="size-1.5 rounded-full bg-[#ccabff]"/>{trial}</a></div></aside>
    <div className="min-w-0">
      <header className="relative z-20 flex min-h-[68px] items-center justify-between gap-2 border-b border-line bg-[#0b0b0e] px-4 sm:px-7">
        <div className="flex items-center gap-2 lg:hidden"><details key={route} className="relative"><summary aria-label="Open studio navigation" className="grid size-11 list-none place-items-center rounded-lg border border-line"><Icon name="menu"/></summary><nav aria-label="Mobile studio navigation" className="absolute top-12 left-0 max-h-[75dvh] w-60 overflow-y-auto rounded-xl border border-line bg-panel p-3 shadow-2xl" onClick={e => {if ((e.target as HTMLElement).closest('a')) e.currentTarget.parentElement?.removeAttribute('open')}}>{links()}</nav></details><Logo/></div>
        <span className="hidden text-sm font-semibold text-muted lg:block">COPY ME <span className="mx-2 text-[#777483]">/</span> Creator workspace</span>
        <details className="relative" key={`${route}-profile`}><summary className="flex min-h-11 list-none items-center gap-2 rounded-lg px-1.5 hover:bg-[#19191f]" aria-label="Profile menu"><Avatar profile={profile}/><span className="hidden max-w-32 truncate text-sm font-semibold sm:block">{profile.name}</span><Icon name="chevron" size={15}/></summary><div className="absolute top-12 right-0 grid min-w-44 rounded-lg border border-line bg-panel p-1 shadow-xl"><Button to="settings/profile" variant="ghost">Profile settings</Button><Button to="billing" variant="ghost">Subscription</Button><Button to="admin" variant="ghost">Admin demo</Button><Button to="" variant="ghost">Exit demo</Button></div></details>
      </header>
      <main className="mx-auto w-full max-w-[1700px] px-4 py-6 sm:px-7 sm:py-9 xl:px-10"><div key={route} className="animate-reveal">{children}</div></main>
    </div>
  </div>
}

function getRoute() { return window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '') }
const authRoutes = ['signup','login','forgot-password','reset-password']
export default function App() {
  const [route,setRoute] = useState(getRoute)
  const [splash,setSplash] = useState(() => !getRoute() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [profile,setProfile] = useState(profileSeed)
  const [chars,setChars] = useState(charsSeed)
  const [voices,setVoices] = useState(voicesSeed)
  const [envs,setEnvs] = useState(envSeed)
  const [projects,setProjects] = useState(projectsSeed)
  const [users,setUsers] = useState(adminSeed)
  const [config,setConfig] = useState(defaultConfig)
  const [plan,setPlan] = useState<Plan>(() => ({status:'trial',start:Date.now(),history:[]}))
  const [now,setNow] = useState(Date.now)
  const [modal,setModal] = useState<ModalSpec | null>(null)
  const [toast,setToast] = useState('')
  const toastJob = useRef<number | undefined>(undefined)
  useEffect(() => {
    function changed() {
      const next = getRoute()
      if (!next.startsWith('info/')) window.scrollTo(0,0)
      setRoute(next);setModal(null);setSplash(false)
    }
    window.addEventListener('hashchange',changed)
    const intro = window.setTimeout(() => setSplash(false), 1050)
    const clock = window.setInterval(() => setNow(Date.now()), 30000)
    return () => {window.removeEventListener('hashchange',changed);window.clearTimeout(intro);window.clearInterval(clock);window.clearTimeout(toastJob.current)}
  }, [])
  const [page,id] = route.split('/')
  const trial = getTrial(plan,config,now)
  const character = chars.find(c => c.id === id)
  function notify(text: string) {setToast(text);window.clearTimeout(toastJob.current);toastJob.current = window.setTimeout(() => setToast(''),3800)}
  function confirm(title: string, copy: string, action: () => void) {setModal({title,content: close => <><p className="mb-5 text-sm leading-6 text-muted">{copy}</p><div className="flex flex-wrap justify-end gap-2"><Button onClick={close}>Go back</Button><Button variant="danger" onClick={() => {close();action()}}>Confirm</Button></div></>})}
  function selectAsset(c: Character, type: 'voice'|'env') {
    const options = type === 'voice' ? voices : envs
    setModal({title:`Change ${type === 'voice' ? 'voice' : 'environment'}`,content: close => <div className="grid gap-2">{[{id:'',name:'None'},...options].map(x => <Button key={x.id} onClick={() => {setChars(prev => prev.map(old => old.id === c.id ? {...old,[type]:x.id} : old));close();notify(x.id ? `${x.name} assigned to ${c.name}.` : 'Assignment removed.')}} icon={c[type] === x.id ? 'check' : type === 'voice' ? 'wave' : 'image'}>{x.name}</Button>)}</div>})
  }
  function assign(type: 'voice'|'env', assetId: string) {
    setModal({title:'Assign to character',content: close => chars.length ? <div className="grid gap-2">{chars.map(c => <Button key={c.id} icon={c[type] === assetId ? 'check' : 'user'} onClick={() => {setChars(prev => prev.map(old => old.id === c.id ? {...old,[type]:assetId} : old));close();notify(`Assigned to ${c.name}.`)}}>{c.name}</Button>)}</div> : <Empty text="Create a character first." action={<Button to="create-character">Create character</Button>}/>})
  }
  function demo() {setModal({title:'Nova / Character demo',content: () => <><Picture src={art('nova')} label="Nova demo preview" motion className="aspect-video rounded-xl"/><div className="mt-4 flex flex-wrap items-center justify-between gap-3"><span className="text-sm text-muted">Animated character preview</span><Button to="live/nova" variant="primary" after="arrow">Try Live</Button></div></>})}
  const missing = <Empty text="This page or asset is not available in this session." action={<Button to="home">Back to workspace</Button>}/>
  let screen: ReactNode
  if (!page || page === 'info') screen = <Landing jump={page === 'info' ? id || '' : ''} onDemo={demo}/>
  else if (authRoutes.includes(page)) screen = <Auth key={route} route={page} complete={(name,email) => {setProfile(p => ({...p,name,email}));notify('Welcome to the demo workspace.');go('home')}} notify={notify}/>
  else if (page === 'admin') screen = <Admin config={config} save={setConfig} notify={notify} users={users} updateUser={(name,status) => setUsers(prev => prev.map(u => u.name === name ? {...u,status} : u))}/>
  else {
    let content: ReactNode
    switch (page) {
      case 'home': content = <Home profile={profile} trial={trial} chars={chars} projects={projects}/>; break
      case 'characters': content = <CharacterLibrary list={chars} voices={voices} envs={envs} remove={c => confirm(`Delete ${c.name}?`,'Existing projects keep their recorded previews.',() => {setChars(prev => prev.filter(x => x.id !== c.id));notify('Character deleted.')})}/>; break
      case 'create-character': content = id && !character ? missing : <AssetEditor existing={character} onSave={data => {const c = {...data,id:character?.id || makeId(),voice:character?.voice || '',env:character?.env || ''};setChars(prev => character ? prev.map(x => x.id === c.id ? c : x) : [c,...prev]);notify('Character saved.');go(`character/${c.id}`)}}/>; break
      case 'character': content = character ? <><PageHeader tag="Character profile" title={character.name} copy={`${character.style} · Digital persona`} action={<Button to={`create-character/${character.id}`} icon="spark">Edit character</Button>}/><div className="grid gap-5 lg:grid-cols-[1fr_.65fr]"><Picture src={character.src} label={character.name} className="aspect-[1.2] rounded-2xl border border-line"/><div className={`${panel} grid content-start gap-4 p-5 sm:p-6`}><Eyebrow>Assigned assets</Eyebrow>{([['voice','Voice',voices],['env','Environment',envs]] as const).map(([type,label,list]) => <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4" key={type}><div><p className="text-sm text-muted">{label}</p><p className="mt-1 font-display text-xl font-bold">{list.find(x => x.id === character[type])?.name || 'Unassigned'}</p></div><Button onClick={() => selectAsset(character,type)}>Change {label.toLowerCase()}</Button></div>)}<div className="flex flex-wrap gap-2"><Button to={`live/${character.id}`} variant="primary" icon="live">Use COPY ME Live</Button><Button to={`studio/${character.id}`} icon="camera">Create video</Button></div></div></div></> : missing; break
      case 'voices':
      case 'my-voices': content = <VoiceLibrary mine={page === 'my-voices'} voices={voices} notify={notify} onAssign={x => assign('voice',x)} onDelete={v => confirm(`Delete ${v.name}?`,'The voice will be removed from all characters that use it.',() => {setVoices(prev => prev.filter(x => x.id !== v.id));setChars(prev => prev.map(x => x.voice === v.id ? {...x,voice:''} : x));notify('Voice deleted.')})}/>; break
      case 'voice': {
        const v = voices.find(x => x.id === id)
        content = id === 'new' || v ? <VoiceEditor existing={v} notify={notify} save={data => {setVoices(prev => v ? prev.map(x => x.id === data.id ? data : x) : [data,...prev]);notify('Voice saved.');go('my-voices')}}/> : missing; break
      }
      case 'environments': content = <EnvironmentLibrary list={envs} onAssign={x => assign('env',x)}/>; break
      case 'environment': {
        const existing = envs.find(x => x.id === id)
        content = id === 'new' || existing ? <AssetEditor environment existing={existing} onSave={data => {const env = {id:existing?.id || makeId(),name:data.name,src:data.src,category:data.style};setEnvs(prev => existing ? prev.map(x => x.id === env.id ? env : x) : [env,...prev]);notify('Environment saved.');go('environments')}}/> : missing; break
      }
      case 'live':
      case 'studio': content = <Production live={page === 'live'} initial={id} chars={chars} voices={voices} environments={envs} notify={notify} onSave={p => {setProjects(prev => [p,...prev]);notify('Project saved to your library.');go('projects')}}/>; break
      case 'projects':
      case 'project': {
        const selected = projects.find(p => p.id === id)
        content = page === 'project' && !selected ? missing : <Projects list={projects} active={selected} open={setModal} rename={(which,name) => {setProjects(prev => prev.map(x => x.id === which ? {...x,name} : x));notify('Project updated.')}} remove={p => confirm(`Delete ${p.name}?`,'This removes the local project from your library.',() => {setProjects(prev => prev.filter(x => x.id !== p.id));if (selected) go('projects');notify('Project deleted.')})}/>;break
      }
      case 'billing': content = <Billing plan={plan} config={config} now={now} save={setPlan} open={setModal} confirm={confirm} notify={notify}/>;break
      case 'settings': content = <Settings tab={['security','privacy','account'].includes(id) ? id : 'profile'} profile={profile} save={setProfile} notify={notify} deleteAccount={() => confirm('Delete demo account?', 'You will return to the public site and your session changes will be cleared.',() => {setProfile(profileSeed);setChars(charsSeed);setVoices(voicesSeed);setEnvs(envSeed);setProjects(projectsSeed);setPlan({status:'trial',start:Date.now(),history:[]});go('');notify('Demo account reset.')})}/>;break
      default: content = missing
    }
    screen = <Shell route={route} profile={profile} trial={trial}>{content}</Shell>
  }
  return <>{screen}{splash && <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center bg-black" aria-hidden="true"><div className="animate-sweep"><BrandArtwork splash/></div></div>}{modal && <Dialog title={modal.title} onClose={() => setModal(null)}>{modal.content(() => setModal(null))}</Dialog>}{toast && <div role="status" className="fixed right-4 bottom-4 z-40 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-xl border border-[#554366] bg-[#191121] px-4 py-3 text-sm font-semibold text-white shadow-2xl"><span className="text-lilac"><Icon name="check" size={17}/></span>{toast}</div>}</>
}
