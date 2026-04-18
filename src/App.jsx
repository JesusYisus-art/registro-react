// src/App.jsx — UTZAC · Registro de Alumnos — Diseño Profesional

import { useState } from 'react'
import {
  User, Mail, Phone, GraduationCap, School,
  Send, CheckCircle2, AlertCircle, Loader2,
  ChevronDown, MapPin, Clock, Shield, Award,
  ArrowRight, BookOpen, Sparkles,
} from 'lucide-react'
import { supabase } from './lib/supabase'

// ─── Constants ────────────────────────────────────────────────────────────────

const CARRERAS = {
  'Ingenierías': [
    'TIC - Tecnologías de la Información',
    'Ingeniería en Mecatrónica',
    'Ingeniería en Mantenimiento Industrial',
    'Ingeniería en Procesos Industriales',
    'Ingeniería en Minería',
    'Gestión del Capital Humano',
  ],
  'TSU (Técnico Superior Universitario)': [
    'TSU Terapia Física',
    'TSU Agricultura Sustentable',
    'TSU Energías Renovables',
    'TSU Desarrollo de Negocios',
  ],
}

const BACHILLERATOS = [
  'COBAEZ — Colegio de Bachilleres del Estado de Zacatecas',
  'Preparatorias de la UAZ — Universidad Autónoma de Zacatecas',
  'CECyTEZ — Colegio de Estudios Científicos y Tecnológicos',
  'Bachillerato General Militarizado',
  'CECyT 18 (Zacatecas) del IPN',
  'Otra institución',
]

const EMPTY = {
  nombre_completo: '',
  correo: '',
  telefono: '',
  carrera_interes: '',
  bachillerato_procedencia: '',
}

const STATS = [
  { value: '+5,000', label: 'Egresados activos' },
  { value: '98%', label: 'Empleabilidad' },
  { value: '10+', label: 'Carreras disponibles' },
  { value: '24h', label: 'Tiempo de respuesta' },
]

const FEATURES = [
  { icon: Shield, title: 'Datos 100% seguros', desc: 'Tu información está cifrada y protegida.' },
  { icon: Clock, title: 'Respuesta rápida', desc: 'Un asesor te contacta en menos de 24 horas.' },
  { icon: Award, title: 'Orientación gratuita', desc: 'Sin costo ni compromiso de inscripción.' },
]

// ─── Field component ──────────────────────────────────────────────────────────

