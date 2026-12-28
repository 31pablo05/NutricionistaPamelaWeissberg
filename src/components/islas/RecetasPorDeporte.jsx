import { useState } from 'react';
import { recetas } from '../../data/contenido.js';

export default function RecetasPorDeporte() {
  const [activa, setActiva] = useState(0);
  return (
    <div>
      <div className="grid auto-rows-fr grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3">
        {recetas.map((r, i) => (
          <button key={r.id} type="button" aria-pressed={i === activa} onClick={() => setActiva(i)} className={`ficha ${i === activa ? 'ficha-on' : 'ficha-off'}`}>{r.corto}</button>
        ))}
      </div>
      <div aria-live="polite" className="mt-7 grid">
        {recetas.map((r, i) => (
          <div key={r.id} className={`[grid-area:1/1] ${i === activa ? '' : 'invisible'}`}>
            <h3 className="mb-2 text-3xl">{r.titulo}</h3>
            <p className="text-xl">{r.texto}</p>
            <ul className="mt-3 list-disc space-y-1 pl-6 marker:text-naranja-osc">{r.items.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}
