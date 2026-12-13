// Validación y construcción de mensajes del formulario de contacto.
// Lógica pura y testeable (ver `npm run test:contact`).

export const SERVICE_OPTIONS = [
  "Proyecto freelance",
  "Colaboración",
  "Oferta laboral",
  "Otro / aún no lo sé",
] as const;

export interface ContactPayload {
  name: unknown;
  email: unknown;
  company?: unknown;
  phone?: unknown;
  service?: unknown;
  message?: unknown;
  website?: unknown;
  consent?: unknown;
}

export interface ValidContact {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  message: string;
}

export type ContactValidation =
  | { ok: true; value: ValidContact }
  | { ok: false; code: "honeypot" | "validation"; field?: string; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s\-().]{5,39}$/;

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

export function validateContact(p: ContactPayload): ContactValidation {
  // Honeypot: los bots lo llenan, los humanos nunca lo ven.
  // No es un error: se responde éxito falso para no delatar la trampa.
  if (typeof p.website === "string" && p.website.trim() !== "") {
    return { ok: false, code: "honeypot", message: "spam" };
  }
  if (p.consent !== true) {
    return { ok: false, code: "validation", field: "consent", message: "Debes aceptar el tratamiento de datos." };
  }
  const name = str(p.name);
  if (name.length < 2 || name.length > 120) {
    return { ok: false, code: "validation", field: "name", message: "El nombre debe tener entre 2 y 120 caracteres." };
  }
  const email = str(p.email);
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return { ok: false, code: "validation", field: "email", message: "Escribe un correo válido." };
  }
  const company = str(p.company);
  if (company.length > 160) {
    return { ok: false, code: "validation", field: "company", message: "La empresa es demasiado larga." };
  }
  const phone = str(p.phone);
  if (phone !== "" && !PHONE_RE.test(phone)) {
    return { ok: false, code: "validation", field: "phone", message: "Ese teléfono no parece válido." };
  }
  const service = str(p.service);
  if (!service || service.length > 100) {
    return { ok: false, code: "validation", field: "service", message: "Elige en qué te puedo ayudar." };
  }
  const message = str(p.message);
  if (message.length < 10 || message.length > 3000) {
    return { ok: false, code: "validation", field: "message", message: "El mensaje debe tener entre 10 y 3000 caracteres." };
  }
  return { ok: true, value: { name, email, company, phone, service, message } };
}

export function buildEmailText(c: ValidContact): string {
  const lines = [
    `Nombre: ${c.name}`,
    `Email: ${c.email}`,
    c.company ? `Empresa: ${c.company}` : null,
    c.phone ? `Teléfono: ${c.phone}` : null,
    `Tema: ${c.service}`,
    "",
    c.message,
  ].filter((l): l is string => l !== null);
  return lines.join("\n");
}

export function buildTelegramText(c: ValidContact): string {
  const lines = [
    "Nuevo mensaje del portafolio",
    `Nombre: ${c.name}`,
    `Email: ${c.email}`,
    c.company ? `Empresa: ${c.company}` : null,
    c.phone ? `Tel: ${c.phone}` : null,
    `Tema: ${c.service}`,
    "",
    c.message.length > 900 ? c.message.slice(0, 900) + "…" : c.message,
  ].filter((l): l is string => l !== null);
  return lines.join("\n");
}
