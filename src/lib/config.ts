export const CONFIG = {
  whatsappNumber: '5491100000000',
  instagramUrl: 'https://instagram.com/roled_barberia',
  businessName: 'ROLED Barbería',
  address: 'Tu dirección, Ciudad',
  heroTitle: 'ROLED Barbería',
  heroSubtitle: 'Cortes modernos. Reservá online en menos de 30 segundos.',

  stats: [
    { label: 'Atención personalizada', icon: 'user' },
    { label: 'Reserva online inmediata', icon: 'calendar' },
    { label: 'Turnos limitados por día', icon: 'clock' },
    { label: 'Estilo urbano premium', icon: 'star' },
  ],

  schedule: {
    weekdays: { days: [1, 2, 3, 4, 5] as number[], open: 9, close: 20 },
    saturday: { days: [6] as number[], open: 9, close: 14 },
    sunday: null,
  },

  slotIntervalMinutes: 60,
  bookingWindowDays: 7,
  cancellationBufferHours: 2,

  services: [
    {
      id: 'corte',
      name: 'Corte de Pelo',
      price: 12000,
      duration: '~45 min',
      description: 'Corte personalizado adaptado a tu estilo, con acabado profesional y atención al detalle.',
    },
    {
      id: 'corte-barba',
      name: 'Corte + Barba',
      price: 17000,
      duration: '~70 min',
      description: 'Servicio completo: corte de pelo y definición de barba con perfilado preciso.',
    },
  ],

  gallery: [
    { id: 1, src: '/images/gallery/cut-1.jpg', alt: 'Fade bajo con textura en puntas', label: 'Fade + Textura' },
    { id: 2, src: '/images/gallery/cut-2.jpg', alt: 'Bowl cut moderno con capas', label: 'Bowl Moderno' },
    { id: 3, src: '/images/gallery/cut-3.jpg', alt: 'Corte con degradé y mechas', label: 'Degradé + Mechas' },
    { id: 4, src: '/images/gallery/cut-4.jpg', alt: 'Diseño flameado con colores', label: 'Diseño Artístico' },
    { id: 5, src: '/images/gallery/cut-5.jpg', alt: 'Corte clásico con flecos', label: 'Clásico Moderno' },
  ],

  testimonials: [
    { name: 'Matías G.', stars: 5, comment: 'Excelente atención y corte impecable. Siempre vuelvo, nunca decepciona.' },
    { name: 'Diego R.', stars: 5, comment: 'El mejor corte que me hice en años. Muy profesionales y el lugar es top.' },
    { name: 'Lucas P.', stars: 5, comment: 'Reservé online y en 2 minutos ya tenía mi turno confirmado. Genial.' },
    { name: 'Tomás V.', stars: 5, comment: 'Ambiente increíble y atención de primera. 100% recomendable.' },
    { name: 'Agustín M.', stars: 5, comment: 'El fade quedó perfecto. Definitivamente mi barbería de cabecera.' },
    { name: 'Nicolás F.', stars: 5, comment: 'Primera vez y ya soy cliente fijo. Calidad que no se consigue en cualquier lugar.' },
  ],

  faq: [
    { q: '¿Debo reservar turno?', a: 'Sí, trabajamos exclusivamente con turnos online para garantizar que te atendamos sin esperas y con la dedicación que merecés.' },
    { q: '¿Puedo cancelar mi turno?', a: 'Podés cancelar hasta 2 horas antes de tu turno sin inconvenientes desde la sección "Cancelar Turno". Si es más urgente, escribinos por WhatsApp.' },
    { q: '¿Cuánto dura un corte?', a: 'Un corte de pelo demora aproximadamente 45 minutos. El servicio de corte + barba tarda entre 60 y 75 minutos.' },
    { q: '¿Aceptan transferencia?', a: 'Sí, aceptamos transferencia bancaria y Mercado Pago. Podés coordinar el pago al confirmar tu turno.' },
    { q: '¿Aceptan efectivo?', a: 'Sí, aceptamos efectivo. El precio es el mismo independientemente del medio de pago.' },
    { q: '¿Qué pasa si llego tarde?', a: 'Si llegás con más de 15 minutos de retraso, el turno puede ser reasignado. Te recomendamos avisar por WhatsApp para coordinar.' },
  ],

  seo: {
    title: 'ROLED Barbería | Turnos online, cortes modernos',
    description: 'Cortes modernos, barba y reservas online. Atención personalizada, estilo urbano premium y turnos disponibles los 7 días.',
    keywords: 'barbería, corte de pelo, barba, reserva online, turno barbería, ROLED',
    ogImage: '/og-image.jpg',
  },
}
