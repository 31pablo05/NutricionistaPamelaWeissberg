const punto = (radio, grados) => {
  const rad = (grados * Math.PI) / 180;
  return `${(radio * Math.cos(rad)).toFixed(1)} ${(radio * Math.sin(rad)).toFixed(1)}`;
};

/** Trazos SVG de los gajos de una rodaja de naranja centrada en 0,0. */
export const gajos = (cantidad) => {
  const paso = 360 / cantidad;
  return Array.from({ length: cantidad }, (_, i) => {
    const desde = i * paso + 3.4;
    const hasta = (i + 1) * paso - 3.4;
    return `M${punto(14, (desde + hasta) / 2)}L${punto(74, desde)}A74 74 0 0 1 ${punto(74, hasta)}Z`;
  });
};

/** Trazo de un cuarto de plato que empieza en los grados indicados. */
export const cuarto = (desde) => `M0 0L${punto(72, desde)}A72 72 0 0 1 ${punto(72, desde + 90)}Z`;
