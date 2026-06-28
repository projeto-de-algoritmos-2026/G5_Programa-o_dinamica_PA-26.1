const state = {
  sequenceLength: 12,
  numbers: [],
  selected: [],
  optimal: [],
  dp: [],
  previous: [],
  comparisons: 0,
  solved: false
};

const els = {
  playerScore: document.querySelector("#playerScore"),
  optimalScore: document.querySelector("#optimalScore"),
  statusScore: document.querySelector("#statusScore"),
  lengthInput: document.querySelector("#lengthInput"),
  decreaseLength: document.querySelector("#decreaseLength"),
  increaseLength: document.querySelector("#increaseLength"),
  checkSolution: document.querySelector("#checkSolution"),
  showOptimal: document.querySelector("#showOptimal"),
  newRound: document.querySelector("#newRound"),
  clearSelection: document.querySelector("#clearSelection"),
  resultBox: document.querySelector("#resultBox"),
  sequenceTrack: document.querySelector("#sequenceTrack"),
  chosenSequence: document.querySelector("#chosenSequence"),
  dpTable: document.querySelector("#dpTable"),
  dpSummary: document.querySelector("#dpSummary")
};

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateSequence(length) {
  const nums = [];
  for (let i = 0; i < length; i++) {
    nums.push(randomInt(4, 94));
  }
  return nums;
}

function solveLis(numbers) {
  const n = numbers.length;
  const dp = Array(n).fill(1);
  const previous = Array(n).fill(-1);
  let comparisons = 0;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      comparisons++;
      if (numbers[j] < numbers[i] && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
        previous[i] = j;
      }
    }
  }

  let end = 0;
  for (let i = 1; i < n; i++) {
    if (dp[i] > dp[end]) end = i;
  }

  const optimal = [];
  while (end !== -1) {
    optimal.push(end);
    end = previous[end];
  }

  return {
    dp,
    previous,
    optimal: optimal.reverse(),
    comparisons
  };
}

function startRound() {
  state.sequenceLength = clampLength(els.lengthInput.value);
  state.numbers = generateSequence(state.sequenceLength);
  state.selected = [];
  state.solved = false;
  recalculate();
  els.resultBox.className = "result-box";
  els.resultBox.textContent = "Clique nos numeros em ordem para montar uma subsequencia crescente.";
  render();
}

function recalculate() {
  const result = solveLis(state.numbers);
  state.dp = result.dp;
  state.previous = result.previous;
  state.optimal = result.optimal;
  state.comparisons = result.comparisons;
}

function clampLength(value) {
  return Math.max(8, Math.min(18, Number(value) || 12));
}

function selectedValues() {
  return state.selected.map((index) => state.numbers[index]);
}

function isSelectionOrdered() {
  return state.selected.every((index, position) => position === 0 || state.selected[position - 1] < index);
}

function isSelectionIncreasing() {
  const values = selectedValues();
  return values.every((value, position) => position === 0 || values[position - 1] < value);
}

function selectionStatus() {
  if (!isSelectionOrdered()) return "fora da ordem";
  if (!isSelectionIncreasing()) return "nao crescente";
  return "valida";
}

function toggleNumber(index) {
  const existing = state.selected.indexOf(index);
  if (existing >= 0) {
    state.selected.splice(existing, 1);
  } else {
    state.selected.push(index);
    state.selected.sort((a, b) => a - b);
  }
  state.solved = false;
  render();
}

function renderTrack() {
  const optimalSet = new Set(state.optimal);
  const selectedSet = new Set(state.selected);
  els.sequenceTrack.innerHTML = "";

  state.numbers.forEach((number, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "number-card";
    if (selectedSet.has(index)) button.classList.add("selected");
    if (state.solved && optimalSet.has(index)) button.classList.add("optimal");
    button.addEventListener("click", () => toggleNumber(index));
    button.innerHTML = `
      <span class="index">#${index + 1}</span>
      <strong>${number}</strong>
      <span class="dp-pill">DP ${state.dp[index]}</span>
    `;
    els.sequenceTrack.appendChild(button);
  });
}

