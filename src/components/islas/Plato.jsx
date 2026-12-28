import { useState } from 'react';
import { partesDelPlato } from '../../data/contenido.js';
import { dibujos } from '../../data/plato.js';
import { cuarto } from '../../utils/rodaja.js';

const fondos = [[180, '#d9efc8'], [90, '#ffe3bf'], [270, '#f9cfc9'], [0, '#f6e7c6']];

export default function Plato() {
  const [activa, setActiva] = useState(0);
  return (
    <div className="grid items-center gap-8 md:grid-cols-2 md:grid-rows-[1fr_auto_auto_1fr] md:gap-x-12 md:gap-y-7 lg:gap-x-16">
      <div className="md:row-start-2">
        <h2 className="titulo-seccion">Comer bien entra en un plato</h2>
        <p className="mt-5 max-w-lg text-xl">Así se arma un plato completo. Tocá cada parte para ver qué va y cuánto ocupa.</p>
      </div>
      <div className="order-last md:order-none md:row-start-3">
        <div className="grid max-w-md auto-rows-fr grid-cols-2 gap-2.5">
          {partesDelPlato.map((p, i) => (
            <button key={p.titulo} type="button" aria-pressed={i === activa} onClick={() => setActiva(i)} className={`ficha ${i === activa ? 'ficha-on' : 'border-verde bg-transparent hover:bg-pulpa'}`}>{p.titulo}</button>
          ))}
        </div>
        <div aria-live="polite" className="mt-6 grid">
          {partesDelPlato.map((p, i) => (
            <p key={p.titulo} className={`[grid-area:1/1] max-w-lg text-xl ${i === activa ? '' : 'invisible'}`}>{p.texto}</p>
          ))}
        </div>
      </div>
      <svg viewBox="-100 -100 200 200" role="img" aria-label="Plato completo: la mitad son verduras crudas y cocidas, un cuarto proteínas y un cuarto cereales" className="mx-auto w-full max-w-[22rem] md:col-start-2 md:row-span-4 md:row-start-1 md:max-w-[34rem]">
        <circle r="97" fill="#fff" />
        <circle r="80" fill="#f3eee4" />
        {fondos.map(([desde, color], i) => {
          // La parte elegida se separa apenas del centro.
          const rad = ((desde + 45) * Math.PI) / 180;
          const mover = i === activa ? `translate(${(Math.cos(rad) * 6).toFixed(1)}px, ${(Math.sin(rad) * 6).toFixed(1)}px)` : 'none';
          return (
            <g key={desde} onClick={() => setActiva(i)} style={{ transform: mover }} className="cursor-pointer transition-transform duration-300">
              <path d={cuarto(desde)} fill={color} stroke={i === activa ? '#12442f' : '#f3eee4'} strokeWidth={i === activa ? 2 : 3} />
              <g dangerouslySetInnerHTML={{ __html: dibujos[i] }} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
