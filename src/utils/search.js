// src/utils/search.js
// Sistema de busca da plataforma

import { cursosDB } from "../assets/cursos";
import { getTopicos } from "../assets/forum";
import { getSessionUserEmail } from "./auth";
import { getCourseProgress } from "./courseProgress";

/**
 * Busca cursos por termo
 */
export function buscarCursos(termo) {
  if (!termo || termo.trim().length < 2) return [];

  const termoLower = termo.toLowerCase().trim();
  const todosCursos = Object.values(cursosDB);

  return todosCursos.filter(curso => {
    const tituloMatch = curso.title.toLowerCase().includes(termoLower);
    const autorMatch = curso.author.toLowerCase().includes(termoLower);
    const tagsMatch = curso.tags.some(tag => tag.toLowerCase().includes(termoLower));
    const descricaoMatch = curso.description?.toLowerCase().includes(termoLower);

    return tituloMatch || autorMatch || tagsMatch || descricaoMatch;
  }).slice(0, 10); // Limita a 10 resultados
}

/**
 * Busca tópicos do fórum por termo
 */
export function buscarTopicos(termo) {
  if (!termo || termo.trim().length < 2) return [];

  const termoLower = termo.toLowerCase().trim();
  const topicos = getTopicos();

  return topicos.filter(topico => {
    const tituloMatch = topico.titulo.toLowerCase().includes(termoLower);
    const conteudoMatch = topico.conteudo.toLowerCase().includes(termoLower);
    const tagsMatch = topico.tags?.some(tag => tag.toLowerCase().includes(termoLower));
    const categoriaMatch = topico.categoria?.toLowerCase().includes(termoLower);

    return tituloMatch || conteudoMatch || tagsMatch || categoriaMatch;
  }).slice(0, 10); // Limita a 10 resultados
}

/**
 * Busca geral (cursos + tópicos)
 */
export function buscarGeral(termo) {
  return {
    cursos: buscarCursos(termo),
    topicos: buscarTopicos(termo)
  };
}