function renderChosen() {
  const values = selectedValues();
  if (values.length === 0) {
    els.chosenSequence.textContent = "Nenhum numero escolhido.";
    return;
  }
  els.chosenSequence.textContent = values.join(" -> ");
}

function renderDpTable() {
  const optimalSet = new Set(state.optimal);
  els.dpTable.innerHTML = "";

  state.numbers.forEach((number, index) => {
    const cell = document.createElement("div");
    cell.className = "dp-cell";
    if (optimalSet.has(index) && state.solved) cell.classList.add("optimal");
    const previousText = state.previous[index] === -1 ? "-" : `#${state.previous[index] + 1}`;
    cell.innerHTML = `
      <span>pos ${index + 1}</span>
      <strong>${number}</strong>
      <small>dp=${state.dp[index]} | prev=${previousText}</small>
    `;
    els.dpTable.appendChild(cell);
  });
}

function renderSummary() {
  const status = selectionStatus();
  els.playerScore.textContent = state.selected.length;
  els.optimalScore.textContent = state.solved ? state.optimal.length : "?";
  els.statusScore.textContent = status === "valida" ? "Valida" : "Ajustar";
  els.lengthInput.value = state.sequenceLength;

  const lisValues = state.optimal.map((index) => state.numbers[index]).join(" -> ");
  els.dpSummary.innerHTML = `
    <div><strong>Estados:</strong> ${state.numbers.length} posicoes com melhor final conhecido.</div>
    <div><strong>Comparacoes:</strong> ${state.comparisons} pares avaliados no duplo loop.</div>
    <div><strong>Melhor tamanho:</strong> ${state.optimal.length}.</div>
    <div><strong>LIS encontrada:</strong> ${state.solved ? lisValues : "oculta ate verificar ou mostrar"}.</div>
  `;
}

function render() {
  renderTrack();
  renderChosen();
  renderDpTable();
  renderSummary();
}

function checkSolution() {
  state.solved = true;
  const status = selectionStatus();
  els.resultBox.className = "result-box";

  if (state.selected.length === 0) {
    els.resultBox.classList.add("warning");
    els.resultBox.textContent = "Escolha pelo menos um numero para formar uma subsequencia.";
  } else if (status !== "valida") {
    els.resultBox.classList.add("error");
    els.resultBox.textContent = "Sua escolha precisa manter a ordem original e crescer estritamente.";
  } else if (state.selected.length === state.optimal.length) {
    els.resultBox.classList.add("success");
    els.resultBox.textContent = `Perfeito: sua subsequencia tem tamanho ${state.selected.length}, igual ao otimo da DP.`;
  } else {
    els.resultBox.classList.add("warning");
    els.resultBox.textContent = `Sua subsequencia tem tamanho ${state.selected.length}. A maior possivel tem tamanho ${state.optimal.length}.`;
  }

  render();
}

function showOptimal() {
  state.solved = true;
  state.selected = [...state.optimal];
  const values = selectedValues().join(" -> ");
  els.resultBox.className = "result-box success";
  els.resultBox.textContent = `LIS aplicada: ${values}.`;
  render();
}

function clearSelection() {
  state.selected = [];
  state.solved = false;
  els.resultBox.className = "result-box";
  els.resultBox.textContent = "Selecao limpa. Monte uma nova subsequencia.";
  render();
}

function updateLength(nextValue) {
  state.sequenceLength = clampLength(nextValue);
  els.lengthInput.value = state.sequenceLength;
  startRound();
}

els.checkSolution.addEventListener("click", checkSolution);
els.showOptimal.addEventListener("click", showOptimal);
els.newRound.addEventListener("click", startRound);
els.clearSelection.addEventListener("click", clearSelection);
els.decreaseLength.addEventListener("click", () => updateLength(state.sequenceLength - 1));
els.increaseLength.addEventListener("click", () => updateLength(state.sequenceLength + 1));
els.lengthInput.addEventListener("change", (event) => updateLength(event.target.value));

startRound();