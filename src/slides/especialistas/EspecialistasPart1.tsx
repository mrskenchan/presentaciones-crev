import { useState } from 'react'
import {
  ArrowRight,
  AlertTriangle,
  Smartphone,
  CalendarCheck,
  Lock,
  BarChart3,
  ChevronDown,
  CheckCircle2,
  Users,
  Ban,
  AlertOctagon,
  Clock,
  Layers,
  PencilLine,
  ShieldAlert,
} from 'lucide-react'
import { SlideFrame } from '../../components/ui/SlideFrame'
import { TechChip } from '../../components/ui/TechChip'

/* ============================================================================
 * E1 — Portada y La Regla de Oro
 * ========================================================================== */
export function SlideE1() {
  const steps = [
    {
      num: '01',
      actor: 'Secretaría',
      text: 'Ingresa al paciente y su plan.',
    },
    {
      num: '02',
      actor: 'Cada Especialista',
      text: 'Anota sus citas en su propia pestaña.',
    },
    {
      num: '03',
      actor: 'El Sistema',
      text: 'Cruza horarios automáticamente, avisa choques de sala, muestra salas libres y calcula asistencias y pagos.',
    },
  ]

  return (
    <SlideFrame
      role="especialistas"
      eyebrow="Especialistas · E1 · Portada"
      title="Guía Práctica para Especialistas"
      subtitle="Sistema de Gestión de Horas · Uso en celular y computador"
    >
      {/* Bloque destacado: La Regla de Oro */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 lg:p-5 xl:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 lg:pb-4 border-b border-[#E2E8F0]">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              La Regla de Oro
            </span>
            <p className="font-display font-bold text-2xl lg:text-[26px] xl:text-3xl text-[#0F172A] mt-0.5 leading-tight">
              “En esta planilla cada dato se escribe una sola vez.”
            </p>
          </div>
        </div>

        {/* Flujo horizontal en 3 pasos grandes */}
        <div className="mt-4 lg:mt-5 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1.25fr] items-stretch gap-3 lg:gap-3.5">
          {steps.map((step, idx) => (
            <div key={step.num} className="contents">
              <div
                className={`rounded-xl border p-4 xl:p-5 flex flex-col justify-between ${
                  idx === 1
                    ? 'bg-[#F0FDFA] border-[#99F6E4]'
                    : 'bg-[#FAF9F6] border-[#E2E8F0]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-sm font-bold text-[#0F766E]">
                    PASO {step.num}
                  </span>
                  {idx === 1 && (
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#0F766E] text-white">
                      TU ROL
                    </span>
                  )}
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl xl:text-2xl text-[#0F172A]">
                    {step.actor}
                  </h2>
                  <p className="mt-1 text-base lg:text-[16px] xl:text-lg text-[#475569] leading-snug">
                    {step.text}
                  </p>
                </div>
              </div>

              {idx < steps.length - 1 && (
                <div
                  className="hidden lg:flex items-center justify-center text-[#94A3B8]"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-6 w-6" strokeWidth={1.75} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Advertencia clave en banner limpio */}
      <div className="mt-3.5 lg:mt-4 rounded-xl bg-[#FFF7ED] border border-[#FED7AA] px-5 py-3 lg:py-3.5 flex items-center gap-3.5">
        <AlertTriangle
          className="h-5 w-5 lg:h-6 lg:w-6 text-[#C2410C] shrink-0"
          strokeWidth={1.75}
        />
        <p className="text-base lg:text-lg xl:text-xl font-semibold text-[#9A3412]">
          Regla crítica: Nadie debe escribir en las columnas grises o automáticas.
        </p>
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * E2 — Tu Espacio de Trabajo (Mapa Rápido)
 * ========================================================================== */
export function SlideE2() {
  const [selectedTab, setSelectedTab] = useState<'propia' | 'consolidado' | 'plantilla'>('propia')

  const tabInfo = {
    propia: {
      title: 'Tu Pestaña (con tu nombre)',
      status: 'Editable por ti',
      tone: 'bg-[#F0FDFA] border-[#99F6E4] text-[#0F766E]',
      desc: 'Aquí anotas tus horas diarias desde la fila 4, actualizas estados y revisas alertas en vivo.',
    },
    consolidado: {
      title: 'CONSOLIDADO_MES',
      status: 'Motor interno protegido · No tocar',
      tone: 'bg-[#F1F5F9] border-[#CBD5E1] text-[#475569]',
      desc: 'Reúne automáticamente todas las agendas del centro para detectar choques de sala y horario.',
    },
    plantilla: {
      title: 'PLANTILLA_ESPECIALISTA',
      status: 'Motor interno protegido · No tocar',
      tone: 'bg-[#F1F5F9] border-[#CBD5E1] text-[#475569]',
      desc: 'Plantilla base protegida que usa el sistema cuando se integra una nueva profesional.',
    },
  }

  return (
    <SlideFrame
      role="especialistas"
      eyebrow="Especialistas · E2 · Mapa rápido"
      title="¿Dónde trabajas cada día?"
    >
      {/* Simulador minimalista de pestañas inferiores de Google Sheets */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden mb-3 xl:mb-6">
        <div className="px-5 py-2 lg:py-2.5 bg-[#FAF9F6] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#475569]">
            Simulación de pestañas inferiores · Google Sheets (haz clic para inspeccionar)
          </span>
          <span
            className={`font-mono text-xs font-semibold px-2.5 py-0.5 rounded-md border ${tabInfo[selectedTab].tone}`}
          >
            {tabInfo[selectedTab].status}
          </span>
        </div>

        {/* Vista previa contextual */}
        <div className="px-5 py-2.5 xl:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="font-display font-bold text-lg xl:text-xl text-[#0F172A]">
              {tabInfo[selectedTab].title}
            </div>
            <p className="text-base xl:text-[17px] text-[#475569] mt-0.5">
              {tabInfo[selectedTab].desc}
            </p>
          </div>
          {selectedTab === 'propia' && (
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {['Agendadas', 'Asistió', 'Canceló / No asistió', 'Citas Pagadas'].map(
                (kpi) => (
                  <span
                    key={kpi}
                    className="font-mono text-xs font-medium px-2.5 py-1 rounded-md bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]"
                  >
                    {kpi}
                  </span>
                ),
              )}
            </div>
          )}
        </div>

        {/* Barra de pestañas inferior tipo Sheets */}
        <div className="bg-[#F1F5F9] border-t border-[#E2E8F0] px-4 pt-1.5 flex items-end gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setSelectedTab('propia')}
            className={`px-4 py-2 rounded-t-lg text-sm lg:text-base font-bold border-x border-t transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              selectedTab === 'propia'
                ? 'bg-white text-[#0F766E] border-[#CBD5E1] -mb-px'
                : 'bg-[#E2E8F0]/70 text-[#0F766E] border-transparent hover:bg-white/80'
            }`}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#0F766E]" />
            Tu Pestaña (con tu nombre)
          </button>

          <button
            type="button"
            onClick={() => setSelectedTab('consolidado')}
            className={`px-4 py-1.5 rounded-t-lg font-mono text-xs lg:text-sm font-medium border-x border-t transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              selectedTab === 'consolidado'
                ? 'bg-white text-[#475569] border-[#CBD5E1] -mb-px'
                : 'bg-[#E2E8F0]/60 text-[#64748B] border-transparent hover:bg-[#E2E8F0]'
            }`}
          >
            <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />
            CONSOLIDADO_MES
          </button>

          <button
            type="button"
            onClick={() => setSelectedTab('plantilla')}
            className={`px-4 py-1.5 rounded-t-lg font-mono text-xs lg:text-sm font-medium border-x border-t transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              selectedTab === 'plantilla'
                ? 'bg-white text-[#475569] border-[#CBD5E1] -mb-px'
                : 'bg-[#E2E8F0]/60 text-[#64748B] border-transparent hover:bg-[#E2E8F0]'
            }`}
          >
            <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />
            PLANTILLA_ESPECIALISTA
          </button>
        </div>
      </div>

      {/* 3 puntos clave grandes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 xl:p-5 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <Smartphone className="h-5 w-5 shrink-0" strokeWidth={1.75} />
            <h2 className="font-display font-bold text-lg xl:text-xl text-[#0F172A]">
              Acceso
            </h2>
          </div>
          <p className="text-base xl:text-lg text-[#475569] leading-snug">
            Desde la app <strong className="text-[#0F172A]">Hojas de Cálculo de Google</strong> en tu celular o desde el navegador en un computador.
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 xl:p-5 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <CalendarCheck className="h-5 w-5 shrink-0" strokeWidth={1.75} />
            <h2 className="font-display font-bold text-lg xl:text-xl text-[#0F172A]">
              Tu tarea diaria
            </h2>
          </div>
          <p className="text-base xl:text-lg text-[#475569] leading-snug">
            Anotar tus horas, elegir si son fijas o flexibles, marcar asistencia y revisar alertas de choque o estado de pago de tus pacientes.
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 xl:p-5 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <BarChart3 className="h-5 w-5 shrink-0" strokeWidth={1.75} />
            <h2 className="font-display font-bold text-lg xl:text-xl text-[#0F172A]">
              Mini-resumen superior automático
            </h2>
          </div>
          <p className="text-base xl:text-lg text-[#475569] leading-snug">
            En la parte superior de tu hoja verás en tiempo real tus totales del mes:{' '}
            <TechChip tone="esp">Agendadas</TechChip>,{' '}
            <TechChip tone="green">Asistió</TechChip>,{' '}
            <TechChip tone="muted">Canceló / No asistió</TechChip> y{' '}
            <TechChip tone="adm">Citas Pagadas</TechChip>.
          </p>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * E3 — Cómo Registrar una Cita (Parte 1: Datos de la Sesión)
 * ========================================================================== */
export function SlideE3() {
  const [activeCol, setActiveCol] = useState<number>(0)

  const columns = [
    {
      num: '1',
      header: 'Fecha',
      sample: '15/04/2026',
      control: 'Calendario',
      desc: 'Haz doble clic (o toca la celda en celular) para abrir el calendario y elegir el día.',
    },
    {
      num: '2',
      header: 'Hora y Sala',
      sample: '10:00 · Sala 2',
      control: 'Lista desplegable',
      desc: 'Elige siempre desde la lista desplegable. Nunca escribas horarios a mano.',
      highlight: 'Nunca escribas horarios a mano.',
    },
    {
      num: '3',
      header: 'Paciente',
      sample: 'Sofía M. (Activo)',
      control: 'Tus pacientes activos',
      desc: 'Al abrir la lista desplegable, solo verás a tus propios pacientes activos (asignados a ti en la nómina).',
    },
    {
      num: '4',
      header: 'Modalidad',
      sample: 'Individual',
      control: '5 opciones fijas',
      desc: 'Elige Individual, Dupla, Evaluación, Taller o Administrativo.',
      options: ['Individual', 'Dupla', 'Evaluación', 'Taller', 'Administrativo'],
    },
  ]

  return (
    <SlideFrame
      role="especialistas"
      eyebrow="Especialistas · E3 · Registro (1/2)"
      title="Registrar una cita (desde la fila 4 hacia abajo)"
      subtitle="Completa las primeras 4 columnas editables usando siempre los selectores de cada celda."
    >
      {/* Simulación visual de fila 4 en la planilla */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden mb-5">
        <div className="grid grid-cols-[56px_repeat(4,1fr)] bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs font-mono font-semibold text-[#475569]">
          <div className="px-3 py-2.5 border-r border-[#E2E8F0] text-center">Fila</div>
          {columns.map((col, idx) => (
            <button
              key={col.header}
              type="button"
              onClick={() => setActiveCol(idx)}
              className={`px-3.5 py-2.5 text-left border-r last:border-r-0 border-[#E2E8F0] transition-colors cursor-pointer ${
                activeCol === idx
                  ? 'bg-[#0F766E] text-white'
                  : 'hover:bg-[#F0FDFA] text-[#0F172A]'
              }`}
            >
              {col.header}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-[56px_repeat(4,1fr)] text-sm lg:text-base">
          <div className="px-3 py-3.5 border-r border-[#E2E8F0] bg-[#F8FAFC] font-mono font-bold text-[#0F766E] text-center">
            4
          </div>
          {columns.map((col, idx) => (
            <button
              key={col.header}
              type="button"
              onClick={() => setActiveCol(idx)}
              className={`px-3.5 py-3.5 text-left border-r last:border-r-0 border-[#E2E8F0] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                activeCol === idx ? 'bg-[#F0FDFA] ring-2 ring-inset ring-[#0F766E]' : 'bg-white hover:bg-[#FAF9F6]'
              }`}
            >
              <span className="font-medium text-[#0F172A] truncate">{col.sample}</span>
              <ChevronDown className="h-4 w-4 text-[#64748B] shrink-0" strokeWidth={1.75} />
            </button>
          ))}
        </div>
      </div>

      {/* 4 tarjetas grandes con detalle de cada columna */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((col, idx) => {
          const isSelected = activeCol === idx
          return (
            <button
              key={col.num}
              type="button"
              onClick={() => setActiveCol(idx)}
              className={`text-left rounded-2xl border p-4 lg:p-5 transition-colors cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#F0FDFA] border-[#0F766E]'
                  : 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-mono text-sm font-bold text-[#0F766E]">
                    0{col.num}
                  </span>
                  <span className="font-mono text-xs text-[#64748B]">
                    {col.control}
                  </span>
                </div>

                <div className="mb-2.5">
                  {col.header === 'Hora y Sala' ? (
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <TechChip tone="esp">Hora</TechChip>
                      <span className="text-sm text-[#475569] font-medium">y</span>
                      <TechChip tone="esp">Sala</TechChip>
                    </div>
                  ) : (
                    <TechChip tone="esp" className="text-sm lg:text-base">
                      {col.header}
                    </TechChip>
                  )}
                </div>

                <p className="text-base lg:text-[17px] text-[#334155] leading-snug">
                  {col.highlight ? (
                    <>
                      Elige siempre desde la lista desplegable.{' '}
                      <strong className="text-[#0F172A]">{col.highlight}</strong>
                    </>
                  ) : col.options ? (
                    <>Elige una de estas opciones:</>
                  ) : (
                    col.desc
                  )}
                </p>

                {col.options && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {col.options.map((opt) => (
                      <TechChip key={opt} tone="neutral" className="text-xs">
                        {opt}
                      </TechChip>
                    ))}
                  </div>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * E4 — Cómo Registrar una Cita (Parte 2: Agenda, Estado y Columnas Automáticas)
 * ========================================================================== */
export function SlideE4() {
  return (
    <SlideFrame
      role="especialistas"
      eyebrow="Especialistas · E4 · Registro (2/2)"
      title="Control de agenda y columnas que se llenan solas"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 xl:gap-5 items-stretch">
        {/* Columna Izquierda: Editables */}
        <div className="lg:col-span-7 bg-white border border-[#99F6E4] rounded-2xl p-4 lg:p-5 xl:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <PencilLine className="h-5 w-5 text-[#0F766E]" strokeWidth={1.75} />
                <h2 className="font-display font-bold text-xl xl:text-2xl text-[#0F172A]">
                  Tú completas
                </h2>
              </div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]">
                Columnas editables
              </span>
            </div>

            <div className="space-y-2.5 xl:space-y-4">
              <div>
                <div className="mb-0.5">
                  <TechChip tone="esp">Tipo_Agenda</TechChip>
                </div>
                <p className="text-[15px] lg:text-[15.5px] xl:text-lg text-[#334155] leading-snug">
                  Marca <TechChip>Fijo</TechChip> si el niño repite ese mismo día y hora todos los meses (al cerrar el mes se mantienen automáticamente), o <TechChip>Flexible</TechChip> si es una hora puntual (al cerrar el mes se borran).
                </p>
              </div>

              <div className="pt-2 border-t border-[#F1F5F9]">
                <div className="mb-0.5">
                  <TechChip tone="esp">Estado</TechChip>
                </div>
                <p className="text-[15px] lg:text-[15.5px] xl:text-lg text-[#334155] leading-snug">
                  Empieza en <TechChip>Agendada</TechChip>. Luego actualízalo a{' '}
                  <TechChip tone="green">Asistió</TechChip>,{' '}
                  <TechChip tone="muted">Canceló</TechChip> (con aviso),{' '}
                  <TechChip tone="blue">Reagendada</TechChip> o{' '}
                  <TechChip tone="red">No asistió</TechChip> (sin aviso).
                </p>
              </div>

              <div className="pt-2 border-t border-[#F1F5F9]">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <TechChip tone="esp">Aviso_Correo</TechChip>
                  <span className="text-sm text-[#475569]">y</span>
                  <TechChip tone="esp">Notas</TechChip>
                </div>
                <p className="text-[15px] lg:text-[15.5px] xl:text-lg text-[#334155] leading-snug">
                  Secretaría marca <TechChip>Pendiente</TechChip> en <TechChip>Aviso_Correo</TechChip> cuando quiere enviarte confirmación por email. En <TechChip>Notas</TechChip> puedes escribir comentarios breves de la sesión.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Automáticas / Bloqueadas */}
        <div className="lg:col-span-5 bg-[#F1F5F9] border border-[#CBD5E1] rounded-2xl p-3.5 lg:p-4 xl:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-[#CBD5E1]">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 xl:h-5 xl:w-5 text-[#475569]" strokeWidth={1.75} />
                <h2 className="font-display font-bold text-lg xl:text-2xl text-[#0F172A]">
                  NO SE ESCRIBEN
                </h2>
              </div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#E2E8F0] text-[#475569] border border-[#CBD5E1]">
                Columnas grises
              </span>
            </div>

            <div className="space-y-1.5 xl:space-y-2.5 mb-2">
              {[
                {
                  name: 'Alerta_Auto',
                  hint: 'Detecta choques de sala, horario o +2 citas al día.',
                },
                {
                  name: 'Pago_Mes_Auto',
                  hint: 'Muestra si el niño está al día con el pago de tu especialidad.',
                },
                {
                  name: 'Sesiones_Plan_Auto',
                  hint: 'Indica cuántas sesiones lleva agendadas y asistidas de su plan.',
                },
              ].map((col) => (
                <div
                  key={col.name}
                  className="bg-white/85 border border-[#CBD5E1] rounded-xl px-3 py-1.5 xl:px-3.5 xl:py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <TechChip tone="muted">{col.name}</TechChip>
                    <Lock className="h-3.5 w-3.5 text-[#94A3B8]" strokeWidth={1.75} />
                  </div>
                  <p className="mt-0.5 text-sm lg:text-[14.5px] xl:text-base text-[#475569] leading-snug">
                    {col.hint}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-white border border-[#CBD5E1] px-3 py-1.5 xl:py-2.5 flex items-start gap-2">
            <ShieldAlert
              className="h-4 w-4 text-[#475569] shrink-0 mt-0.5"
              strokeWidth={1.75}
            />
            <p className="text-sm lg:text-[15px] text-[#334155] leading-snug">
              Se llenan solas al instante. Si escribes encima, romperás las fórmulas automáticas.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * E5 — Semáforo de Alertas (Alerta_Auto)
 * ========================================================================== */
export function SlideE5() {
  const [focusedBadge, setFocusedBadge] = useState<string | null>(null)

  const alerts = [
    {
      badge: '✔ OK',
      group: 'Sin conflicto',
      bg: 'bg-[#F0FDF4]',
      border: 'border-[#BBF7D0]',
      pillBg: 'bg-[#15803D]',
      icon: CheckCircle2,
      iconColor: 'text-[#15803D]',
      desc: 'Todo en orden. La sala y el niño están libres en ese horario.',
    },
    {
      badge: 'DUPLA',
      group: 'Sin conflicto',
      bg: 'bg-[#EFF6FF]',
      border: 'border-[#BFDBFE]',
      pillBg: 'bg-[#1D4ED8]',
      icon: Users,
      iconColor: 'text-[#1D4ED8]',
      desc: 'Atención conjunta de dos profesionales. El sistema permite compartir sala y paciente sin marcar error.',
    },
    {
      badge: 'INACTIVA',
      group: 'Sin conflicto',
      bg: 'bg-[#F8FAFC]',
      border: 'border-[#CBD5E1]',
      pillBg: 'bg-[#64748B]',
      icon: Ban,
      iconColor: 'text-[#64748B]',
      desc: 'La cita fue marcada como Canceló. La sala queda libre al instante para otra colega y la sesión no se descuenta del plan.',
    },
    {
      badge: 'CHOQUE SALA',
      group: 'Conflicto',
      bg: 'bg-[#FEF2F2]',
      border: 'border-[#FECACA]',
      pillBg: 'bg-[#B91C1C]',
      icon: AlertOctagon,
      iconColor: 'text-[#B91C1C]',
      desc: 'Otra profesional (o practicante/nutricionista) ya reservó esa misma sala ese día y hora. Coordina un cambio de sala u horario.',
    },
    {
      badge: 'MISMA HORA NIÑO',
      group: 'Conflicto',
      bg: 'bg-[#FEF2F2]',
      border: 'border-[#FECACA]',
      pillBg: 'bg-[#B91C1C]',
      icon: Clock,
      iconColor: 'text-[#B91C1C]',
      desc: 'Ese mismo paciente ya tiene otra sesión agendada exactamente a la misma hora con otra profesional.',
    },
    {
      badge: '+2 CITAS HOY',
      group: 'Advertencia',
      bg: 'bg-[#FFF7ED]',
      border: 'border-[#FED7AA]',
      pillBg: 'bg-[#C2410C]',
      icon: Layers,
      iconColor: 'text-[#C2410C]',
      desc: 'El niño ya supera 2 sesiones en el mismo día (el centro permite hasta 2 especialistas distintas el mismo día). Revisa si corresponde reagendar.',
    },
  ]

  return (
    <SlideFrame
      role="especialistas"
      eyebrow="Especialistas · E5 · Semáforo de alertas · Alerta_Auto"
      title="¿Qué significan las alertas de colores?"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 xl:gap-5">
        {alerts.map((item) => {
          const Icon = item.icon
          const isFocused = focusedBadge === item.badge
          const isDimmed = focusedBadge !== null && !isFocused

          return (
            <button
              key={item.badge}
              type="button"
              onClick={() =>
                setFocusedBadge((prev) => (prev === item.badge ? null : item.badge))
              }
              className={`text-left rounded-2xl border p-3.5 xl:p-5 transition-all cursor-pointer flex flex-col justify-between ${
                isFocused
                  ? `${item.bg} ${item.border} ring-2 ring-[#0F172A]/15`
                  : 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
              } ${isDimmed ? 'opacity-55' : 'opacity-100'}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`font-mono text-sm xl:text-base font-bold px-2.5 py-0.5 rounded-lg text-white ${item.pillBg}`}
                  >
                    {item.badge}
                  </span>
                  <Icon className={`h-4 w-4 xl:h-5 xl:w-5 ${item.iconColor}`} strokeWidth={1.75} />
                </div>
                <p className="text-[15px] lg:text-[15.5px] xl:text-[17px] text-[#334155] leading-snug">
                  {item.desc}
                </p>
              </div>
              <div className="mt-1.5 pt-1.5 border-t border-[#F1F5F9] font-mono text-xs uppercase tracking-wider text-[#64748B]">
                {item.group}
              </div>
            </button>
          )
        })}
      </div>
    </SlideFrame>
  )
}
