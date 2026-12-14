import { useState } from 'react'
import { Check, HelpCircle, ArrowRight } from 'lucide-react'
import { SlideFrame } from '../../components/ui/SlideFrame'
import { TechChip } from '../../components/ui/TechChip'

/* ============================================================================
 * E6 — 3 Reglas Importantes sobre Estados de Cita
 * ========================================================================== */
export function SlideE6() {
  const rules = [
    {
      num: '01',
      title: (
        <>
          <TechChip tone="muted">Canceló</TechChip> vs.{' '}
          <TechChip tone="blue">Reagendada</TechChip>
        </>
      ),
      body: (
        <>
          Solo <TechChip tone="muted">Canceló</TechChip> libera la sala. Si marcas{' '}
          <TechChip tone="blue">Reagendada</TechChip> y cambias la hora o fecha, esa nueva hora sí ocupa sala y respeta las alertas de choque.
        </>
      ),
    },
    {
      num: '02',
      title: (
        <>
          <TechChip tone="red">No asistió</TechChip> (sin aviso)
        </>
      ),
      body: (
        <>
          Si el paciente no llega y no avisa para reagendar, la sesión se da por perdida y el sistema la descuenta automáticamente de su plan mensual.
        </>
      ),
    },
    {
      num: '03',
      title: 'Duplas con practicantes',
      body: (
        <>
          Si una practicante ocupa una sala sola, sí genera choque si coincide con alguien; solo queda exenta si la cita se marca como{' '}
          <TechChip tone="blue">Dupla</TechChip>.
        </>
      ),
    },
  ]

  return (
    <SlideFrame
      role="especialistas"
      eyebrow="Especialistas · E6 · Reglas de estado"
      title="Reglas clave que debes recordar"
      subtitle="Tres criterios que definen cómo se liberan salas y cómo se descuentan sesiones del plan."
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
        {rules.map((rule) => (
          <div
            key={rule.num}
            className="bg-white border border-[#E2E8F0] rounded-2xl p-6 lg:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="font-display font-extrabold text-5xl lg:text-6xl text-[#0F766E]/20 leading-none mb-4 select-none">
                {rule.num}
              </div>
              <h2 className="font-display font-bold text-xl lg:text-2xl text-[#0F172A] leading-snug mb-3">
                {rule.title}
              </h2>
              <p className="text-base lg:text-lg xl:text-xl text-[#475569] leading-relaxed">
                {rule.body}
              </p>
            </div>
            <div className="mt-6 h-1 w-12 rounded-full bg-[#0F766E]" />
          </div>
        ))}
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * E7 — ¿Qué hago si...? (Problemas frecuentes — Parte 1)
 * ========================================================================== */
export function SlideE7() {
  const cases = [
    {
      q: 'Un paciente no aparece en mi lista desplegable',
      a: (
        <>
          Verifica con secretaría dos cosas en <TechChip tone="esp">NOMINA_PACIENTES</TechChip>:{' '}
          <strong className="text-[#0F172A]">(1)</strong> que tu nombre esté elegido en{' '}
          <TechChip>Especialista_1</TechChip>, <TechChip>2</TechChip> o{' '}
          <TechChip>3</TechChip> de ese niño, y{' '}
          <strong className="text-[#0F172A]">(2)</strong> que su{' '}
          <TechChip>Estado Paciente</TechChip> no esté marcado como{' '}
          <TechChip tone="muted">Inactivo</TechChip>.
        </>
      ),
    },
    {
      q: (
        <>
          Aparece <TechChip tone="orange">"Sin plan"</TechChip> en{' '}
          <TechChip tone="muted">Pago_Mes_Auto</TechChip>
        </>
      ),
      a: (
        <>
          El niño aún no tiene una fila creada para tu especialidad en{' '}
          <TechChip tone="esp">CONTROL_PLANES</TechChip> (ej. tiene plan de Fonoaudiología pero todavía no de Terapia Ocupacional). Secretaría debe agregar esa fila.
        </>
      ),
    },
    {
      q: (
        <>
          Me sale <TechChip tone="red">"Celda protegida"</TechChip> y no me deja escribir
        </>
      ),
      a: (
        <>
          Es normal en encabezados, columnas automáticas (
          <TechChip tone="muted">Alerta_Auto</TechChip>,{' '}
          <TechChip tone="muted">Pago_Mes_Auto</TechChip>,{' '}
          <TechChip tone="muted">Sesiones_Plan_Auto</TechChip>) y pestañas de otras colegas. Si te bloquea tus propias columnas de agenda (<TechChip>A</TechChip> a <TechChip>G</TechChip>), revisa que hayas iniciado sesión con el mismo correo registrado en <TechChip tone="esp">CONFIG</TechChip>.
        </>
      ),
    },
  ]

  return (
    <SlideFrame
      role="especialistas"
      eyebrow="Especialistas · E7 · Soporte rápido"
      title="Solución rápida de problemas (1/2)"
    >
      <div className="space-y-2.5 xl:space-y-4">
        {cases.map((item, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#E2E8F0] rounded-2xl px-4 py-3.5 lg:px-5 lg:py-4 xl:p-6 grid grid-cols-1 lg:grid-cols-[1fr_auto_1.45fr] items-center gap-3 lg:gap-5"
          >
            <div className="flex items-start gap-2.5">
              <HelpCircle
                className="h-5 w-5 text-[#0F766E] shrink-0 mt-0.5"
                strokeWidth={1.75}
              />
              <h2 className="font-display font-bold text-lg xl:text-xl text-[#0F172A] leading-snug">
                {item.q}
              </h2>
            </div>

            <div className="hidden lg:flex items-center justify-center text-[#94A3B8]">
              <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
            </div>

            <p className="text-[15px] lg:text-base xl:text-lg text-[#334155] leading-snug">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * E8 — ¿Qué hago si...? (Problemas frecuentes — Parte 2)
 * ========================================================================== */
export function SlideE8() {
  const cases = [
    {
      q: (
        <>
          Anoté una cita pero no se ve en <TechChip>DISTRIBUCIÓN_SALAS</TechChip> o{' '}
          <TechChip>PANEL_CONTROL</TechChip>
        </>
      ),
      a: (
        <>
          Esas vistas muestran solo un día a la vez. Revisa primero la fecha seleccionada (<TechChip>B1</TechChip> o <TechChip>Fecha Agenda</TechChip>). Si coincide y sigue sin aparecer, verifica que el estado no sea <TechChip tone="muted">Canceló</TechChip>.
        </>
      ),
    },
    {
      q: (
        <>
          Aparece <TechChip tone="red">#ERROR!</TechChip>, <TechChip tone="red">#REF!</TechChip> o{' '}
          <TechChip tone="red">#NOMBRE?</TechChip> en alguna celda
        </>
      ),
      a: (
        <>
          Ocurre si alguien escribió encima de una fórmula o cambió el nombre de una pestaña manualmente. Presiona{' '}
          <strong className="text-[#0F172A]">Deshacer (<TechChip>Ctrl + Z</TechChip>)</strong> de inmediato si acabas de editar, o avisa a Dirección para ejecutar{' '}
          <TechChip tone="esp">1. Sincronizar Equipo</TechChip>.
        </>
      ),
    },
    {
      q: 'No me llegó el correo de aviso de una nueva hora',
      a: (
        <>
          Confirma que <TechChip>Aviso_Correo</TechChip> diga exactamente{' '}
          <TechChip>Pendiente</TechChip>, que la cita no esté en <TechChip tone="muted">Canceló</TechChip> y que tu correo esté bien escrito en <TechChip tone="esp">CONFIG</TechChip> (columna <TechChip>F</TechChip>). Recuerda que Gmail gratuito tiene un tope de <strong className="text-[#0F172A]">100 correos diarios</strong>.
        </>
      ),
    },
  ]

  return (
    <SlideFrame
      role="especialistas"
      eyebrow="Especialistas · E8 · Soporte rápido"
      title="Solución rápida de problemas (2/2)"
    >
      <div className="space-y-2.5 xl:space-y-4">
        {cases.map((item, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#E2E8F0] rounded-2xl px-4 py-3.5 lg:px-5 lg:py-4 xl:p-6 grid grid-cols-1 lg:grid-cols-[1fr_auto_1.45fr] items-center gap-3 lg:gap-5"
          >
            <div className="flex items-start gap-2.5">
              <HelpCircle
                className="h-5 w-5 text-[#0F766E] shrink-0 mt-0.5"
                strokeWidth={1.75}
              />
              <h2 className="font-display font-bold text-lg xl:text-xl text-[#0F172A] leading-snug">
                {item.q}
              </h2>
            </div>

            <div className="hidden lg:flex items-center justify-center text-[#94A3B8]">
              <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
            </div>

            <p className="text-[15px] lg:text-base xl:text-lg text-[#334155] leading-snug">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * E9 — Resumen Diario de la Especialista
 * ========================================================================== */
export function SlideE9() {
  const [checked, setChecked] = useState<boolean[]>([false, false, false, false])

  const items = [
    {
      num: '01',
      text: <>Abre tu pestaña en celular o computador.</>,
    },
    {
      num: '02',
      text: (
        <>
          Registra desde la fila 4 usando siempre las listas desplegables (
          <TechChip tone="esp">Fecha</TechChip>, <TechChip tone="esp">Hora</TechChip>,{' '}
          <TechChip tone="esp">Sala</TechChip>, <TechChip tone="esp">Paciente</TechChip>,{' '}
          <TechChip tone="esp">Modalidad</TechChip>,{' '}
          <TechChip tone="esp">Tipo_Agenda</TechChip>).
        </>
      ),
    },
    {
      num: '03',
      text: (
        <>
          Revisa <TechChip tone="muted">Alerta_Auto</TechChip> (verifica{' '}
          <TechChip tone="green">✔ OK</TechChip> o <TechChip tone="blue">DUPLA</TechChip>) y nunca escribas en columnas grises.
        </>
      ),
    },
    {
      num: '04',
      text: (
        <>
          Actualiza el <TechChip tone="esp">Estado</TechChip> al terminar cada atención (
          <TechChip tone="green">Asistió</TechChip>, <TechChip tone="muted">Canceló</TechChip>,{' '}
          <TechChip tone="blue">Reagendada</TechChip> o{' '}
          <TechChip tone="red">No asistió</TechChip>).
        </>
      ),
    },
  ]

  const toggle = (index: number) => {
    setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)))
  }

  return (
    <SlideFrame
      role="especialistas"
      eyebrow="Especialistas · E9 · Cierre y resumen"
      title="Tu rutina en 4 pasos"
      subtitle="Checklist interactivo para el uso diario de tu pestaña."
    >
      <div className="space-y-3.5 lg:space-y-4">
        {items.map((item, idx) => {
          const isDone = checked[idx]
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => toggle(idx)}
              className={`w-full text-left rounded-2xl border px-5 py-4 lg:px-6 lg:py-5 flex items-center gap-4 lg:gap-5 transition-colors cursor-pointer ${
                isDone
                  ? 'bg-[#F0FDFA] border-[#0F766E]'
                  : 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
              }`}
            >
              <span
                className={`h-9 w-9 lg:h-10 lg:w-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                  isDone
                    ? 'bg-[#0F766E] border-[#0F766E] text-white'
                    : 'bg-[#FAF9F6] border-[#CBD5E1] text-[#0F766E] font-mono font-bold text-base'
                }`}
              >
                {isDone ? (
                  <Check className="h-5 w-5" strokeWidth={2.25} />
                ) : (
                  item.num
                )}
              </span>

              <span
                className={`text-lg lg:text-xl xl:text-[22px] leading-snug font-medium ${
                  isDone ? 'text-[#0F766E]' : 'text-[#0F172A]'
                }`}
              >
                {item.text}
              </span>
            </button>
          )
        })}
      </div>
    </SlideFrame>
  )
}
