import { useState } from 'react';
import { servicios } from '../../data/contenido.js';
import { gajos } from '../../utils/rodaja.js';

const trazos = gajos(servicios.length);

export default function Servicios() {
  const [activo, setActivo] = useState(0);
  // Lleva el gajo elegido hasta arriba.
  const giro = -90 - 180 / servicios.length - (360 / servicios.length) * activo;

  return (
    <div className="grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
      <svg viewBox="-100 -100 200 200" aria-hidden="true" className="mx-auto w-full max-w-[17rem] md:max-w-[30rem]">
        <circle r="98" fill="#f7931e" />
        <circle r="89" fill="#fff" />
        <g style={{ transform: `rotate(${giro}deg)` }} className="transition-transform duration-700 ease-out">
          {trazos.map((d, i) => (
            <path key={d} d={d} strokeWidth="5" strokeLinejoin="round" className={`transition-colors duration-500 ${i === activo ? 'fill-naranja stroke-naranja' : 'fill-[#ffd79b] stroke-[#ffd79b]'}`} />
          ))}
        </g>
      </svg>
      <div>
        <h2 className="titulo-seccion mb-7">¿En qué te puedo ayudar?</h2>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {servicios.map((s, i) => (
            <button key={s.titulo} type="button" aria-pressed={i === activo} onClick={() => setActivo(i)} className={`ficha ${i === activo ? 'ficha-on' : 'ficha-off'}`}>{s.titulo}</button>
          ))}
        </div>
        {/* Todos los textos quedan en el HTML para que Google los lea. */}
        <div aria-live="polite" className="mt-7 grid">
          {servicios.map((s, i) => (
            <div key={s.titulo} className={`[grid-area:1/1] ${i === activo ? '' : 'invisible'}`}>
              <h3 className="mb-2 text-3xl">{s.titulo}</h3>
              <p className="max-w-lg text-xl">{s.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
