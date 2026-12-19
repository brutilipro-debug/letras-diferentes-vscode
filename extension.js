'use strict';

const vscode = require('vscode');
const { converter } = require('./lib/estilos');

const COMANDOS = [
  ['letrasDiferentes.negrito', 'negrito'],
  ['letrasDiferentes.italico', 'italico'],
  ['letrasDiferentes.monospace', 'monospace'],
  ['letrasDiferentes.circulo', 'circulo'],
];

async function converterSelecao(estilo) {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    return;
  }
  const selecoes = editor.selections.filter((selecao) => !selecao.isEmpty);
  if (selecoes.length === 0) {
    vscode.window.showInformationMessage(
      'Selecione um texto primeiro para converter para letras diferentes.'
    );
    return;
  }
  await editor.edit((edicao) => {
    for (const selecao of selecoes) {
      edicao.replace(selecao, converter(editor.document.getText(selecao), estilo));
    }
  });
}

function activate(context) {
  for (const [comando, estilo] of COMANDOS) {
    context.subscriptions.push(
      vscode.commands.registerCommand(comando, () => converterSelecao(estilo))
    );
  }
}

function deactivate() {}

module.exports = { activate, deactivate };
