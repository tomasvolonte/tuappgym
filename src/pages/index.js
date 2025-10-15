import Head from 'next/head';
import { dateToString, isPaymentOk, messageTypes, sameMonth } from '../../utils';

const members = [
  {
    id: 1,
    name: 'Ana Carrizo',
    plan: 'Funcional',
    lastPayment: '2024-02-05T10:00:00.000Z',
    nextClass: '2024-02-12T18:00:00.000Z',
  },
  {
    id: 2,
    name: 'Juan Pérez',
    plan: 'Musculación',
    lastPayment: '2024-01-15T10:00:00.000Z',
    nextClass: '2024-02-13T11:00:00.000Z',
  },
  {
    id: 3,
    name: 'Milena Godoy',
    plan: 'Cross Training',
    lastPayment: '2024-02-02T10:00:00.000Z',
    nextClass: '2024-02-14T20:00:00.000Z',
  },
];

const classes = [
  {
    id: 'funcional-1',
    title: 'Funcional Intensivo',
    coach: 'Lucho',
    date: '2024-02-12T18:00:00.000Z',
  },
  {
    id: 'box-1',
    title: 'Boxeo Recreativo',
    coach: 'Male',
    date: '2024-02-12T20:00:00.000Z',
  },
  {
    id: 'cross-1',
    title: 'Cross Training',
    coach: 'Sofi',
    date: '2024-02-13T19:30:00.000Z',
  },
];

export default function Home() {
  const alerts = [
    {
      id: 'cuotas',
      message: 'Hay 8 membresías que vencen esta semana. Verificá los recordatorios automáticos.',
      type: messageTypes[0],
    },
    {
      id: 'mensajes',
      message: 'Nueva campaña de bienvenida lista para revisar y enviar a los alumnos que probaron la app.',
      type: messageTypes[1],
    },
    {
      id: 'tablero',
      message: 'El tablero administrativo ya permite filtrar por método de pago.',
      type: messageTypes[2],
    },
  ];

  return (
    <>
      <Head>
        <title>TuAppGym · Panel inicial</title>
        <meta
          name="description"
          content="Primer vistazo del panel TuAppGym. Revisá membresías, clases y alertas para tu gimnasio."
        />
      </Head>

      <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-12">
        <header className="flex flex-col gap-6 text-center md:flex-row md:items-center md:justify-between md:text-left">
          <div className="space-y-4">
            <p className="inline-flex items-center gap-3 rounded-full bg-blue-350/10 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-blue-200">
              <span className="mdi mdi-lightning-bolt text-xl text-blue-300" aria-hidden />
              Dashboard preview
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
              Controlá tu gimnasio desde un único panel
            </h1>
            <p className="max-w-xl text-lg text-slate-300">
              Esta vista demo muestra cómo TuAppGym centraliza membresías, clases grupales y alertas operativas
              para que puedas probar rápidamente la app en tu entorno local.
            </p>
          </div>
          <div className="card space-y-4 text-left text-sm text-slate-300 md:max-w-xs">
            <h2 className="section-title">¿Cómo empezar?</h2>
            <ol className="list-inside list-decimal space-y-2">
              <li>Corré <code className="rounded bg-slate-800 px-2 py-1">npm install</code></li>
              <li>Iniciá el entorno con <code className="rounded bg-slate-800 px-2 py-1">npm run dev</code></li>
              <li>Ingresá a <strong>http://localhost:3000</strong> y probá el panel</li>
            </ol>
          </div>
        </header>

        <section aria-labelledby="alerts" className="grid gap-4 md:grid-cols-3">
          <h2 id="alerts" className="sr-only">
            Alertas recientes
          </h2>
          {alerts.map((alert) => (
            <article key={alert.id} className="card flex flex-col gap-3">
              <span className={`badge ${alert.type.value} text-white`}>
                <span className="mdi mdi-alert" aria-hidden />
                {alert.type.label}
              </span>
              <p className="text-sm leading-relaxed text-slate-200">{alert.message}</p>
            </article>
          ))}
        </section>

        <section aria-labelledby="members" className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 id="members" className="section-title">
              Estado de membresías
            </h2>
            <p className="text-sm text-slate-400">
              Los datos de ejemplo usan los helpers compartidos en <code>utils.js</code> para simular el backend.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/5">
            <table className="min-w-full divide-y divide-white/5">
              <thead className="bg-blue-350/20 text-left text-sm uppercase tracking-wide text-blue-100">
                <tr>
                  <th className="px-4 py-3">Socio</th>
                  <th className="px-4 py-3">Plan</th>
                  <th className="px-4 py-3">Último pago</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3">Próxima clase</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {members.map((member) => {
                  const lastPayment = new Date(member.lastPayment);
                  const statusOk = isPaymentOk(member.lastPayment);
                  const statusLabel = statusOk ? 'Al día' : sameMonth(lastPayment) ? 'Vence pronto' : 'Vencida';
                  const statusTone = statusOk ? 'bg-emerald-500/20 text-emerald-200' : sameMonth(lastPayment)
                    ? 'bg-amber-500/20 text-amber-200'
                    : 'bg-rose-500/20 text-rose-200';

                  return (
                    <tr key={member.id} className="odd:bg-slate-900/40 even:bg-slate-900/70">
                      <td className="px-4 py-3 font-medium text-slate-200">{member.name}</td>
                      <td className="px-4 py-3 text-slate-300">{member.plan}</td>
                      <td className="px-4 py-3 text-slate-300">{dateToString(member.lastPayment)}</td>
                      <td className="px-4 py-3">
                        <span className={`badge ${statusTone}`}>{statusLabel}</span>
                      </td>
                      <td className="px-4 py-3 text-slate-300">
                        {dateToString(member.nextClass)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="classes" className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 id="classes" className="section-title">
              Clases destacadas
            </h2>
            <p className="text-sm text-slate-400">
              Mostramos cómo quedaría la integración con la agenda de entrenadores y turnos.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {classes.map((klass) => (
              <article key={klass.id} className="card flex flex-col gap-4">
                <header className="space-y-1">
                  <p className="text-xs uppercase tracking-wide text-blue-200">{klass.coach}</p>
                  <h3 className="text-lg font-semibold text-white">{klass.title}</h3>
                </header>
                <p className="text-sm text-slate-300">
                  Ideal para alumnos que buscan mejorar su rendimiento con rutinas guiadas y seguimiento en vivo.
                </p>
                <p className="badge bg-slate-800 text-blue-100">
                  <span className="mdi mdi-calendar-clock" aria-hidden />
                  {dateToString(klass.date)}
                </p>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-auto flex flex-col items-center gap-2 border-t border-white/10 pt-6 text-xs text-slate-500">
          <p>TuAppGym · Demo técnica preparada para correr en local</p>
          <p>
            ¿Necesitás más módulos? Escribinos en <a href="mailto:hola@tuappgym.com">hola@tuappgym.com</a>
          </p>
        </footer>
      </main>
    </>
  );
}
