// src/utils/mencionar.js
// Utilitário para processar menções (@) em comentários

import { readUsers } from "./auth";
import { getIdToEmail } from "./initUsers";
import { notificarMarcacao } from "./notificacoes";

/**
 * Processa menções (@nome) em um texto e retorna o texto processado
 * Também envia notificações para usuários mencionados
 */
export function processarMencoes(texto, emailQuemMencionou, nomeQuemMencionou, topicoId, topicoTitulo) {
  if (!texto) return texto;

  const users = readUsers();
  const idToEmail = getIdToEmail();
  const usuariosMencionados = new Set();

  // Regex para encontrar @menções
  const regex = /@(\w+)/g;
  let match;
  let textoProcessado = texto;

  while ((match = regex.exec(texto)) !== null) {
    const nomeMencionado = match[1];
    
    // Buscar usuário por nome (case insensitive)
    const usuarioEncontrado = Object.values(users).find(u => 
      u.nome.toLowerCase().includes(nomeMencionado.toLowerCase()) ||
      u.email.toLowerCase().includes(nomeMencionado.toLowerCase())
    );

    if (usuarioEncontrado && !usuariosMencionados.has(usuarioEncontrado.email)) {
      usuariosMencionados.add(usuarioEncontrado.email);
      
      // Enviar notificação
      notificarMarcacao(
        usuarioEncontrado.email,
        emailQuemMencionou,
        nomeQuemMencionou,
        topicoId,
        topicoTitulo
      );
    }
  }

  return textoProcessado;
}

/**
 * Extrai menções de um texto
 */
export function extrairMencoes(texto) {
  if (!texto) return [];
  
  const regex = /@(\w+)/g;
  const mencoes = [];
  let match;
  
  while ((match = regex.exec(texto)) !== null) {
    mencoes.push(match[1]);
  }
  
  return mencoes;
}

