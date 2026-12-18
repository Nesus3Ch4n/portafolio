// Guardián de privacidad de la base de conocimiento del asistente.
// Uso: npm run check:kb
// Falla (exit 1) si encuentra datos personales donde el bot podría leerlos.
// La KB vive en lib/assistant-kb.ts; el bot SOLO lee de ahí, nunca de otros archivos.

import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const KB = join(root, "lib", "assistant-kb.ts");

let failures = 0;
function fail(msg) {
  failures += 1;
  console.error(`[check:kb] FAIL: ${msg}`);
}
function ok(msg) {
  console.log(`[check:kb] OK: ${msg}`);
}

if (!existsSync(KB)) {
  fail(`no existe ${KB}`);
  process.exit(1);
}
const src = readFileSync(KB, "utf8");

// 1) Nada de emails en la KB (ni siquiera placeholders: el bot los repetiría tal cual)
const emails = src.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi) || [];
if (emails.length > 0) fail(`emails en KB: ${[...new Set(emails)].join(", ")}`);
else ok("sin emails en la KB");

// 2) Nada de teléfonos colombianos (+57 o móviles 3xx de 10 dígitos)
const phones = src.match(/(\+?57[\s-]?)?3\d{2}[\s-]?\d{3}[\s-]?\d{4}/g) || [];
if (phones.length > 0) fail(`posibles teléfonos en KB: ${[...new Set(phones)].join(", ")}`);
else ok("sin teléfonos en la KB");

// 3) Nada de enlaces directos de contacto (el contacto es SOLO vía formulario)
for (const proto of ["mailto:", "tel:", "wa.me", "whatsapp.com", "api.whatsapp"]) {
  if (src.toLowerCase().includes(proto)) fail(`enlace directo prohibido en KB: ${proto}`);
}
ok("sin mailto:/tel:/wa.me en la KB");

// 4) Palabras de datos sensibles seguidas de valores (cédula, documento, pasaporte + número)
const idLike = src.match(/(c[eé]dula|documento|pasaporte|nit)\s*[:#]?\s*\d[\d.\s-]*/gi) || [];
if (idLike.length > 0) fail(`posibles documentos en KB: ${idLike.slice(0, 3).join(" | ")}`);
else ok("sin documentos de identidad en la KB");

// 5) El formulario de contacto tampoco debe tener email/teléfono hardcodeados
const contactPath = join(root, "components", "contact.tsx");
if (existsSync(contactPath)) {
  const contact = readFileSync(contactPath, "utf8");
  const contactEmails = contact.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi) || [];
  // Se permite placeholder genérico tipo nombre@empresa.com en inputs (no es un dato real)
  const real = contactEmails.filter((e) => !/nombre@empresa\.com/i.test(e));
  if (real.length > 0) fail(`emails reales en contact.tsx: ${[...new Set(real)].join(", ")}`);
  else ok("contact.tsx sin emails reales");
}

if (failures > 0) {
  console.error(`[check:kb] ${failures} problema(s) de privacidad. Cero tolerancia: corrige antes de desplegar.`);
  process.exit(1);
}
console.log("[check:kb] KB limpia: el bot solo puede citar contenido público + formulario.");
