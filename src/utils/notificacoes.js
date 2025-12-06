// src/utils/notificacoes.js
// Sistema de notificações do fórum

const LS_NOTIFICACOES_KEY = "gs2_notificacoes";

/**
 * Adiciona uma notificação
 */
export function adicionarNotificacao(notificacao) {
  try {
    // Obter todas as notificações do localStorage (não filtradas por usuário)
    const todas = JSON.parse(localStorage.getItem(LS_NOTIFICACOES_KEY) || '[]');
    const novaNotificacao = {
      id: Date.now(),
      ...notificacao,
      lida: false,
      data: new Date().toISOString()
    };
    todas.unshift(novaNotificacao);
    localStorage.setItem(LS_NOTIFICACOES_KEY, JSON.stringify(todas));
    return novaNotificacao;
  } catch (e) {
    console.warn("Erro ao adicionar notificação", e);
    return null;
  }
}

/**
 * Obtém todas as notificações de um usuário
 */
export function obterNotificacoes(emailUsuario) {
  try {
    if (!emailUsuario) return [];
    const todas = JSON.parse(localStorage.getItem(LS_NOTIFICACOES_KEY) || '[]');
    return todas.filter(n => n.para && n.para.toLowerCase() === emailUsuario.toLowerCase());
  } catch (e) {
    console.warn("Erro ao obter notificações", e);
    return [];
  }
}

/**
 * Obtém notificações não lidas
 */
export function obterNotificacoesNaoLidas(emailUsuario) {
  return obterNotificacoes(emailUsuario).filter(n => !n.lida);
}

/**
 * Marca notificação como lida
 */
export function marcarComoLida(idNotificacao, emailUsuario) {
  try {
    const todas = JSON.parse(localStorage.getItem(LS_NOTIFICACOES_KEY) || '[]');
    const atualizadas = todas.map(n => {
      if (n.id === idNotificacao && n.para === emailUsuario) {
        return { ...n, lida: true };
      }
      return n;
    });
    localStorage.setItem(LS_NOTIFICACOES_KEY, JSON.stringify(atualizadas));
  } catch (e) {
    console.warn("Erro ao marcar notificação como lida", e);
  }
}

/**
 * Marca todas as notificações como lidas
 */
export function marcarTodasComoLidas(emailUsuario) {
  try {
    const todas = JSON.parse(localStorage.getItem(LS_NOTIFICACOES_KEY) || '[]');
    const atualizadas = todas.map(n => {
      if (n.para === emailUsuario && !n.lida) {
        return { ...n, lida: true };
      }
      return n;
    });
    localStorage.setItem(LS_NOTIFICACOES_KEY, JSON.stringify(atualizadas));
  } catch (e) {
    console.warn("Erro ao marcar todas como lidas", e);
  }
}

/**
 * Remove uma notificação
 */
export function removerNotificacao(idNotificacao, emailUsuario) {
  try {
    const todas = JSON.parse(localStorage.getItem(LS_NOTIFICACOES_KEY) || '[]');
    const filtradas = todas.filter(n => !(n.id === idNotificacao && n.para === emailUsuario));
    localStorage.setItem(LS_NOTIFICACOES_KEY, JSON.stringify(filtradas));
  } catch (e) {
    console.warn("Erro ao remover notificação", e);
  }
}

/**
 * Conta notificações não lidas
 */
export function contarNotificacoesNaoLidas(emailUsuario) {
  return obterNotificacoesNaoLidas(emailUsuario).length;
}

/**
 * Notifica quando alguém responde um post do usuário
 */
export function notificarRespostaPost(emailAutorPost, emailQuemRespondeu, nomeQuemRespondeu, topicoId, topicoTitulo) {
  if (!emailAutorPost || !emailQuemRespondeu) return;
  if (emailAutorPost.toLowerCase() === emailQuemRespondeu.toLowerCase()) return; // Não notificar a si mesmo
  
  adicionarNotificacao({
    tipo: "resposta_post",
    para: emailAutorPost.toLowerCase(),
    de: emailQuemRespondeu.toLowerCase(),
    nomeDe: nomeQuemRespondeu,
    topicoId: topicoId,
    topicoTitulo: topicoTitulo,
    mensagem: `${nomeQuemRespondeu} respondeu seu post "${topicoTitulo}"`
  });
}

/**
 * Notifica quando alguém marca o usuário em um comentário
 */
export function notificarMarcacao(emailMarcado, emailQuemMarcou, nomeQuemMarcou, topicoId, topicoTitulo) {
  if (!emailMarcado || !emailQuemMarcou) return;
  if (emailMarcado.toLowerCase() === emailQuemMarcou.toLowerCase()) return; // Não notificar a si mesmo
  
  adicionarNotificacao({
    tipo: "marcacao",
    para: emailMarcado.toLowerCase(),
    de: emailQuemMarcou.toLowerCase(),
    nomeDe: nomeQuemMarcou,
    topicoId: topicoId,
    topicoTitulo: topicoTitulo,
    mensagem: `${nomeQuemMarcou} te marcou em um comentário no tópico "${topicoTitulo}"`
  });
}

/**
 * Notifica quando alguém publica em um tópico que o usuário segue
 */
export function notificarPublicacaoTopicoSeguido(emailSeguidor, emailQuemPublicou, nomeQuemPublicou, topicoId, topicoTitulo) {
  if (emailSeguidor === emailQuemPublicou) return; // Não notificar a si mesmo
  
  adicionarNotificacao({
    tipo: "topico_seguido",
    para: emailSeguidor,
    de: emailQuemPublicou,
    nomeDe: nomeQuemPublicou,
    topicoId: topicoId,
    topicoTitulo: topicoTitulo,
    mensagem: `${nomeQuemPublicou} publicou no tópico "${topicoTitulo}" que você segue`
  });
}

