// Datos públicos de contacto y perfil. Fuente única: si cambia el correo,
// la ubicación o la disponibilidad, se edita solo aquí.
// Nota: este archivo vive fuera de la KB del asistente y de contact.tsx,
// así el guard `npm run check:kb` sigue protegiendo al bot y al formulario.

export const PROFILE = {
  name: "Jesus Felipe Cordoba Echandia",
  role: "Ingeniero en Sistemas",
  location: "Cali, Colombia",
  availability: "Presencial · Híbrido · Remoto",
  age: "25 años",
  email: "jesusechandia2@gmail.com",
} as const
