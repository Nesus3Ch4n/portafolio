// Test de regresión del motor de respuestas (sin navegador).
// Uso: npm run test:kb
import assert from "node:assert/strict";
import { findAnswer } from "./lib/assistant-kb.ts";

const CASES = [
  ["hola", "Saludo"],
  ["Háblame de barena", "Proyecto Barena"],
  ["tienes whatsapp?", "Contacto"],
  ["que es RLS?", "Contacto"],
  ["como hiciste las migraciones?", "Contacto"],
  ["que arquitectura usas?", "Contacto"],
  ["donde estudiaste", "Formación"],
  ["cuanto cuesta un proyecto?", "Servicios"],
  ["asdfgh qwerty", "Sugerencia"],
  ["hablame de tus estudios", "Formación"],
  ["TIENES GITHUB?", "Contacto"],
  ["cuentame de la maestria", "Formación"],
  ["gracias", "Despedida"],
  ["que sabes hacer?", "Proyectos"],
];

let pass = 0;
for (const [q, expected] of CASES) {
  const got = findAnswer(q).answer.source;
  try {
    assert.equal(got, expected);
    pass++;
    console.log(`ok   ${JSON.stringify(q)} -> ${got}`);
  } catch {
    console.error(`FAIL ${JSON.stringify(q)}: esperado "${expected}", dio "${got}"`);
    process.exitCode = 1;
  }
}
console.log(`\n${pass}/${CASES.length} casos OK`);
