# Letras Diferentes — Texto Estilizado

Converta o texto selecionado no VS Code para letras diferentes em Unicode, sem sair do editor e sem copiar e colar de outro lugar.

## Como usar

1. Selecione um texto no editor (seleções múltiplas também funcionam).
2. Abra a paleta de comandos (`Ctrl+Shift+P` ou `Cmd+Shift+P`) e procure por **Letras Diferentes**, ou use o menu de contexto do editor com o texto selecionado.
3. Escolha um dos quatro estilos. A seleção é substituída no lugar, e `Ctrl+Z` desfaz como qualquer edição.

## Estilos

| Comando | Exemplo: `Ola Mundo 123` |
| --- | --- |
| Negrito | 𝐎𝐥𝐚 𝐌𝐮𝐧𝐝𝐨 𝟏𝟐𝟑 |
| Itálico | 𝑂𝑙𝑎 𝑀𝑢𝑛𝑑𝑜 123 |
| Monospace | 𝙾𝚕𝚊 𝙼𝚞𝚗𝚍𝚘 𝟷𝟸𝟹 |
| Letras em círculo | Ⓞⓛⓐ Ⓜⓤⓝⓓⓞ ①②③ |

## O que é convertido, e o que não é

Estes estilos não são fontes: são caracteres Unicode diferentes, dos blocos matemático e de letras em círculo. Por isso eles continuam estilizados quando você cola o texto em outros lugares, mas também herdam os limites desses blocos:

- Só letras sem acento (`a-z`, `A-Z`) e dígitos (`0-9`) são convertidos. Letras acentuadas como á, ç, ã e é não existem nesses blocos, então ficam exatamente como estavam — por exemplo, `ação` em negrito vira 𝐚çã𝐨. Espaços, pontuação e emojis também não mudam.
- Não existem dígitos em itálico matemático no Unicode, por isso no estilo itálico os números permanecem comuns, como mostra a tabela acima.
- O `h` minúsculo itálico usa o caractere correto ℎ (U+210E), porque a posição dele no bloco matemático nunca foi atribuída.
- Como são caracteres diferentes, busca, leitores de tela e ordenação podem não reconhecer o texto estilizado como as letras comuns. Use para títulos, apelidos e destaques, não para código nem para texto que precisa ser pesquisado.

## Privacidade

Tudo acontece localmente, no seu editor. A extensão não faz nenhuma chamada de rede, não tem telemetria, não coleta dados e não tem dependências.

## Mais estilos no navegador

Para outros estilos, símbolos e letras para copiar e colar sem instalar nada, use esta ferramenta gratuita: [converter texto para letras estilizadas](https://utiliprobr.com/letras-diferentes).

## Licença

MIT.
