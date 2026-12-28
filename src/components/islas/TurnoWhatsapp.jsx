import { useEffect, useState } from 'react';
import { enlaceWhatsapp, horarios } from '../../data/sitio.js';
import { aTexto, casilleros, esHabil, horariosLibres, inicioDelDia } from '../../utils/fechas.js';

const opcion = (activa) =>
  `min-h-11 rounded-full border-2 font-semibold transition-colors ${activa ? 'border-verde bg-verde text-white' : 'border-linea bg-white hover:border-verde'}`;
const etiqueta = 'mb-2 block font-semibold';

export default function TurnoWhatsapp() {
  // La fecha de hoy se lee en el navegador, no al compilar la web.
  const [hoy, setHoy] = useState(null);
  const [mes, setMes] = useState(null);
  const [modo, setModo] = useState('Presencial');
  const [fecha, setFecha] = useState(null);
  const [hora, setHora] = useState('');

  useEffect(() => {
    const ahora = new Date();
    setHoy(inicioDelDia(ahora));
    setMes(new Date(ahora.getFullYear(), ahora.getMonth(), 1));
  }, []);

  if (!hoy) return <div className="min-h-[46rem]" aria-hidden="true" />;

  const todas = [...horarios.manana, ...horarios.tarde];
  const libre = (d) => d >= hoy && esHabil(d) && horariosLibres(d, todas).length > 0;
  const mover = (n) => setMes(new Date(mes.getFullYear(), mes.getMonth() + n, 1));
  const primerMes = mes <= hoy;
  const dia = fecha?.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
  const listo = fecha && hora;
  const enlace = listo && enlaceWhatsapp(`Hola Pamela, quisiera reservar un turno ${modo.toLowerCase()} para el ${dia} a las ${hora}. ¿Está disponible ese horario?`);

  return (
    <div>
      <fieldset className="mb-6">
        <legend className={etiqueta}>Modalidad</legend>
        <div className="grid grid-cols-2 gap-2">
          {['Presencial', 'Online'].map((m) => <button key={m} type="button" aria-pressed={modo === m} onClick={() => setModo(m)} className={opcion(modo === m)}>{m}</button>)}
        </div>
      </fieldset>

      <fieldset className="mb-6">
        <legend className={etiqueta}>Día</legend>
        <div className="mb-2 flex items-center justify-between">
          <button type="button" aria-label="Mes anterior" disabled={primerMes} onClick={() => mover(-1)} className="grid size-11 place-items-center rounded-full border-2 border-linea disabled:opacity-35"><Flecha /></button>
          <span aria-live="polite" className="font-semibold first-letter:uppercase">{mes.toLocaleDateString('es-AR', { month: 'long', year: 'numeric' })}</span>
          <button type="button" aria-label="Mes siguiente" onClick={() => mover(1)} className="grid size-11 place-items-center rounded-full border-2 border-linea"><Flecha derecha /></button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {['lu', 'ma', 'mi', 'ju', 'vi', 'sá', 'do'].map((d) => <span key={d} aria-hidden="true" className="py-1 text-base">{d}</span>)}
          {casilleros(mes.getFullYear(), mes.getMonth()).map((d, i) => {
            if (!d) return <span key={`v${i}`} />;
            const elegida = fecha && aTexto(fecha) === aTexto(d);
            return (
              <button key={aTexto(d)} type="button" disabled={!libre(d)} aria-pressed={Boolean(elegida)} aria-label={d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })}
                onClick={() => { setFecha(d); if (!horariosLibres(d, todas).includes(hora)) setHora(''); }}
                className={`min-h-11 rounded-full font-semibold transition-colors disabled:cursor-default disabled:font-normal disabled:text-[#6b7f75] ${elegida ? 'bg-verde text-white' : 'enabled:bg-crema enabled:hover:bg-pulpa'}`}>{d.getDate()}</button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mb-7" disabled={!fecha}>
        <legend className={etiqueta}>Horario {!fecha && <span className="font-normal">(primero elegí el día)</span>}</legend>
        <div className="grid grid-cols-4 gap-2">
          {(fecha ? horariosLibres(fecha, todas) : todas).map((h) => <button key={h} type="button" aria-pressed={hora === h} onClick={() => setHora(h)} className={`${opcion(hora === h)} disabled:cursor-default disabled:text-[#6b7f75] disabled:hover:border-linea`}>{h}</button>)}
        </div>
      </fieldset>

      {listo ? (
        <a href={enlace} target="_blank" rel="noopener" className="boton boton-naranja w-full">Pedir turno por WhatsApp</a>
      ) : (
        <button type="button" disabled className="boton w-full cursor-default bg-[#e4ebe7] text-[#4c6358]">Pedir turno por WhatsApp</button>
      )}
      <p aria-live="polite" className="mt-3 text-base">
        {listo ? `Tu turno: ${dia} a las ${hora}, ${modo.toLowerCase()}. Pamela te confirma la disponibilidad por WhatsApp.` : 'Elegí día y horario para armar el mensaje.'}
      </p>
    </div>
  );
}

function Flecha({ derecha }) {
  return <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d={derecha ? 'M7 3l7 7-7 7' : 'M13 3l-7 7 7 7'} /></svg>;
}
