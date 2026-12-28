import { useRef, useState } from 'react';
import { correo, horarios } from '../../data/sitio.js';
import { validarTurno } from '../../utils/validarTurno.js';

const vacio = { nombre: '', apellido: '', telefono: '', email: '', obraSocial: '', fecha: '', hora: '' };
const lista = [...horarios.manana, ...horarios.tarde];
const control = 'block min-h-13 w-full rounded-2xl border-2 border-[#6b8f7e] bg-white px-4 text-lg aria-[invalid=true]:border-[#b3261e]';

export default function TurnoEmail() {
  const [datos, setDatos] = useState(vacio);
  const [errores, setErrores] = useState({});
  const [estado, setEstado] = useState('');
  const formulario = useRef(null);

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    const nuevos = validarTurno(datos, lista);
    setErrores(nuevos);
    const primero = Object.keys(vacio).find((c) => nuevos[c]);
    if (primero) { formulario.current.elements[primero].focus(); return; }

    setEstado('enviando');
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      const clave = { publicKey: correo.clavePublica };
      // Primero el aviso a la profesional: es el que no puede faltar.
      await emailjs.send(correo.servicio, correo.plantillaProfesional, { ...datos, destinatarioNutricionista: correo.avisoProfesional }, clave);
      await emailjs.send(correo.servicio, correo.plantillaCliente, { ...datos, destinatarioCliente: datos.email }, clave).catch(() => {});
      setEstado('enviado');
      setDatos(vacio);
    } catch {
      setEstado('error');
    }
  };

  const campo = (nombre, texto, tipo = 'text', extra = {}) => (
    <div>
      <label htmlFor={nombre} className="mb-1.5 block font-semibold">{texto}</label>
      {tipo === 'hora' ? (
        <select id={nombre} name={nombre} value={datos[nombre]} onChange={cambiar} aria-invalid={Boolean(errores[nombre])} aria-describedby={errores[nombre] && `${nombre}-error`} className={control}>
          <option value="">Elegí un horario</option>
          {lista.map((h) => <option key={h} value={h}>{h}</option>)}
        </select>
      ) : (
        <input id={nombre} name={nombre} type={tipo} value={datos[nombre]} onChange={cambiar} aria-invalid={Boolean(errores[nombre])} aria-describedby={errores[nombre] && `${nombre}-error`} className={control} {...extra} />
      )}
      {errores[nombre] && <p id={`${nombre}-error`} className="mt-1.5 text-base font-semibold text-[#b3261e]">{errores[nombre]}</p>}
    </div>
  );

  return (
    <form ref={formulario} onSubmit={enviar} noValidate className="grid gap-5 sm:grid-cols-2">
      {campo('nombre', 'Nombre', 'text', { autoComplete: 'given-name' })}
      {campo('apellido', 'Apellido', 'text', { autoComplete: 'family-name' })}
      {campo('telefono', 'Teléfono', 'tel', { autoComplete: 'tel' })}
      {campo('email', 'Email', 'email', { autoComplete: 'email' })}
      {campo('fecha', 'Fecha', 'date')}
      {campo('hora', 'Horario', 'hora')}
      <div className="sm:col-span-2">{campo('obraSocial', 'Obra social (opcional)')}</div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={estado === 'enviando'} className="boton boton-verde w-full sm:w-auto">{estado === 'enviando' ? 'Enviando…' : 'Enviar solicitud'}</button>
        <p role="status" className="mt-4 font-semibold">
          {estado === 'enviado' && 'Solicitud enviada. Pronto vas a recibir un correo con la confirmación.'}
          {estado === 'error' && 'No se pudo enviar la solicitud. Probá de nuevo en unos minutos o escribile a Pamela por WhatsApp.'}
        </p>
      </div>
    </form>
  );
}
