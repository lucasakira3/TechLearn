// src/components/Quiz.jsx
import React, { useState, useEffect } from "react";
import "../css/quiz.css";

export default function Quiz({ quiz, cursoId, aulaId, onQuizComplete }) {
  const [perguntaAtual, setPerguntaAtual] = useState(0);
  const [respostas, setRespostas] = useState({});
  const [mostrarResultado, setMostrarResultado] = useState(false);
  const [nota, setNota] = useState(0);
  const [acertos, setAcertos] = useState(0);
  const [erros, setErros] = useState(0);
  const [respostasCorretas, setRespostasCorretas] = useState({});

  // Carregar progresso salvo
  useEffect(() => {
    const key = `quiz_${cursoId}_${aulaId}`;
    const salvo = localStorage.getItem(key);
    if (salvo) {
      const dados = JSON.parse(salvo);
      if (dados.completo) {
        setMostrarResultado(true);
        setNota(dados.nota);
        setAcertos(dados.acertos);
        setErros(dados.erros);
        setRespostas(dados.respostas);
        setRespostasCorretas(dados.respostasCorretas);
      }
    }
  }, [cursoId, aulaId]);

  if (!quiz || !quiz.perguntas || quiz.perguntas.length === 0) {
    return (
      <div className="panel quiz-panel">
        <h2>📝 Quiz do Módulo</h2>
        <p className="muted">Nenhum quiz disponível para esta aula.</p>
      </div>
    );
  }

  const pergunta = quiz.perguntas[perguntaAtual];
  const totalPerguntas = quiz.perguntas.length;
  const progresso = ((perguntaAtual + 1) / totalPerguntas) * 100;

  const handleSelecionarResposta = (respostaIndex) => {
    if (mostrarResultado) return; // Não permite mudar após finalizar

    setRespostas({
      ...respostas,
      [perguntaAtual]: respostaIndex
    });
  };

  const handleProxima = () => {
    if (perguntaAtual < totalPerguntas - 1) {
      setPerguntaAtual(perguntaAtual + 1);
    } else {
      finalizarQuiz();
    }
  };

  const handleAnterior = () => {
    if (perguntaAtual > 0) {
      setPerguntaAtual(perguntaAtual - 1);
    }
  };

  const finalizarQuiz = () => {
    let acertosCount = 0;
    let errosCount = 0;
    const respostasCorretasMap = {};

    quiz.perguntas.forEach((perg, index) => {
      const respostaSelecionada = respostas[index];
      const respostaCorreta = perg.respostaCorreta;

      respostasCorretasMap[index] = respostaCorreta;

      if (respostaSelecionada !== undefined && respostaSelecionada === respostaCorreta) {
        acertosCount++;
      } else {
        errosCount++;
      }
    });

    const notaCalculada = (acertosCount / totalPerguntas) * 10;
    const notaArredondada = Math.round(notaCalculada * 10) / 10;

    setAcertos(acertosCount);
    setErros(errosCount);
    setNota(notaArredondada);
    setRespostasCorretas(respostasCorretasMap);
    setMostrarResultado(true);

    // Salvar resultado
    const key = `quiz_${cursoId}_${aulaId}`;
    localStorage.setItem(key, JSON.stringify({
      completo: true,
      nota: notaArredondada,
      acertos: acertosCount,
      erros: errosCount,
      respostas,
      respostasCorretas: respostasCorretasMap,
      data: new Date().toISOString()
    }));

    // Notificar componente pai
    if (onQuizComplete) {
      onQuizComplete({
        nota: notaArredondada,
        acertos: acertosCount,
        erros: errosCount,
        total: totalPerguntas
      });
    }
  };

  const reiniciarQuiz = () => {
    setPerguntaAtual(0);
    setRespostas({});
    setMostrarResultado(false);
    setNota(0);
    setAcertos(0);
    setErros(0);
    setRespostasCorretas({});

    // Limpar localStorage
    const key = `quiz_${cursoId}_${aulaId}`;
    localStorage.removeItem(key);
  };

  // Tela de resultados
  if (mostrarResultado) {
    return (
      <div className="panel quiz-panel">
        <h2>📝 Resultado do Quiz</h2>

        <div className="quiz-resultado">
          <div className="nota-container">
            <div className={`nota-circle ${nota >= 7 ? 'aprovado' : nota >= 5 ? 'recuperacao' : 'reprovado'}`}>
              <span className="nota-valor">{nota.toFixed(1)}</span>
              <span className="nota-max">/ 10</span>
            </div>
            <p className="nota-status">
              {nota >= 7 ? '🎉 Aprovado!' : nota >= 5 ? '⚠️ Recuperação' : '❌ Reprovado'}
            </p>
          </div>

          <div className="estatisticas-quiz">
            <div className="stat-item">
              <span className="stat-label">Acertos</span>
              <span className="stat-value acertos">{acertos}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Erros</span>
              <span className="stat-value erros">{erros}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Total</span>
              <span className="stat-value">{totalPerguntas}</span>
            </div>
          </div>

          <div className="respostas-detalhadas">
            <h3>Respostas Detalhadas</h3>
            {quiz.perguntas.map((perg, index) => {
              const respostaSelecionada = respostas[index];
              const respostaCorreta = respostasCorretas[index];
              const acertou = respostaSelecionada === respostaCorreta;

              return (
                <div key={index} className={`resposta-item ${acertou ? 'correta' : 'incorreta'}`}>
                  <div className="resposta-header">
                    <span className="resposta-numero">Pergunta {index + 1}</span>
                    <span className={`resposta-status ${acertou ? 'acerto' : 'erro'}`}>
                      {acertou ? '✓ Correto' : '✗ Incorreto'}
                    </span>
                  </div>
                  <p className="resposta-pergunta">{perg.pergunta}</p>
                  <div className="resposta-opcoes">
                    {perg.opcoes.map((opcao, opIndex) => {
                      const selecionada = respostaSelecionada === opIndex;
                      const correta = opIndex === respostaCorreta;

                      return (
                        <div
                          key={opIndex}
                          className={`opcao-resultado ${
                            correta ? 'correta' : selecionada && !correta ? 'selecionada-incorreta' : ''
                          }`}
                        >
                          {correta && <span className="badge-correta">✓ Resposta Correta</span>}
                          {selecionada && !correta && <span className="badge-incorreta">✗ Sua Resposta</span>}
                          <span>{opcao}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="quiz-acoes">
            <button className="btn btn-primary" onClick={reiniciarQuiz}>
              🔄 Refazer Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Tela do quiz em andamento
  return (
    <div className="panel quiz-panel">
      <div className="quiz-header">
        <h2>📝 Quiz do Módulo</h2>
        <span className="quiz-progress-text">
          {perguntaAtual + 1} de {totalPerguntas}
        </span>
      </div>

      <div className="quiz-progress-bar">
        <div
          className="quiz-progress-fill"
          style={{ width: `${progresso}%` }}
        />
      </div>

      <div className="quiz-pergunta">
        <h3 className="pergunta-texto">{pergunta.pergunta}</h3>

        <div className="opcoes-resposta">
          {pergunta.opcoes.map((opcao, index) => {
            const selecionada = respostas[perguntaAtual] === index;
            return (
              <button
                key={index}
                className={`opcao-btn ${selecionada ? 'selecionada' : ''}`}
                onClick={() => handleSelecionarResposta(index)}
              >
                <span className="opcao-letra">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="opcao-texto">{opcao}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="quiz-navegacao">
        <button
          className="btn btn-ghost"
          onClick={handleAnterior}
          disabled={perguntaAtual === 0}
        >
          ← Anterior
        </button>

        <span className="quiz-contador">
          {Object.keys(respostas).length} de {totalPerguntas} respondidas
        </span>

        <button
          className="btn btn-primary"
          onClick={handleProxima}
          disabled={respostas[perguntaAtual] === undefined}
        >
          {perguntaAtual === totalPerguntas - 1 ? 'Finalizar Quiz' : 'Próxima →'}
        </button>
      </div>
    </div>
  );
}

