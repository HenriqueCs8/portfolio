---
titulo: Concilia
resumo: Ferramenta em Python que cruza o extrato do banco com a planilha da empresa e aponta o que não bate.
tipo: Pessoal
quando: "2026"
ano: 2026
semLink: "Roda no computador ou em Docker, sem versão online."
codigo: https://github.com/HenriqueCs8/concilia
imagem: ../../assets/projetos/concilia.jpg
stack: [python, apis, docker, git]
extras: [pandas, FastAPI, openpyxl, pytest, GitHub Actions]
ordem: 5
---

Uma ferramenta de conciliação bancária: pega o extrato do banco e a planilha de lançamentos da empresa, cruza os dois e entrega um Excel com o que bate, o que tem valor diferente e o que só aparece de um lado. É um trabalho que muita empresa ainda faz à mão, e continua a linha das automações que fiz na Clarios.

- **Leitura:** extratos em OFX, CSV e Excel. Acha o cabeçalho mesmo com linhas de título em cima, entende colunas de entrada e saída e valores com D/C, e avisa qual linha não conseguiu ler.
- **Regras:** primeiro separa os estornos do banco. Depois casa valor e data iguais, o mesmo valor com até três dias de diferença e, por último, descrições parecidas com valor diferente, que viram divergência. Também marca lançamentos em duplicidade. Um ano de movimentos concilia em menos de um segundo.
- **Relatório:** Excel com abas de resumo, conciliado, divergente, só no banco, só na empresa e estornos.
- **Uso:** pela linha de comando, por uma página no navegador ou por uma API em FastAPI, tudo empacotado em Docker.
- **Rotina:** roda sozinha nos horários marcados, guarda log e manda o relatório por e-mail quando há algo para revisar. A senha fica fora do código.
- **Testes:** pytest com os casos difíceis, como mesmo valor em dois dias, estorno e centavos de diferença. Rodam no GitHub Actions, no Linux e no Windows, a cada push.
- **Dados:** os exemplos são gerados pelo próprio programa, nunca dados reais.
