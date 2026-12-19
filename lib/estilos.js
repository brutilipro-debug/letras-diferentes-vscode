'use strict';

/**
 * Conversão de texto para estilos Unicode (letras diferentes).
 *
 * Apenas letras sem acento (a-z, A-Z) e dígitos (0-9) são convertidos,
 * porque são os caracteres que existem nos blocos Unicode usados aqui.
 * Letras acentuadas (á, ç, ã, é...), espaços, pontuação e qualquer outro
 * caractere ficam exatamente como estavam.
 *
 * Limites reais do Unicode, sem disfarce:
 * - Não existem dígitos em itálico matemático, por isso no estilo
 *   "italico" os números 0-9 permanecem sem alteração.
 * - O "h" minúsculo itálico não fica no bloco matemático (U+1D455 não é
 *   atribuído); o caractere correto é U+210E (ℎ), usado aqui.
 * - No estilo "circulo", o zero é U+24EA (⓪) e 1-9 são U+2460..U+2468.
 */

const ESTILOS = {
  // MATHEMATICAL BOLD
  negrito: { maiuscula: 0x1d400, minuscula: 0x1d41a, digito: 0x1d7ce },
  // MATHEMATICAL ITALIC (sem dígitos no Unicode)
  italico: {
    maiuscula: 0x1d434,
    minuscula: 0x1d44e,
    digito: null,
    excecoes: { h: 0x210e },
  },
  // MATHEMATICAL MONOSPACE
  monospace: { maiuscula: 0x1d670, minuscula: 0x1d68a, digito: 0x1d7f6 },
  // CIRCLED LATIN LETTER / CIRCLED DIGIT (1-9 a partir de U+2460, 0 é U+24EA)
  circulo: {
    maiuscula: 0x24b6,
    minuscula: 0x24d0,
    digito: null,
    excecoes: {
      0: 0x24ea,
      1: 0x2460,
      2: 0x2461,
      3: 0x2462,
      4: 0x2463,
      5: 0x2464,
      6: 0x2465,
      7: 0x2466,
      8: 0x2467,
      9: 0x2468,
    },
  },
};

function converterCaractere(caractere, estilo) {
  if (estilo.excecoes && Object.prototype.hasOwnProperty.call(estilo.excecoes, caractere)) {
    return String.fromCodePoint(estilo.excecoes[caractere]);
  }
  const codigo = caractere.codePointAt(0);
  if (codigo >= 0x41 && codigo <= 0x5a) {
    // A-Z
    return String.fromCodePoint(estilo.maiuscula + (codigo - 0x41));
  }
  if (codigo >= 0x61 && codigo <= 0x7a) {
    // a-z
    return String.fromCodePoint(estilo.minuscula + (codigo - 0x61));
  }
  if (codigo >= 0x30 && codigo <= 0x39 && estilo.digito !== null) {
    // 0-9, quando o estilo tem dígitos
    return String.fromCodePoint(estilo.digito + (codigo - 0x30));
  }
  return caractere;
}

/**
 * Converte `texto` para um dos estilos: 'negrito', 'italico',
 * 'monospace' ou 'circulo'. Caracteres fora de a-zA-Z0-9 não mudam.
 */
function converter(texto, nomeDoEstilo) {
  const estilo = ESTILOS[nomeDoEstilo];
  if (!estilo) {
    throw new Error(
      'Estilo desconhecido: ' + nomeDoEstilo + '. Use um de: ' + Object.keys(ESTILOS).join(', ') + '.'
    );
  }
  if (typeof texto !== 'string') {
    throw new TypeError('O texto precisa ser uma string.');
  }
  // Iterar por code point mantém emojis e pares substitutos intactos.
  return Array.from(texto, (caractere) => converterCaractere(caractere, estilo)).join('');
}

module.exports = { converter, ESTILOS };
