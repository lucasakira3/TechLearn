// src/utils/certificadoPDF.js
// Utilitário para gerar PDF do certificado

/**
 * Gera um PDF do certificado usando a API de impressão do navegador
 */
export function gerarPDFCertificado(cert, usuario) {
  // Abrir a página do certificado em nova aba
  const url = `/certificado/${cert.id}`;
  const novaAba = window.open(url, '_blank');
  
  // Aguardar a página carregar e então acionar impressão
  if (novaAba) {
    novaAba.addEventListener('load', () => {
      setTimeout(() => {
        novaAba.print();
      }, 1000);
    });
  }
}

/**
 * Gera um PDF usando html2pdf (se disponível) ou redireciona para impressão
 */
export function downloadPDFCertificado(cert, usuario) {
  // Abrir a página do certificado em nova aba
  const url = `${window.location.origin}/certificado/${cert.id}`;
  const novaAba = window.open(url, '_blank');
  
  // Aguardar um pouco e mostrar instruções
  if (novaAba) {
    setTimeout(() => {
      // Tentar acionar impressão automaticamente
      try {
        novaAba.focus();
        setTimeout(() => {
          novaAba.print();
        }, 1000);
      } catch (e) {
        // Se não conseguir, mostrar instruções
        alert('Para salvar como PDF:\n1. Use Ctrl+P (ou Cmd+P no Mac)\n2. Escolha "Salvar como PDF" como destino\n3. Clique em Salvar');
      }
    }, 500);
  }
}

