import { useState } from 'react'
import {
  ArrowRight,
  AlertTriangle,
  Lock,
  Users,
  CreditCard,
  CalendarRange,
  Sparkles,
  LayoutGrid,
  Archive,
  MessageCircle,
  AlertOctagon,
  BarChart3,
  UserCheck,
} from 'lucide-react'
import { SlideFrame } from '../../components/ui/SlideFrame'
import { TechChip } from '../../components/ui/TechChip'

/* ============================================================================
 * A1 — Portada y La Regla de Oro
 * ========================================================================== */
export function SlideA1() {
  const steps = [
    {
      num: '01',
      actor: 'Secretaría',
      text: 'Ingresa al paciente y su plan.',
      highlight: true,
    },
    {
      num: '02',
      actor: 'Especialistas',
      text: 'Agendan sus horas en sus propias pestañas.',
      highlight: false,
    },
    {
      num: '03',
      actor: 'El Sistema',
      text: 'Cruza horarios, detecta choques, muestra disponibilidad y calcula asistencias y pagos.',
      highlight: false,
    },
  ]

  return (
    <SlideFrame
      role="administracion"
      eyebrow="Administración · A1 · Portada"
      title="Guía de Administración: Secretaría y Dirección"
      subtitle="Operación, control de pagos, salas, cierres mensuales y configuración"
    >
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 lg:p-5 xl:p-8">
        <div className="pb-3 lg:pb-4 border-b border-[#E2E8F0]">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3A8A]">
            La Regla de Oro
          </span>
          <p className="font-display font-bold text-2xl lg:text-[26px] xl:text-3xl text-[#0F172A] mt-0.5 leading-tight">
            “Cada dato se escribe una sola vez.”
          </p>
        </div>

        <div className="mt-4 lg:mt-5 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1.3fr] items-stretch gap-3 lg:gap-3.5">
          {steps.map((step, idx) => (
            <div key={step.num} className="contents">
              <div
                className={`rounded-xl border p-4 xl:p-5 flex flex-col justify-between ${
                  step.highlight
                    ? 'bg-[#EFF6FF] border-[#BFDBFE]'
                    : 'bg-[#FAF9F6] border-[#E2E8F0]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-sm font-bold text-[#1E3A8A]">
                    PASO {step.num}
                  </span>
                  {step.highlight && (
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#1E3A8A] text-white">
                      PUNTO DE INICIO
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

      <div className="mt-3.5 lg:mt-4 rounded-xl bg-[#FFF7ED] border border-[#FED7AA] px-5 py-3 lg:py-3.5 flex items-center gap-3.5">
        <AlertTriangle
          className="h-5 w-5 lg:h-6 lg:w-6 text-[#C2410C] shrink-0"
          strokeWidth={1.75}
        />
        <p className="text-base lg:text-lg xl:text-xl font-semibold text-[#9A3412]">
          Nadie escribe en columnas grises o automáticas.
        </p>
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * A2 — Mapa Completo de Pestañas por Rol
 * ========================================================================== */
export function SlideA2() {
  const rows = [
    {
      role: 'Especialistas',
      badge: 'text-[#0F766E] bg-[#F0FDFA] border-[#99F6E4]',
      tabs: ['Solo su propia pestaña (con su nombre)'],
      isCodeTabs: false,
      tasks:
        'Anotan horas, eligen fijo/flexible, marcan asistencia y revisan alertas/pagos.',
    },
    {
      role: 'Secretaría',
      badge: 'text-[#1E3A8A] bg-[#EFF6FF] border-[#BFDBFE]',
      tabs: [
        'NOMINA_PACIENTES',
        'CONTROL_PLANES',
        'NUTRICION_Y_PRACTICA',
        'TALLERES',
        'PANEL_CONTROL',
      ],
      isCodeTabs: true,
      tasks:
        'Registra niños nuevos, actualiza pagos, agenda nutricionista/practicantes, confirma por WhatsApp y ejecuta el cierre mensual.',
    },
    {
      role: 'Dirección',
      badge: 'text-[#1E3A8A] bg-[#EFF6FF] border-[#BFDBFE]',
      tabs: ['PANEL_CONTROL', 'DISTRIBUCIÓN_SALAS', 'CONFIG', 'HISTORIAL_ANUAL'],
      isCodeTabs: true,
      tasks:
        'Supervisa choques activos, disponibilidad de salas, porcentajes de asistencia/cancelación y altas/bajas del equipo.',
    },
    {
      role: 'Uso interno (NO TOCAR)',
      badge: 'text-[#475569] bg-[#F1F5F9] border-[#CBD5E1]',
      tabs: ['CONSOLIDADO_MES', 'PLANTILLA_ESPECIALISTA'],
      isCodeTabs: true,
      locked: true,
      tasks:
        'Motor interno protegido que conecta todas las hojas. No requieren intervención manual.',
    },
  ]

  return (
    <SlideFrame
      role="administracion"
      eyebrow="Administración · A2 · Mapa de pestañas"
      title="¿Quién usa cada pestaña del archivo?"
    >
      <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden">
        <div className="hidden md:grid md:grid-cols-[200px_1.15fr_1.35fr] bg-[#F8FAFC] border-b border-[#E2E8F0] px-5 py-3 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#475569]">
          <div>Rol</div>
          <div>Pestañas asignadas</div>
          <div>Responsabilidad principal</div>
        </div>

        <div className="divide-y divide-[#E2E8F0]">
          {rows.map((row) => (
            <div
              key={row.role}
              className={`px-5 py-4 lg:py-4.5 grid grid-cols-1 md:grid-cols-[200px_1.15fr_1.35fr] items-center gap-3 lg:gap-5 ${
                row.locked ? 'bg-[#F8FAFC]' : 'bg-white'
              }`}
            >
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 font-display font-bold text-sm lg:text-base px-3 py-1 rounded-lg border ${row.badge}`}
                >
                  {row.locked && <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />}
                  {row.role}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {row.isCodeTabs ? (
                  row.tabs.map((tab) => (
                    <TechChip
                      key={tab}
                      tone={row.locked ? 'muted' : 'adm'}
                      className="text-xs lg:text-[13px]"
                    >
                      {tab}
                    </TechChip>
                  ))
                ) : (
                  <span className="text-base lg:text-[17px] font-semibold text-[#0F172A]">
                    {row.tabs[0]}
                  </span>
                )}
              </div>

              <p className="text-base lg:text-[17px] text-[#334155] leading-snug">
                {row.tasks}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * A3 — Gestión de Pacientes y Planes (NOMINA_PACIENTES y CONTROL_PLANES)
 * ========================================================================== */
export function SlideA3() {
  return (
    <SlideFrame
      role="administracion"
      eyebrow="Administración · A3 · Pacientes y pagos"
      title="Base de datos de pacientes y control de pagos"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* NOMINA_PACIENTES */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 lg:p-6 flex flex-col">
          <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-[#E2E8F0]">
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-[#1E3A8A]" strokeWidth={1.75} />
              <TechChip tone="adm" className="text-sm lg:text-base font-semibold">
                NOMINA_PACIENTES
              </TechChip>
            </div>
            <span className="font-mono text-xs text-[#64748B]">Ficha única</span>
          </div>

          <ul className="space-y-3 text-base lg:text-[17px] text-[#334155] leading-snug">
            <li className="flex gap-2.5">
              <span className="text-[#1E3A8A] font-bold">•</span>
              <span>
                Ingreso único por niño con su <strong className="text-[#0F172A]">RUT</strong> (si se repite un RUT, se pinta en <span className="font-semibold text-[#B91C1C]">rojo</span>).
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="text-[#1E3A8A] font-bold">•</span>
              <span>
                Datos de <strong className="text-[#0F172A]">Apoderado Titular</strong>,{' '}
                <strong className="text-[#0F172A]">Segundo Apoderado</strong> con parentesco y teléfonos siempre en formato{' '}
                <TechChip>569XXXXXXXX</TechChip>.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="text-[#1E3A8A] font-bold">•</span>
              <span>
                Columnas <TechChip>Especialista_1</TechChip>,{' '}
                <TechChip>Especialista_2</TechChip> y{' '}
                <TechChip>Especialista_3</TechChip>: al elegirlas aquí, el niño aparece automáticamente en sus listas desplegables.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="text-[#1E3A8A] font-bold">•</span>
              <span>
                <TechChip tone="muted">Resumen_Pago_Mes</TechChip> se actualiza solo.
              </span>
            </li>
          </ul>
        </div>

        {/* CONTROL_PLANES */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 lg:p-6 flex flex-col">
          <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-[#E2E8F0]">
            <div className="flex items-center gap-2.5">
              <CreditCard className="h-5 w-5 text-[#1E3A8A]" strokeWidth={1.75} />
              <TechChip tone="adm" className="text-sm lg:text-base font-semibold">
                CONTROL_PLANES
              </TechChip>
            </div>
            <span className="font-mono text-xs text-[#64748B]">Por especialidad</span>
          </div>

          <ul className="space-y-3 text-base lg:text-[17px] text-[#334155] leading-snug">
            <li className="flex gap-2.5">
              <span className="text-[#1E3A8A] font-bold">•</span>
              <span>
                Planes y pagos por separado para cada especialidad (ej. si un niño toma TO y Fono, tiene <strong className="text-[#0F172A]">dos filas</strong>).
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="text-[#1E3A8A] font-bold">•</span>
              <span>
                Secretaría solo llena: <TechChip>Paciente</TechChip>,{' '}
                <TechChip>Especialidad</TechChip>, <TechChip>Plan</TechChip>,{' '}
                <TechChip>Sesiones del Plan</TechChip> y{' '}
                <TechChip>Estado_Pago</TechChip> (<TechChip tone="green">Pagado</TechChip>,{' '}
                <TechChip tone="orange">Pendiente</TechChip> o{' '}
                <TechChip tone="blue">Parcial</TechChip>).
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="text-[#1E3A8A] font-bold">•</span>
              <span>
                Al cambiar el pago aquí, se actualiza al instante en la pestaña de la especialista y en la Nómina.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="text-[#1E3A8A] font-bold">•</span>
              <span>
                <strong className="text-[#0F172A]">Saldos:</strong> Si sobran sesiones a fin de mes y el estado es{' '}
                <TechChip tone="green">Pagado</TechChip>, pasan a{' '}
                <TechChip tone="adm">Saldo_Reagendable</TechChip> para el mes siguiente.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * A4 — Agendas Especiales y Talleres
 * ========================================================================== */
export function SlideA4() {
  const tallerFields = [
    'Nombre del taller',
    'Fecha',
    'Paciente',
    'Asistencia',
    'Valor',
    'Estado de Pago',
    'Monto Pagado',
  ]

  return (
    <SlideFrame
      role="administracion"
      eyebrow="Administración · A4 · Agendas especiales"
      title="Nutricionista, practicantes y talleres"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 lg:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <CalendarRange className="h-6 w-6 text-[#1E3A8A]" strokeWidth={1.75} />
              <TechChip tone="adm" className="text-base font-semibold">
                NUTRICION_Y_PRACTICA
              </TechChip>
            </div>
            <p className="text-lg lg:text-xl text-[#334155] leading-relaxed">
              Agenda unificada administrada por <strong className="text-[#0F172A]">Secretaría / Dirección</strong> para registrar las horas de Nutricionista y practicantes eventuales.
            </p>
            <p className="mt-4 text-lg lg:text-xl text-[#334155] leading-relaxed">
              Se cruza automáticamente con el resto del centro para <strong className="text-[#0F172A]">evitar choques de sala</strong>.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E2E8F0] font-mono text-xs uppercase tracking-wider text-[#1E3A8A]">
            Conectada en tiempo real con DISTRIBUCIÓN_SALAS y PANEL_CONTROL
          </div>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 lg:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Sparkles className="h-6 w-6 text-[#1E3A8A]" strokeWidth={1.75} />
              <TechChip tone="adm" className="text-base font-semibold">
                TALLERES
              </TechChip>
            </div>
            <p className="text-lg lg:text-xl text-[#334155] leading-relaxed">
              Registro ordenado por sesión para el <strong className="text-[#0F172A]">Taller de Habilidades Sociales</strong> u otros talleres futuros.
            </p>

            <div className="mt-5">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B] mb-2.5">
                Campos que registra:
              </div>
              <div className="flex flex-wrap gap-2">
                {tallerFields.map((field) => (
                  <TechChip key={field} tone="neutral" className="text-sm">
                    {field}
                  </TechChip>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * A5 — Mapa de Salas e Historial
 * ========================================================================== */
export function SlideA5() {
  return (
    <SlideFrame
      role="administracion"
      eyebrow="Administración · A5 · Salas e historial"
      title="Disponibilidad visual y respaldo histórico"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* DISTRIBUCIÓN_SALAS */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 lg:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <LayoutGrid className="h-6 w-6 text-[#1E3A8A]" strokeWidth={1.75} />
                <TechChip tone="adm" className="text-base font-semibold">
                  DISTRIBUCIÓN_SALAS
                </TechChip>
              </div>
              <TechChip tone="neutral" className="text-xs">
                Celda B1 = Fecha
              </TechChip>
            </div>

            <ul className="space-y-3.5 text-lg lg:text-[19px] text-[#334155] leading-snug">
              <li className="flex gap-2.5">
                <span className="text-[#1E3A8A] font-bold">•</span>
                <span>Mapa visual de todas las salas del centro para un día específico.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="text-[#1E3A8A] font-bold">•</span>
                <span>
                  Al abrir el archivo siempre muestra la <strong className="text-[#0F172A]">fecha de hoy</strong>; haz doble clic en la fecha (celda <TechChip>B1</TechChip>) para consultar cualquier otro día.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="text-[#1E3A8A] font-bold">•</span>
                <span>
                  Si dos personas coinciden en la misma sala sin ser dupla, la celda se pinta en{' '}
                  <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] font-bold text-base">
                    rojo
                  </span>
                  .
                </span>
              </li>
            </ul>
          </div>

          {/* Mini visualización de celda roja */}
          <div className="mt-5 grid grid-cols-3 gap-2 font-mono text-xs">
            <div className="rounded-lg border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-[#475569]">
              Sala 1 · Libre
            </div>
            <div className="rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-2 text-[#15803D] font-semibold">
              Sala 2 · Ocupada
            </div>
            <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[#B91C1C] font-bold">
              Sala 3 · CHOQUE
            </div>
          </div>
        </div>

        {/* HISTORIAL_ANUAL */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 lg:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Archive className="h-6 w-6 text-[#1E3A8A]" strokeWidth={1.75} />
              <TechChip tone="adm" className="text-base font-semibold">
                HISTORIAL_ANUAL
              </TechChip>
            </div>

            <ul className="space-y-4 text-lg lg:text-[19px] text-[#334155] leading-snug">
              <li className="flex gap-2.5">
                <span className="text-[#1E3A8A] font-bold">•</span>
                <span>
                  Guarda automáticamente las citas cerradas de los{' '}
                  <strong className="text-[#0F172A]">últimos 3 meses</strong> para consulta rápida dentro del archivo.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="text-[#1E3A8A] font-bold">•</span>
                <span>
                  Los meses más antiguos quedan respaldados de forma permanente en{' '}
                  <strong className="text-[#0F172A]">Google Drive</strong>.
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-6 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] p-4 flex items-center justify-between gap-4">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
                En la planilla
              </div>
              <div className="font-display font-bold text-lg text-[#0F172A]">
                Últimos 3 meses
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-[#1E3A8A] shrink-0" strokeWidth={1.75} />
            <div className="text-right">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
                Respaldo permanente
              </div>
              <div className="font-display font-bold text-lg text-[#0F172A]">
                Google Drive
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * A6 — Tablero Ejecutivo (PANEL_CONTROL) — Diagrama Interactivo de 4 Zonas
 * ========================================================================== */
type PanelZone = 'top' | 'center' | 'bottom-left' | 'bottom-right'

export function SlideA6() {
  const [activeZone, setActiveZone] = useState<PanelZone>('bottom-right')

  const zoneMeta: Record<
    PanelZone,
    { label: string; title: string; detail: string }
  > = {
    top: {
      label: 'Zona Superior',
      title: 'Indicadores Globales',
      detail:
        'Alertas, citas activas, asistencias, % de cancelaciones y duplas.',
    },
    center: {
      label: 'Zona Central',
      title: 'Resumen detallado por profesional',
      detail:
        'Consolida el estado mensual de agenda, asistencias y cancelaciones de cada integrante del equipo.',
    },
    'bottom-left': {
      label: 'Abajo Izquierda',
      title: 'Detalle de choques activos',
      detail:
        'Lista inmediata de conflictos de sala o paciente para coordinar cambios sin buscar pestaña por pestaña.',
    },
    'bottom-right': {
      label: 'Abajo Derecha',
      title: 'Agenda del Día + WhatsApp',
      detail:
        'Incluye los botones Confirmar y Avisar 30m. Al hacer clic, se abre el WhatsApp Business iniciado en ese computador o celular con el mensaje ya redactado; Secretaría solo presiona Enviar.',
    },
  }

  return (
    <SlideFrame
      role="administracion"
      eyebrow="Administración · A6 · Tablero ejecutivo"
      title={
        <>
          <TechChip tone="adm" className="text-[0.65em] align-middle mr-2">
            PANEL_CONTROL
          </TechChip>
          Las 4 zonas del tablero
        </>
      }
      subtitle="Haz clic en cada zona del mapa para inspeccionar su función durante la capacitación."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Diagrama geométrico exacto de las 4 zonas */}
        <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-2xl p-4 lg:p-5 flex flex-col gap-3">
          {/* ZONA SUPERIOR */}
          <button
            type="button"
            onClick={() => setActiveZone('top')}
            className={`w-full text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
              activeZone === 'top'
                ? 'bg-[#EFF6FF] border-[#1E3A8A] ring-2 ring-[#1E3A8A]/15'
                : 'bg-[#FAF9F6] border-[#E2E8F0] hover:border-[#CBD5E1]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1E3A8A] flex items-center gap-1.5">
                <BarChart3 className="h-4 w-4" strokeWidth={1.75} />
                1 · Zona Superior — Indicadores Globales
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'Alertas',
                'Citas activas',
                'Asistencias',
                '% Cancelaciones',
                'Duplas',
              ].map((kpi) => (
                <span
                  key={kpi}
                  className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-white border border-[#E2E8F0] text-[#0F172A]"
                >
                  {kpi}
                </span>
              ))}
            </div>
          </button>

          {/* ZONA CENTRAL */}
          <button
            type="button"
            onClick={() => setActiveZone('center')}
            className={`w-full text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
              activeZone === 'center'
                ? 'bg-[#EFF6FF] border-[#1E3A8A] ring-2 ring-[#1E3A8A]/15'
                : 'bg-[#FAF9F6] border-[#E2E8F0] hover:border-[#CBD5E1]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1E3A8A] flex items-center gap-1.5">
                <UserCheck className="h-4 w-4" strokeWidth={1.75} />
                2 · Zona Central — Resumen detallado por profesional
              </span>
              <span className="font-mono text-xs text-[#64748B]">
                Tabla por especialista
              </span>
            </div>
          </button>

          {/* FILA INFERIOR: ABAJO IZQUIERDA + ABAJO DERECHA */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
            <button
              type="button"
              onClick={() => setActiveZone('bottom-left')}
              className={`text-left rounded-xl border p-4 transition-colors cursor-pointer flex flex-col justify-between ${
                activeZone === 'bottom-left'
                  ? 'bg-[#FEF2F2] border-[#B91C1C] ring-2 ring-[#B91C1C]/15'
                  : 'bg-[#FAF9F6] border-[#E2E8F0] hover:border-[#CBD5E1]'
              }`}
            >
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#B91C1C] flex items-center gap-1.5">
                  <AlertOctagon className="h-4 w-4" strokeWidth={1.75} />
                  3 · Abajo Izquierda
                </span>
                <div className="font-display font-bold text-lg text-[#0F172A] mt-1.5">
                  Detalle de choques activos
                </div>
              </div>
              <p className="text-sm text-[#475569] mt-2">
                Conflictos de sala o paciente visibles al instante.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveZone('bottom-right')}
              className={`text-left rounded-xl border p-4 transition-colors cursor-pointer flex flex-col justify-between ${
                activeZone === 'bottom-right'
                  ? 'bg-[#F0FDF4] border-[#15803D] ring-2 ring-[#15803D]/15'
                  : 'bg-[#FAF9F6] border-[#E2E8F0] hover:border-[#CBD5E1]'
              }`}
            >
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#15803D] flex items-center gap-1.5">
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                  4 · Abajo Derecha
                </span>
                <div className="font-display font-bold text-lg text-[#0F172A] mt-1.5">
                  Agenda del Día + WhatsApp
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-[#15803D] text-white">
                  Confirmar
                </span>
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-[#15803D] text-white">
                  Avisar 30m
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Panel de detalle de la zona seleccionada */}
        <div className="lg:col-span-4 bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-5 lg:p-6 flex flex-col justify-between">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1E3A8A]">
              {zoneMeta[activeZone].label}
            </span>
            <h2 className="font-display font-bold text-2xl text-[#0F172A] mt-1.5 leading-tight">
              {zoneMeta[activeZone].title}
            </h2>
            <p className="mt-3.5 text-base lg:text-lg text-[#334155] leading-relaxed">
              {activeZone === 'bottom-right' ? (
                <>
                  Incluye los botones <TechChip tone="green">Confirmar</TechChip> y{' '}
                  <TechChip tone="green">Avisar 30m</TechChip>. Al hacer clic, se abre el{' '}
                  <strong className="text-[#0F172A]">WhatsApp Business</strong> iniciado en ese computador o celular con el mensaje ya redactado; Secretaría solo presiona{' '}
                  <strong className="text-[#0F172A]">Enviar</strong>.
                </>
              ) : (
                zoneMeta[activeZone].detail
              )}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#BFDBFE] text-xs font-mono text-[#1E3A8A]">
            Vista interactiva · 4 zonas de PANEL_CONTROL
          </div>
        </div>
      </div>
    </SlideFrame>
  )
}
