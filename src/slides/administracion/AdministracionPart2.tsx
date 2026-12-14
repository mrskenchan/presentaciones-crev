import {
  HelpCircle,
  ArrowRight,
  UserPlus,
  UserMinus,
  DoorOpen,
  ListChecks,
  SlidersHorizontal,
  Mail,
  Info,
} from 'lucide-react'
import { SlideFrame } from '../../components/ui/SlideFrame'
import { TechChip } from '../../components/ui/TechChip'

/* ============================================================================
 * A7 — Menú Gestión Creciendo (Botones 1 al 4)
 * ========================================================================== */
export function SlideA7() {
  const buttons = [
    {
      num: '1',
      title: 'Sincronizar Equipo y Conectar Todo',
      desc: (
        <>
          Úsalo cada vez que agregues una especialista nueva, desactives a alguien o agregues una sala en{' '}
          <TechChip tone="adm">CONFIG</TechChip>. Crea pestañas nuevas, oculta inactivas, actualiza permisos y reconecta todo el sistema.
        </>
      ),
    },
    {
      num: '2',
      title: 'Restablecer Fechas a Hoy',
      desc: (
        <>
          Devuelve instantáneamente los selectores de fecha de{' '}
          <TechChip tone="adm">DISTRIBUCIÓN_SALAS</TechChip> y{' '}
          <TechChip tone="adm">PANEL_CONTROL</TechChip> al día actual.
        </>
      ),
    },
    {
      num: '3',
      title: 'Reparar Calendarios y Agenda WhatsApp',
      desc: (
        <>
          Mantenimiento por si alguien borró por error el calendario o las fórmulas de los botones de WhatsApp en{' '}
          <TechChip tone="adm">PANEL_CONTROL</TechChip>. Los reconstruye en un clic.
        </>
      ),
    },
    {
      num: '4',
      title: 'Enviar Avisos de Hora por Correo',
      desc: (
        <>
          Revisa todas las citas marcadas como <TechChip>Pendiente</TechChip> en{' '}
          <TechChip>Aviso_Correo</TechChip>, envía un email automático a la especialista con los datos de la nueva hora y cambia la celda a{' '}
          <TechChip tone="green">Enviado</TechChip>.
        </>
      ),
    },
  ]

  return (
    <SlideFrame
      role="administracion"
      eyebrow="Administración · A7 · Menú automatizado (1/2)"
      title={
        <>
          Menú <TechChip tone="adm" className="text-[0.65em] align-middle">Gestión Creciendo</TechChip> (1/2)
        </>
      }
      subtitle="Barra superior del archivo, a la derecha de Ayuda (visible desde computador · uso exclusivo Dirección y Secretaría)."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {buttons.map((btn) => (
          <div
            key={btn.num}
            className="bg-white border border-[#E2E8F0] rounded-2xl p-5 flex items-start gap-4"
          >
            <span className="h-10 w-10 rounded-xl bg-[#1E3A8A] text-white font-mono font-bold text-lg flex items-center justify-center shrink-0">
              {btn.num}
            </span>
            <div>
              <h2 className="font-display font-bold text-lg lg:text-xl text-[#0F172A] leading-snug">
                {btn.num}. {btn.title}
              </h2>
              <p className="mt-1.5 text-base lg:text-[17px] text-[#334155] leading-snug">
                {btn.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * A8 — Menú Gestión Creciendo (Botones 5 al 8)
 * ========================================================================== */
export function SlideA8() {
  const cierreActions = [
    'Guarda copia congelada completa en Google Drive',
    'Archiva el mes en HISTORIAL_ANUAL',
    'Traspasa saldos pagados al mes siguiente',
    'Reinicia pagos a Pendiente',
    'Borra citas Flexibles',
    'Avanza citas Fijas 28 días para iniciar el nuevo mes',
  ]

  return (
    <SlideFrame
      role="administracion"
      eyebrow="Administración · A8 · Menú automatizado (2/2)"
      title={
        <>
          Menú <TechChip tone="adm" className="text-[0.65em] align-middle">Gestión Creciendo</TechChip> (2/2)
        </>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Botón 6 destacado */}
        <div className="lg:col-span-7 bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-start gap-3.5">
              <span className="h-10 w-10 rounded-xl bg-[#1E3A8A] text-white font-mono font-bold text-lg flex items-center justify-center shrink-0">
                6
              </span>
              <div>
                <h2 className="font-display font-bold text-xl lg:text-2xl text-[#0F172A] leading-snug">
                  6. Cerrar Mes (Respaldar y Avanzar Fijos)
                </h2>
                <p className="text-base text-[#1E3A8A] font-semibold mt-0.5">
                  Se presiona una vez al final de cada mes · 6 acciones automáticas:
                </p>
              </div>
            </div>

            <ol className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {cierreActions.map((act, i) => (
                <li
                  key={act}
                  className="bg-white border border-[#BFDBFE] rounded-xl px-3.5 py-2.5 flex items-start gap-2.5 text-sm lg:text-base text-[#0F172A] leading-snug"
                >
                  <span className="font-mono font-bold text-[#1E3A8A] shrink-0">
                    0{i + 1}
                  </span>
                  <span>{act}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Botones 5, 7 y 8 */}
        <div className="lg:col-span-5 flex flex-col gap-3.5 justify-between">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 flex items-start gap-3.5">
            <span className="h-9 w-9 rounded-lg bg-[#1E3A8A] text-white font-mono font-bold text-base flex items-center justify-center shrink-0">
              5
            </span>
            <div>
              <h2 className="font-display font-bold text-lg text-[#0F172A] leading-snug">
                5. Revisar Choques y Notificar Ahora
              </h2>
              <p className="mt-1 text-base text-[#334155] leading-snug">
                Revisa si existen alertas rojas o naranjas activas y envía un correo resumen inmediato a Dirección y Secretaría.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 flex items-start gap-3.5">
            <span className="h-9 w-9 rounded-lg bg-[#1E3A8A] text-white font-mono font-bold text-base flex items-center justify-center shrink-0">
              7
            </span>
            <div>
              <h2 className="font-display font-bold text-lg text-[#0F172A] leading-snug">
                7. Archivar Año Completo en Drive
              </h2>
              <p className="mt-1 text-base text-[#334155] leading-snug">
                Se presiona <strong className="text-[#0F172A]">una vez al año</strong> (diciembre/enero) para guardar todo el historial anual en un archivo aparte en Drive y mantener la planilla liviana.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 flex items-start gap-3.5">
            <span className="h-9 w-9 rounded-lg bg-[#1E3A8A] text-white font-mono font-bold text-base flex items-center justify-center shrink-0">
              8
            </span>
            <div>
              <h2 className="font-display font-bold text-lg text-[#0F172A] leading-snug">
                8. Activar Alerta Diaria Automática (08:30)
              </h2>
              <p className="mt-1 text-base text-[#334155] leading-snug">
                Se activa <strong className="text-[#0F172A]">una sola vez</strong> desde la cuenta oficial del centro. Revisa cada mañana a las 08:30 AM y solo envía correo a Dirección si hay choques pendientes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * A9 — Pestaña CONFIG: Gestión del Equipo y Salas (1/2)
 * ========================================================================== */
export function SlideA9() {
  const procedures = [
    {
      icon: UserPlus,
      title: 'Agregar una nueva especialista',
      body: (
        <>
          Escribe su nombre en columna <TechChip>C</TechChip> (<TechChip>Especialistas</TechChip>), marca casilla <TechChip>D</TechChip> (<TechChip>Activo</TechChip>), elige su especialidad en <TechChip>E</TechChip> y escribe su correo en <TechChip>F</TechChip>. Compártele el archivo en Google Drive como <strong className="text-[#0F172A]">Editor</strong> y presiona <TechChip tone="adm">Gestión Creciendo &gt; 1. Sincronizar Equipo</TechChip>.
        </>
      ),
    },
    {
      icon: UserMinus,
      title: 'Dar de baja a una especialista',
      body: (
        <>
          <strong className="text-[#B91C1C]">No borres su fila ni su pestaña.</strong> Solo desmarca su casilla <TechChip>Activo</TechChip> en columna <TechChip>D</TechChip> y presiona <TechChip tone="adm">1. Sincronizar Equipo</TechChip>. Su pestaña se ocultará sin romper ningún historial.
        </>
      ),
    },
    {
      icon: DoorOpen,
      title: 'Agregar una nueva sala',
      body: (
        <>
          Escríbela en columna <TechChip>A</TechChip> (debajo de <em>Gym Mediano</em>, hasta la fila 15) y presiona <TechChip tone="adm">1. Sincronizar Equipo</TechChip>. Aparecerá en <TechChip tone="adm">DISTRIBUCIÓN_SALAS</TechChip> y en todos los desplegables.
        </>
      ),
    },
  ]

  return (
    <SlideFrame
      role="administracion"
      eyebrow="Administración · A9 · Configuración (1/2)"
      title={
        <>
          Cómo administrar <TechChip tone="adm" className="text-[0.65em] align-middle">CONFIG</TechChip> (1/2)
        </>
      }
      subtitle="Centraliza todas las listas desplegables del centro (solo editable por Dirección y Secretaría)."
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {procedures.map((proc, idx) => {
          const Icon = proc.icon
          return (
            <div
              key={proc.title}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-5 lg:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span className="font-mono text-sm font-bold text-[#1E3A8A]">
                    0{idx + 1}
                  </span>
                  <Icon className="h-5 w-5 text-[#1E3A8A]" strokeWidth={1.75} />
                </div>
                <h2 className="font-display font-bold text-xl lg:text-[22px] text-[#0F172A] leading-snug mb-3">
                  {proc.title}
                </h2>
                <p className="text-base lg:text-[17px] text-[#334155] leading-relaxed">
                  {proc.body}
                </p>
              </div>
              <div className="mt-5 h-1 w-12 rounded-full bg-[#1E3A8A]" />
            </div>
          )
        })}
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * A10 — Pestaña CONFIG: Listas, Reglas Globales y Permisos (2/2)
 * ========================================================================== */
export function SlideA10() {
  return (
    <SlideFrame
      role="administracion"
      eyebrow="Administración · A10 · Configuración (2/2)"
      title={
        <>
          Cómo administrar <TechChip tone="adm" className="text-[0.65em] align-middle">CONFIG</TechChip> (2/2)
        </>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 lg:p-6">
          <div className="flex items-center gap-2.5 text-[#1E3A8A] mb-3">
            <ListChecks className="h-5 w-5" strokeWidth={1.75} />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              Listas desplegables
            </span>
          </div>
          <h2 className="font-display font-bold text-xl text-[#0F172A] mb-2.5">
            Horarios, planes, modalidades o parentescos
          </h2>
          <p className="text-base lg:text-[17px] text-[#334155] leading-relaxed">
            Escríbelos al final de su respectiva columna en <TechChip tone="adm">CONFIG</TechChip>; los desplegables los tomarán solos.
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 lg:p-6">
          <div className="flex items-center gap-2.5 text-[#1E3A8A] mb-3">
            <SlidersHorizontal className="h-5 w-5" strokeWidth={1.75} />
            <TechChip tone="adm" className="text-xs">
              Columnas AD:AE
            </TechChip>
          </div>
          <h2 className="font-display font-bold text-xl text-[#0F172A] mb-2.5">
            Reglas globales de choques
          </h2>
          <p className="text-base lg:text-[17px] text-[#334155] leading-relaxed">
            Prende o apaga con un clic las 3 reglas del centro:{' '}
            <strong className="text-[#0F172A]">(1)</strong> permitir <TechChip tone="blue">Dupla</TechChip> sin choque,{' '}
            <strong className="text-[#0F172A]">(2)</strong> alertar si un niño supera 2 citas al día,{' '}
            <strong className="text-[#0F172A]">(3)</strong> ignorar citas <TechChip tone="muted">Canceladas</TechChip> en salas. El cambio se aplica en todo el archivo al instante.
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 lg:p-6">
          <div className="flex items-center gap-2.5 text-[#1E3A8A] mb-3">
            <Mail className="h-5 w-5" strokeWidth={1.75} />
            <TechChip tone="adm" className="text-xs">
              Columna AK
            </TechChip>
          </div>
          <h2 className="font-display font-bold text-xl text-[#0F172A] mb-2.5">
            Correos de administración
          </h2>
          <p className="text-base lg:text-[17px] text-[#334155] leading-relaxed">
            Aquí van los correos de <strong className="text-[#0F172A]">Dirección y Secretaría</strong> que reciben las alertas de choques y tienen permiso total de edición.
          </p>
        </div>
      </div>

      {/* Nota de referencia rápida al pie */}
      <div className="mt-4 lg:mt-5 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] px-5 py-3.5 flex items-start gap-3">
        <Info className="h-5 w-5 text-[#1E3A8A] shrink-0 mt-0.5" strokeWidth={1.75} />
        <p className="text-sm lg:text-base text-[#1E293B] leading-snug">
          <strong className="text-[#1E3A8A]">Reglas operativas de estados:</strong> solo{' '}
          <TechChip tone="muted">Canceló</TechChip> libera sala (
          <TechChip tone="blue">Reagendada</TechChip> ocupa nueva sala);{' '}
          <TechChip tone="red">No asistió</TechChip> (sin aviso) descuenta del plan; practicante sola genera choque salvo marcada como <TechChip tone="blue">Dupla</TechChip>.
        </p>
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * A11 — Solución de Problemas para Administración (Parte 1)
 * ========================================================================== */
export function SlideA11() {
  const items = [
    {
      q: 'Un paciente no aparece en el desplegable de una especialista',
      a: (
        <>
          Revisar en <TechChip tone="adm">NOMINA_PACIENTES</TechChip> que la profesional esté en{' '}
          <TechChip>Especialista_1</TechChip>, <TechChip>2</TechChip> o <TechChip>3</TechChip> y que{' '}
          <TechChip>Estado Paciente</TechChip> no sea <TechChip tone="muted">Inactivo</TechChip>.
        </>
      ),
    },
    {
      q: (
        <>
          Aparece <TechChip tone="orange">"Sin plan"</TechChip> en <TechChip tone="muted">Pago_Mes_Auto</TechChip>
        </>
      ),
      a: (
        <>
          Falta crear la fila de ese niño para esa especialidad específica en{' '}
          <TechChip tone="adm">CONTROL_PLANES</TechChip>. Secretaría debe agregarla.
        </>
      ),
    },
    {
      q: (
        <>
          Aviso de <TechChip tone="red">"Celda protegida"</TechChip>
        </>
      ),
      a: (
        <>
          Encabezados, columnas automáticas y hojas ajenas están bloqueados por seguridad. Si bloquea las columnas{' '}
          <TechChip>A</TechChip> a <TechChip>G</TechChip> de la propia especialista, verificar que inició sesión con el correo exacto registrado en <TechChip tone="adm">CONFIG</TechChip>.
        </>
      ),
    },
    {
      q: (
        <>
          Cita anotada no se ve en <TechChip>DISTRIBUCIÓN_SALAS</TechChip> o <TechChip>PANEL_CONTROL</TechChip>
        </>
      ),
      a: (
        <>
          Esas vistas muestran un día a la vez. Verificar la fecha en <TechChip>B1</TechChip> o{' '}
          <TechChip>Fecha Agenda</TechChip> y confirmar que el estado no sea <TechChip tone="muted">Canceló</TechChip>.
        </>
      ),
    },
  ]

  return (
    <SlideFrame
      role="administracion"
      eyebrow="Administración · A11 · Soporte (1/2)"
      title="“¿Qué hago si...?” — Guía de soporte (1/2)"
    >
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#E2E8F0] rounded-2xl px-5 py-3.5 lg:py-4 grid grid-cols-1 lg:grid-cols-[1fr_auto_1.45fr] items-center gap-3 lg:gap-5"
          >
            <div className="flex items-start gap-2.5">
              <HelpCircle className="h-5 w-5 text-[#1E3A8A] shrink-0 mt-0.5" strokeWidth={1.75} />
              <h2 className="font-display font-bold text-base lg:text-lg text-[#0F172A] leading-snug">
                {item.q}
              </h2>
            </div>
            <div className="hidden lg:flex items-center justify-center text-[#94A3B8]">
              <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <p className="text-base lg:text-[17px] text-[#334155] leading-snug">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </SlideFrame>
  )
}

/* ============================================================================
 * A12 — Solución de Problemas para Administración (Parte 2)
 * ========================================================================== */
export function SlideA12() {
  const items = [
    {
      q: (
        <>
          Aparece <TechChip tone="red">#ERROR!</TechChip>, <TechChip tone="red">#REF!</TechChip> o{' '}
          <TechChip tone="red">#NOMBRE?</TechChip>
        </>
      ),
      a: (
        <>
          Alguien sobreescribió una fórmula o renombró una pestaña. Presionar <TechChip>Ctrl + Z</TechChip> si fue recién, o ejecutar{' '}
          <TechChip tone="adm">1. Sincronizar Equipo</TechChip> (o{' '}
          <TechChip tone="adm">3. Reparar Calendarios</TechChip> si fue en la agenda WhatsApp).
        </>
      ),
    },
    {
      q: 'El calendario no abre al hacer doble clic o quedó en fecha vieja',
      a: (
        <>
          Al abrir cada día se actualiza solo a hoy. Para forzarlo o reparar el minicalendario, usar{' '}
          <TechChip tone="adm">2. Restablecer Fechas a Hoy</TechChip> o{' '}
          <TechChip tone="adm">3. Reparar Calendarios</TechChip>.
        </>
      ),
    },
    {
      q: (
        <>
          Botón de WhatsApp dice <TechChip tone="orange">"Sin teléfono"</TechChip> o no abre el chat
        </>
      ),
      a: (
        <>
          Revisar <TechChip>Teléfono_Titular</TechChip> en <TechChip tone="adm">NOMINA_PACIENTES</TechChip> (formato{' '}
          <TechChip>569XXXXXXXX</TechChip>, sin espacios ni guiones). Recordar hacer clic desde el computador o celular con la sesión de <strong className="text-[#0F172A]">WhatsApp Business de Creciendo</strong> iniciada.
        </>
      ),
    },
    {
      q: 'No se envió el correo de aviso a una especialista',
      a: (
        <>
          Confirmar que <TechChip>Aviso_Correo</TechChip> diga exactamente <TechChip>Pendiente</TechChip>, que la cita no esté en{' '}
          <TechChip tone="muted">Canceló</TechChip> y que el correo en <TechChip tone="adm">CONFIG</TechChip> (columna <TechChip>F</TechChip>) esté bien escrito. Considerar el tope de <strong className="text-[#0F172A]">100 correos diarios</strong> de Gmail gratuito.
        </>
      ),
    },
  ]

  return (
    <SlideFrame
      role="administracion"
      eyebrow="Administración · A12 · Soporte (2/2)"
      title="“¿Qué hago si...?” — Guía de soporte (2/2)"
    >
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#E2E8F0] rounded-2xl px-5 py-3.5 lg:py-4 grid grid-cols-1 lg:grid-cols-[1fr_auto_1.45fr] items-center gap-3 lg:gap-5"
          >
            <div className="flex items-start gap-2.5">
              <HelpCircle className="h-5 w-5 text-[#1E3A8A] shrink-0 mt-0.5" strokeWidth={1.75} />
              <h2 className="font-display font-bold text-base lg:text-lg text-[#0F172A] leading-snug">
                {item.q}
              </h2>
            </div>
            <div className="hidden lg:flex items-center justify-center text-[#94A3B8]">
              <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <p className="text-base lg:text-[17px] text-[#334155] leading-snug">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </SlideFrame>
  )
}
