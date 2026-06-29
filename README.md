# Trilha Crescente - Maior Subsequência Crescente

**Grupo 5**

**Conteúdo da Disciplina**: FGA0124 - PROJETO DE ALGORITMOS - T01 - 2026.1


## Alunos

<div align = "center">
<table>
   <tr>
      <td align="center"><a href="https://github.com/HauedyWS"><img src="./hauedy.jpeg" alt="hauedy" width="150"/><br /><sub><b>Hauedy Wegener Soares</b></sub></a><br/></td>
      <td align="center"><a href="https://github.com/LeticiaResende23"><img src="./let.jpeg" alt="Leticia" width="150"/><br /><sub><b>Letícia Resende da Silva</b></sub></a><br /></td>
   </tr>
</table>


| Matrícula   | Aluno                             |
| ----------- | ----------------------------------|
| 211030792   | Hauedy Wegener Soares             |
| 211031118   | Letícia Resende da Silva          |
</div>

## Sobre o Projeto

Este projeto é o **Trilha Crescente** — uma aplicação web em formato de jogo para demonstrar o algoritmo de **Maior Subsequência Crescente**, também conhecido como **LIS** (*Longest Increasing Subsequence*), usando **programação dinâmica**.

Objetivo: permitir que o usuário visualize e pratique o funcionamento da LIS de forma interativa, escolhendo números de uma sequência e comparando sua resposta com a solução ótima calculada pela programação dinâmica.

**Como funciona:**
- A aplicação gera uma sequência aleatória de números.
- O usuário clica nos números para montar uma subsequência.
- A subsequência precisa manter a ordem original dos números.
- Cada número escolhido deve ser maior que o número anterior.
- Ao clicar em `Verificar`, a aplicação compara a resposta do usuário com a maior subsequência crescente encontrada pela DP.
- Ao clicar em `Mostrar LIS`, a aplicação seleciona automaticamente a solução ótima.
- A tabela DP mostra o tamanho da melhor subsequência crescente terminando em cada posição.

Utilidade:
- Ajuda a visualizar um problema clássico de programação dinâmica.
- Mostra como respostas parciais são armazenadas e reutilizadas.
- Facilita o entendimento do vetor `dp` e da reconstrução da resposta ótima.
- Transforma um algoritmo teórico em uma experiência prática e interativa.

## Arquitetura

- Interface: `index.html` — estrutura da aplicação, placar, controles, sequência, tabela DP e painel de explicação.
- Estilos: `styles.css` — layout, cores, responsividade e componentes visuais.
- Lógica: `script.js` — geração da sequência, seleção dos números, validação da resposta, cálculo da LIS e atualização da interface.

A organização modular torna fácil estender a aplicação, por exemplo, adicionando níveis de dificuldade, histórico de rodadas, pontuação por tempo ou visualização passo a passo do algoritmo.

## Algoritmo Implementado

Foi usada a versão iterativa da **Maior Subsequência Crescente**.

A ideia principal é calcular, para cada posição `i`, o tamanho da maior subsequência crescente que termina naquela posição:

```text
dp[i] = tamanho da maior subsequência crescente que termina em i
```

Para cada par de posições `j < i`, o algoritmo verifica:

```text
se nums[j] < nums[i]
então dp[i] pode ser dp[j] + 1
```

Além do vetor `dp`, a aplicação usa o vetor `previous`, que guarda a posição anterior usada para reconstruir a maior subsequência crescente encontrada.

Complexidade:

- Tempo: `O(n²)`
- Memória: `O(n)`

## Screenshots

<h3>Tela Principal</h3>

<p align="center">
   <img src="./tela_inicial1.png" alt="Tela principal da Trilha Crescente" width="600"/>
</p>

<p align="center">
   <img src="./tela_inicial2.png" alt="Tela principal da Trilha Crescente" width="600"/>
</p>


<h3>Selecionando os números para montar a trilha</h3>

<p align="center">
   <img src="./seleção.png" alt="Selecionando uma subsequência crescente" width="600"/>
</p>

<h3>Verificação da trilha</h3>

<p align="center">
   <img src="./verificar.png" alt="Verificação da resposta do usuário" width="600"/>
</p>

<h3>Mostrando LIS (trilha correta)</h3>

<p align="center">
   <img src="./mostrar_lis.png" alt="Maior subsequência crescente encontrada" width="600"/>
</p>

<h3>Limpar Seleção</h3>

<p align="center">
   <img src="./limpar1.png" alt="Tabela DP da aplicação" width="600"/>
</p>

<p align="center">
   <img src="./limpar2.png" alt="Tabela DP da aplicação" width="600"/>
</p>

<h3>Nova Rodada</h3>

<p align="center">
   <img src="./nova_rodada1.png" alt="Tabela DP da aplicação" width="600"/>
</p>

<p align="center">
   <img src="./nova_rodada2.png" alt="Tabela DP da aplicação" width="600"/>
</p>


## Como rodar o projeto

O projeto é uma aplicação estática em HTML/CSS/JavaScript — não precisa de backend. Há duas formas simples de abrir:

1) Abrir diretamente no navegador

- Basta abrir o arquivo `index.html` no navegador com duplo clique.

2) Servir localmente com um servidor simples (recomendado)

- Usando Python:

```bash
cd G5_Programa-o_dinamica_PA-26.1
python -m http.server 8000
```

- Abra no navegador:

```text
http://localhost:8000
```

- Alternativa: usar a extensão Live Server do VS Code e abrir `index.html` com Live Server.

## Exemplo de uso rápido

Suponha que a aplicação gere a seguinte sequência:

```text
10, 4, 8, 12, 3, 15
```

Uma subsequência crescente válida seria:

```text
4 -> 8 -> 12 -> 15
```

Ao selecionar esses números e clicar em `Verificar`, a aplicação compara a resposta com a solução ótima calculada pela programação dinâmica.

A aplicação mostra:

- Tamanho da trilha escolhida pelo usuário.
- Tamanho da melhor subsequência crescente.
- Status da resposta.
- Valores do vetor `dp`.
- Reconstrução da LIS encontrada.

## Apresentação

[Vídeo de Apresentação](https://www.youtube.com/watch?v=QbWqCUoIldY)