import { deTexto, esHabil, horariosLibres, inicioDelDia } from './fechas.js';

/** Devuelve un mensaje por cada campo con error. Objeto vacío si está todo bien. */
export const validarTurno = (datos, listaHorarios, ahora = new Date()) => {
  const errores = {};
  if (!datos.nombre.trim()) errores.nombre = 'Escribí tu nombre.';
  if (!datos.apellido.trim()) errores.apellido = 'Escribí tu apellido.';
  const numeros = datos.telefono.replace(/\D/g, '');
  if (numeros.length < 10 || numeros.length > 13) errores.telefono = 'Escribí el teléfono con código de área, por ejemplo 280 4123456.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(datos.email.trim())) errores.email = 'Revisá el email: falta algo, por ejemplo nombre@correo.com.';
  if (!datos.fecha) errores.fecha = 'Elegí una fecha.';
  else {
    const fecha = deTexto(datos.fecha);
    if (fecha < inicioDelDia(ahora)) errores.fecha = 'Esa fecha ya pasó. Elegí otra.';
    else if (!esHabil(fecha)) errores.fecha = 'Los turnos son de lunes a viernes. Elegí otro día.';
    else if (datos.hora && !horariosLibres(fecha, listaHorarios, ahora).includes(datos.hora)) errores.hora = 'Ese horario ya pasó. Elegí otro.';
  }
  if (!datos.hora) errores.hora = 'Elegí un horario.';
  return errores;
};
