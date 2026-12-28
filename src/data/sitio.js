// Datos del consultorio. Todo lo que se repite en la web sale de acá.
export const sitio = {
  nombre: 'Pamela Weissberg',
  titulo: 'Licenciada en Nutrición',
  ciudad: 'Trelew',
  provincia: 'Chubut',
  whatsapp: '5492804628180',
  telefonoVisible: '+54 9 280 462-8180',
  email: 'info@pamelaweisberg.com',
  instagram: 'https://www.instagram.com/nutricionpamelaweissberg/',
  facebook: 'https://www.facebook.com/pamela.weissberg.9',
  threads: 'https://www.threads.com/@nutricionpamelaweissberg',
  // Cuando exista la propiedad, poné acá el ID (G-XXXXXXX) y se activa solo.
  googleAnalytics: '',
};

// Horarios que se ofrecen al pedir turno, de lunes a viernes.
export const horarios = {
  manana: ['09:00', '10:00', '11:00', '12:00'],
  tarde: ['14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
};

// Formulario por email (EmailJS). avisoProfesional es la casilla que recibe cada pedido.
export const correo = {
  servicio: 'service_607oegd',
  plantillaCliente: 'template_e3rjb7i',
  plantillaProfesional: 'template_vgnm6ne',
  clavePublica: '7XFY1wKOtBnkHIUkt',
  avisoProfesional: 'pabloproboste64@gmail.com',
};

export const menu = [
  { texto: 'Inicio', href: '/' },
  { texto: 'Quién soy', href: '/quien-soy' },
  { texto: 'Recetario', href: '/recetario' },
];

export const enlaceWhatsapp = (mensaje) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const mensajeGeneral =
  '¡Hola! Quiero agendar una consulta con la Licenciada Pamela Weissberg.';
