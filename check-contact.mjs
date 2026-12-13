// Test de validación del formulario de contacto (sin red).
// Uso: npm run test:contact
import assert from "node:assert/strict";
import { validateContact } from "./lib/contact.ts";

const base = {
  name: "Ana Pérez",
  email: "ana@empresa.com",
  company: "Acme",
  phone: "+57 300 123 4567",
  service: "Proyecto freelance",
  message: "Quiero automatizar mi inventario, ¿hablamos?",
  website: "",
  consent: true,
};

const CASES = [
  ["válido", base, true, null],
  ["nombre corto", { ...base, name: "A" }, false, "name"],
  ["email inválido", { ...base, email: "no-es-email" }, false, "email"],
  ["mensaje corto", { ...base, message: "hola" }, false, "message"],
  ["sin consentimiento", { ...base, consent: false }, false, "consent"],
  ["honeypot lleno (bot)", { ...base, website: "http://spam.example" }, false, "honeypot"],
  ["teléfono inválido", { ...base, phone: "abc" }, false, "phone"],
  ["sin servicio", { ...base, service: "" }, false, "service"],
  ["opcionales vacíos", { ...base, company: "", phone: "" }, true, null],
];

let pass = 0;
for (const [label, input, wantOk, wantField] of CASES) {
  const r = validateContact(input);
  try {
    assert.equal(r.ok, wantOk, `ok esperado ${wantOk}`);
    if (!wantOk && wantField === "honeypot") assert.equal(r.code, "honeypot");
    else if (!wantOk) assert.equal(r.field, wantField);
    pass++;
    console.log(`ok   ${label}`);
  } catch (e) {
    console.error(`FAIL ${label}:`, e.message);
    process.exitCode = 1;
  }
}
console.log(`\n${pass}/${CASES.length} casos OK`);
