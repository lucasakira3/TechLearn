// Banco dinâmico de progresso dos cursos no localStorage (por usuário)
const LS_COURSES_PROGRESS = "gs2_course_progress";

import { getSessionUserEmail } from "./auth";

function getProgressKey(email) {
  return email ? `${LS_COURSES_PROGRESS}_${email.toLowerCase()}` : LS_COURSES_PROGRESS;
}

function readProgress(email) {
  try {
    const key = getProgressKey(email);
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeProgress(db, email) {
  const key = getProgressKey(email);
  localStorage.setItem(key, JSON.stringify(db));
}

// Salva o progresso de um curso (ex: 100%)
export function setCourseProgress(courseId, value) {
  const email = getSessionUserEmail();
  if (!email) return; // Não salva se não estiver logado
  
  const progress = readProgress(email);
  progress[courseId] = value;
  writeProgress(progress, email);
}

// Retorna o progresso dinâmico caso exista, senão usa o default
export function getCourseProgress(courseId, fallbackValue = 0) {
  const email = getSessionUserEmail();
  if (!email) return 0; // Retorna 0 se não estiver logado
  
  const progress = readProgress(email);
  return progress[courseId] ?? fallbackValue;
}

// Retorna todos os progressos
export function getAllProgress() {
  const email = getSessionUserEmail();
  return readProgress(email);
}