function Field({ label, icon: Icon, error, hint, children, delay = '' }) {
  return (
    <div className={`flex flex-col gap-1.5 anim-fade-up ${delay}`}>
      <label className="flex items-center gap-2 text-[0.8rem] font-semibold text-slate-600 tracking-wide uppercase">
        <Icon size={12} strokeWidth={2.5} className="text-brand-600" />
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none flex items-center">
          <Icon size={15} strokeWidth={2} />
        </span>
        {children}
      </div>
      {hint && !error && <p className="text-[0.72rem] text-slate-400 pl-0.5">{hint}</p>}
      {error && (
        <p className="text-[0.72rem] text-red-500 flex items-center gap-1 pl-0.5">
          <AlertCircle size={11} /> {error}
        </p>
      )}
    </div>
  )
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [form, setForm]       = useState(EMPTY)
  const [errors, setErrors]   = useState({})
  const [loading, setLoading] = useState(false)
  const [done, setDone]       = useState(false)
  const [serverErr, setServerErr] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(p => ({ ...p, [name]: value }))
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.nombre_completo.trim())       e.nombre_completo = 'El nombre es requerido.'
    if (!form.correo.trim())                e.correo = 'El correo es requerido.'
    else if (!/\S+@\S+\.\S+/.test(form.correo)) e.correo = 'Correo inválido.'
    const digits = form.telefono.replace(/\D/g, '')
    if (!form.telefono)                     e.telefono = 'El teléfono es requerido.'
    else if (digits.length !== 10)          e.telefono = 'Debe contener exactamente 10 dígitos.'
    if (!form.carrera_interes)              e.carrera_interes = 'Selecciona una carrera.'
    if (!form.bachillerato_procedencia)     e.bachillerato_procedencia = 'Selecciona tu bachillerato.'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerErr('')
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    try {
      const { error } = await supabase.from('registros_alumnos').insert([{
        nombre_completo:          form.nombre_completo.trim(),
        correo:                   form.correo.trim().toLowerCase(),
        telefono:                 form.telefono.trim(),
        carrera_interes:          form.carrera_interes,
        bachillerato_procedencia: form.bachillerato_procedencia,
        fecha_registro:           new Date().toISOString(),
      }])
      if (error) throw error
      setDone(true)
      setForm(EMPTY)
    } catch (err) {
      setServerErr(err.message || 'Error inesperado. Intenta más tarde.')
    } finally {
      setLoading(false)
    }
  }

  // ── Success ──────────────────────────────────────────────────────────────────
  if (done) return <SuccessScreen onReset={() => setDone(false)} />

  // ── Form ─────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">

      {/* ── Left panel ── */}
      <aside className="panel-left lg:w-[42%] xl:w-[38%] flex flex-col relative overflow-hidden">
        {/* Decorative rings */}
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full border border-white/5 pointer-events-none" />
        <div className="absolute -top-16 -left-16 w-56 h-56 rounded-full border border-white/8 pointer-events-none" />
        <div className="absolute bottom-32 -right-20 w-72 h-72 rounded-full border border-white/5 pointer-events-none" />
        {/* Glow blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(34,190,110,0.12) 0%, transparent 70%)' }} />

        <div className="relative z-10 flex flex-col h-full px-8 py-10 lg:px-10 lg:py-12">

          {/* Logo */}
          <div className="anim-slide-right">
            <div className="flex items-center gap-3 mb-10">
              <img
                src="/logo-utzac.png"
                alt="Logo UTZAC"
                className="w-14 h-14 object-contain flex-shrink-0 rounded-full"
                style={{ boxShadow: '0 0 0 2px rgba(255,255,255,0.2)' }}
              />
              <div>
                <p className="text-white font-black text-base leading-none tracking-tight">UTZAC</p>
                <p className="text-white/50 text-[0.65rem] font-medium leading-tight mt-0.5">
                  Univ. Tecnológica del Estado de Zacatecas
                </p>
              </div>
            </div>
          </div>

          {/* Main copy */}
          <div className="flex-1 flex flex-col justify-center">
            <div className="anim-slide-right delay-1 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.7rem] font-bold uppercase tracking-widest"
                style={{ background: 'rgba(34,190,110,0.18)', color: '#6ee7a8', border: '1px solid rgba(34,190,110,0.25)' }}>
                <Sparkles size={10} />
                Admisiones Abiertas 2025
              </span>
            </div>

            <h1 className="anim-slide-right delay-2 text-white font-black text-3xl xl:text-4xl leading-tight mt-4 mb-5">
              Inicia tu futuro<br />
              <span style={{ background: 'linear-gradient(90deg, #86e9b8, #22be6e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                con nosotros.
              </span>
            </h1>

            <p className="anim-slide-right delay-3 text-white/60 text-sm leading-relaxed mb-8 max-w-xs">
              Completa el formulario y un asesor académico te guiará paso a paso en el proceso de admisión, sin costo y sin compromiso.
            </p>

            {/* Feature list */}
            <div className="flex flex-col gap-4 mb-10">
              {FEATURES.map(({ icon: Icon, title, desc }, i) => (
                <div key={title} className={`anim-slide-right delay-${i + 3} flex items-start gap-3`}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(34,190,110,0.15)', border: '1px solid rgba(34,190,110,0.2)' }}>
                    <Icon size={14} color="#6ee7a8" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-white text-[0.82rem] font-semibold leading-tight">{title}</p>
                    <p className="text-white/45 text-[0.72rem] mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              {STATS.map(({ value, label }, i) => (
                <div key={label} className={`anim-fade-up delay-${i + 3} rounded-xl p-3.5`}
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <p className="text-white font-black text-xl leading-none">{value}</p>
                  <p className="text-white/45 text-[0.7rem] mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer note */}
          <div className="anim-fade-in delay-6 flex items-center gap-2 mt-8 pt-6"
            style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <MapPin size={12} color="rgba(255,255,255,0.35)" />
            <span className="text-white/35 text-[0.68rem]">
              Guadalupe, Zacatecas, México
            </span>
          </div>
        </div>
      </aside>

      {/* ── Right panel (form) ── */}
      <main className="flex-1 flex flex-col bg-slate-50">

        {/* Top bar */}
        <div className="flex items-center justify-end px-6 py-4 lg:px-10"
          style={{ borderBottom: '1px solid #e9eef4' }}>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[0.72rem] font-semibold text-slate-500">Portal en línea</span>
          </div>
        </div>

        {/* Form area */}
        <div className="flex-1 flex items-start lg:items-center justify-center px-5 py-8 lg:px-10">
          <div className="w-full max-w-md">

            {/* Heading */}
            <div className="mb-8 anim-fade-up">
              <p className="text-[0.72rem] font-bold uppercase tracking-widest text-brand-600 mb-1">
                Solicitud de información
              </p>
              <h2 className="text-2xl font-black text-slate-900 leading-tight">
                Registro de Alumno
              </h2>
              <p className="text-slate-500 text-sm mt-1.5 leading-relaxed">
                Completa todos los campos. Te contactaremos en{' '}
                <strong className="text-slate-700">menos de 24 horas</strong>.
              </p>
            </div>

            {/* Server error */}
            {serverErr && (
              <div className="mb-5 flex items-start gap-2.5 px-4 py-3 rounded-xl text-sm anim-scale-in"
                style={{ background: '#fff1f2', border: '1.5px solid #fca5a5', color: '#dc2626' }}>
                <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                {serverErr}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">

              {/* Nombre */}
              <Field label="Nombre Completo" icon={User} error={errors.nombre_completo} delay="delay-1">
                <input id="nombre" name="nombre_completo" type="text"
                  value={form.nombre_completo} onChange={handleChange}
                  placeholder="Ej. Ana García López" autoComplete="name"
                  className={`field-input ${errors.nombre_completo ? 'error' : ''}`} />
              </Field>

              {/* Correo */}
              <Field label="Correo Electrónico" icon={Mail} error={errors.correo} delay="delay-2">
                <input id="correo" name="correo" type="email"
                  value={form.correo} onChange={handleChange}
                  placeholder="correo@ejemplo.com" autoComplete="email"
                  className={`field-input ${errors.correo ? 'error' : ''}`} />
              </Field>

              {/* Teléfono */}
              <Field label="Teléfono / WhatsApp" icon={Phone}
                error={errors.telefono}
                hint="Incluye código de área — 10 dígitos"
                delay="delay-3">
                <input id="telefono" name="telefono" type="tel"
                  value={form.telefono} onChange={handleChange}
                  placeholder="4921234567" maxLength={15}
                  className={`field-input ${errors.telefono ? 'error' : ''}`} />
              </Field>

              {/* Carrera */}
              <Field label="Carrera de Interés" icon={GraduationCap} error={errors.carrera_interes} delay="delay-4">
                <select id="carrera" name="carrera_interes"
                  value={form.carrera_interes} onChange={handleChange}
                  className={`field-input appearance-none pr-8 ${errors.carrera_interes ? 'error' : ''} ${!form.carrera_interes ? 'text-slate-400' : 'text-slate-900'}`}>
                  <option value="" disabled>Selecciona una carrera…</option>
                  {Object.entries(CARRERAS).map(([grupo, lista]) => (
                    <optgroup key={grupo} label={grupo}>
                      {lista.map(c => <option key={c} value={c}>{c}</option>)}
                    </optgroup>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </Field>

              {/* Bachillerato */}
              <Field label="Escuela de Procedencia" icon={School} error={errors.bachillerato_procedencia} delay="delay-5">
                <select id="bachillerato" name="bachillerato_procedencia"
                  value={form.bachillerato_procedencia} onChange={handleChange}
                  className={`field-input appearance-none pr-8 ${errors.bachillerato_procedencia ? 'error' : ''} ${!form.bachillerato_procedencia ? 'text-slate-400' : 'text-slate-900'}`}>
                  <option value="" disabled>Selecciona tu bachillerato…</option>
                  {BACHILLERATOS.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </Field>

              {/* Submit */}
              <button type="submit" disabled={loading}
                className="anim-fade-up delay-6 mt-2 relative w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-bold text-white text-[0.92rem] transition-all duration-200 cursor-pointer overflow-hidden group disabled:opacity-60 disabled:cursor-not-allowed"
                style={{
                  background: 'linear-gradient(135deg, #105130 0%, #127d45 40%, #22be6e 100%)',
                  boxShadow: '0 4px 20px rgba(34,190,110,0.3), 0 1px 3px rgba(0,0,0,0.12)',
                }}>
                {/* Shimmer */}
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%)' }} />
                {loading
                  ? <><Loader2 size={18} className="anim-spin" /><span>Enviando solicitud…</span></>
                  : <><Send size={16} strokeWidth={2.5} /><span>Enviar Solicitud de Registro</span><ArrowRight size={15} className="opacity-60 group-hover:translate-x-1 transition-transform duration-200" /></>
                }
              </button>

              <p className="text-center text-[0.7rem] text-slate-400 mt-1">
                Al enviar, aceptas que la UTZAC te contacte para orientarte en el proceso de admisión. Sin costo ni compromiso.
              </p>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-slate-200" />
              <span className="text-[0.68rem] text-slate-400 font-medium">2025 • Admisiones</span>
              <div className="flex-1 h-px bg-slate-200" />
            </div>

            {/* Trust row */}
            <div className="flex items-center justify-center gap-5 flex-wrap">
              {[
                { icon: Shield, text: 'Datos cifrados' },
                { icon: Clock, text: 'Respuesta en 24h' },
                { icon: Award, text: 'Orientación gratuita' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5">
                  <Icon size={12} strokeWidth={2} className="text-brand-600" />
                  <span className="text-[0.7rem] text-slate-500 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="px-6 py-3 lg:px-10 flex items-center justify-between flex-wrap gap-2"
          style={{ borderTop: '1px solid #e9eef4' }}>
          <span className="text-[0.67rem] text-slate-400">
            © {new Date().getFullYear()} Universidad Tecnológica del Estado de Zacatecas
          </span>
          <span className="text-[0.67rem] text-slate-400">Todos los derechos reservados</span>
        </div>
      </main>
    </div>
  )
}

// ─── Success Screen ───────────────────────────────────────────────────────────

function SuccessScreen({ onReset }) {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <aside className="panel-left lg:w-[42%] xl:w-[38%] hidden lg:block relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(34,190,110,0.15) 0%, transparent 70%)' }} />
        <div className="relative z-10 flex flex-col h-full px-10 py-12 justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo-utzac.png"
              alt="Logo UTZAC"
              className="w-12 h-12 object-contain flex-shrink-0 rounded-full"
              style={{ boxShadow: '0 0 0 2px rgba(255,255,255,0.2)' }}
            />
            <div>
              <p className="text-white font-black text-base">UTZAC</p>
              <p className="text-white/50 text-[0.65rem]">Univ. Tecnológica del Estado de Zacatecas</p>
            </div>
          </div>
          <div>
            <p className="text-white/30 text-xs">Guadalupe, Zacatecas, México</p>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex items-center justify-center bg-slate-50 px-6 py-12">
        <div className="text-center max-w-sm w-full">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 rounded-full animate-ping"
                style={{ background: 'rgba(34,190,110,0.2)', animationDuration: '1.8s' }} />
              <div className="relative w-20 h-20 rounded-full flex items-center justify-center anim-success"
                style={{ background: 'linear-gradient(135deg, #127d45, #22be6e)', boxShadow: '0 12px 32px rgba(34,190,110,0.35)' }}>
                <CheckCircle2 size={38} color="white" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          <div className="anim-fade-up delay-1">
            <span className="inline-block px-3 py-1 rounded-full text-[0.68rem] font-bold uppercase tracking-widest mb-4"
              style={{ background: '#dcfaed', color: '#127d45' }}>
              Solicitud enviada
            </span>
            <h2 className="text-2xl font-black text-slate-900 leading-tight mb-3">
              ¡Registro exitoso!
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-2">
              Hemos recibido tu solicitud. Un asesor académico de la{' '}
              <strong className="text-slate-700">UTZAC</strong> se pondrá en contacto
              contigo en <strong className="text-slate-700">menos de 24 horas</strong>.
            </p>
            <p className="text-slate-400 text-xs mb-8">
              Revisa tu bandeja de entrada y tu WhatsApp.
            </p>

            <button onClick={onReset}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-white text-[0.9rem] transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #105130, #22be6e)',
                boxShadow: '0 4px 16px rgba(34,190,110,0.28)',
              }}>
              <BookOpen size={16} strokeWidth={2.5} />
              Registrar otro alumno
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
