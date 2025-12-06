// src/utils/userProgress.js
// Utilitários para gerenciar progresso do usuário

import { getSessionUserEmail, readUsers } from "./auth";
import { getCourseProgress } from "./courseProgress";
import { cursosDB } from "../assets/cursos";

const LS_ULTIMAS_AULAS = "gs2_ultimas_aulas";

/**
 * Salva uma aula como última acessada
 */
export function salvarUltimaAula(cursoId, aulaId, aulaTitulo) {
  const email = getSessionUserEmail();
  if (!email) return;

  const key = `${LS_ULTIMAS_AULAS}_${email}`;
  const ultimas = JSON.parse(localStorage.getItem(key) || "[]");
  
  // Remove se já existe
  const filtradas = ultimas.filter(a => !(a.cursoId === cursoId && a.aulaId === aulaId));
  
  // Adiciona no início
  const nova = {
    cursoId,
    aulaId,
    aulaTitulo,
    cursoTitulo: cursosDB[cursoId]?.title || "Curso",
    data: new Date().toISOString(),
    progress: getCourseProgress(cursoId, 0)
  };
  
  filtradas.unshift(nova);
  
  // Mantém apenas as 5 mais recentes
  const limitadas = filtradas.slice(0, 5);
  localStorage.setItem(key, JSON.stringify(limitadas));
}

/**
 * Obtém as últimas aulas acessadas do usuário
 */
export function obterUltimasAulas() {
  const email = getSessionUserEmail();
  if (!email) return [];

  const key = `${LS_ULTIMAS_AULAS}_${email}`;
  const ultimas = JSON.parse(localStorage.getItem(key) || "[]");
  
  // Atualiza progresso de cada aula
  return ultimas.map(aula => ({
    ...aula,
    progress: getCourseProgress(aula.cursoId, aula.progress),
    url: `/curso/${aula.cursoId}/aula/${aula.aulaId}`
  }));
}

/**
 * Calcula XP total do usuário
 */
export function calcularXPTotal(email) {
  const users = readUsers();
  const user = users[email?.toLowerCase()];
  if (!user) return 0;

  // XP baseado em cursos concluídos e progresso
  let xp = 0;
  
  // XP por curso concluído (100 XP cada)
  if (user.cursosConcluidos) {
    xp += user.cursosConcluidos.length * 100;
  }
  
  // XP por progresso em cursos ativos (proporcional)
  if (user.cursosAtivos) {
    user.cursosAtivos.forEach(cursoId => {
      const progress = getCourseProgress(cursoId, 0);
      xp += Math.floor(progress * 0.5); // 0.5 XP por % de progresso
    });
  }
  
  // XP armazenado (se houver)
  if (user.xpTotal) {
    xp += user.xpTotal;
  }
  
  return xp;
}

/**
 * Calcula nível do usuário baseado em XP
 */
export function calcularNivel(xp) {
  // Cada nível requer 500 XP
  return Math.floor(xp / 500) + 1;
}

/**
 * Obtém cursos ativos do usuário
 */
export function obterCursosAtivos(email) {
  const users = readUsers();
  const user = users[email?.toLowerCase()];
  if (!user) return [];

  const todosCursos = Object.values(cursosDB);
  
  // Cursos com progresso > 0 e < 100
  return todosCursos.filter(curso => {
    const progress = getCourseProgress(curso.id, 0);
    return progress > 0 && progress < 100;
  });
}

/**
 * Obtém cursos concluídos do usuário
 */
export function obterCursosConcluidos(email) {
  const users = readUsers();
  const user = users[email?.toLowerCase()];
  if (!user) return [];

  const todosCursos = Object.values(cursosDB);
  
  // Cursos com progresso = 100
  return todosCursos.filter(curso => {
    const progress = getCourseProgress(curso.id, 0);
    return progress === 100;
  });
}

