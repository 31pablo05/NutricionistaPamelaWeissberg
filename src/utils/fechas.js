// Las fechas se manejan siempre en hora local: new Date('2026-12-28') se lee en UTC
// y en Argentina cae el día anterior.
export const aTexto = (f) => `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}-${String(f.getDate()).padStart(2, '0')}`;

export const deTexto = (texto) => {
  const [a, m, d] = texto.split('-').map(Number);
  return new Date(a, m - 1, d);
};

export const esHabil = (f) => f.getDay() >= 1 && f.getDay() <= 5;

export const inicioDelDia = (f) => new Date(f.getFullYear(), f.getMonth(), f.getDate());

/** Horarios que todavía no pasaron para una fecha. */
export const horariosLibres = (fecha, lista, ahora = new Date()) =>
  aTexto(fecha) === aTexto(ahora) ? lista.filter((h) => Number(h.slice(0, 2)) > ahora.getHours()) : lista;

/** Casilleros de un mes, con la semana empezando el lunes. */
export const casilleros = (anio, mes) => {
  const vacios = (new Date(anio, mes, 1).getDay() + 6) % 7;
  const dias = new Date(anio, mes + 1, 0).getDate();
  return [...Array(vacios).fill(null), ...Array.from({ length: dias }, (_, i) => new Date(anio, mes, i + 1))];
};
