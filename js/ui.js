import { getRouteDistance } from './routes-data.js';
import { calculateAllTransportComparisons, calculateCarbonFootprint } from './calculator.js';
import { transportEmojis, transportTips } from './config.js';

export function initUI() {
  const originSelect = document.querySelector('#origin');
  const destinationSelect = document.querySelector('#destination');
  const distanceStep = document.querySelector('#step-distance');
  const transportStep = document.querySelector('#step-transport');
  const resultsStep = document.querySelector('#step-results');
  const distanceInput = document.querySelector('#distance');
  const calculateButton = document.querySelector('#calculate-button');
  const compareButton = document.querySelector('#compare-button');
  const resultsContainer = document.querySelector('#results');
  const comparisonResultsContainer = document.querySelector('#comparison-results');
  const transportInputs = Array.from(document.querySelectorAll('input[name="transport"]'));

  if (!originSelect || !destinationSelect || !distanceStep || !transportStep || !resultsStep || !distanceInput || !calculateButton || !compareButton || !resultsContainer || !comparisonResultsContainer) {
    return;
  }

  const showStep = (stepElement) => {
    stepElement.hidden = false;
    stepElement.classList.remove('is-hidden');
  };

  const hideStep = (stepElement) => {
    stepElement.hidden = true;
    stepElement.classList.add('is-hidden');
  };

  const updateSelectedTransportState = () => {
    calculateButton.disabled = !transportInputs.some((input) => input.checked);
    compareButton.disabled = true;
  };

  const resetComparisonView = () => {
    comparisonResultsContainer.innerHTML = '';
    comparisonResultsContainer.hidden = true;
    compareButton.hidden = true;
    compareButton.disabled = true;
  };

  const updateRouteFlow = () => {
    const origin = originSelect.value;
    const destination = destinationSelect.value;
    const distance = getRouteDistance(origin, destination);

    if (distance === null) {
      distanceInput.value = '';
      resultsContainer.innerHTML = 'Selecione origem, destino, distância e um meio de transporte para ver o resultado.';
      resetComparisonView();
      hideStep(distanceStep);
      hideStep(transportStep);
      hideStep(resultsStep);
      calculateButton.disabled = true;
      return;
    }

    distanceInput.value = String(distance);
    showStep(distanceStep);
    showStep(transportStep);
    hideStep(resultsStep);
    updateSelectedTransportState();
    resetComparisonView();
  };

  const renderResults = () => {
    const distance = Number(distanceInput.value);
    const selectedTransports = transportInputs
      .filter((input) => input.checked)
      .map((input) => input.value);

    const results = calculateCarbonFootprint(distance, selectedTransports);

    if (!results.length) {
      resultsContainer.innerHTML = '<p>Selecione pelo menos um meio de transporte para comparar.</p>';
      resetComparisonView();
      showStep(resultsStep);
      return;
    }

    const primaryResult = results[0];

    resultsContainer.dataset.transport = primaryResult.transport;
    resultsContainer.innerHTML = `
      <article class="result-item result-item-primary">
        <h3>${transportEmojis[primaryResult.transport] ?? '♻️'} ${primaryResult.label}</h3>
        <p><strong>Consumo:</strong> ${primaryResult.emissions.toFixed(2)} kg de CO2</p>
        <p><strong>Crédito de carbono a comprar:</strong> ${primaryResult.carbonCredit.toFixed(2)} kg de CO2</p>
        <p><strong>Preço do crédito de carbono por tonelada:</strong> ${primaryResult.carbonCreditPricePerTon.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
        <p><strong>Preço final estimado:</strong> ${primaryResult.finalPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
        <p><strong>Rota:</strong> ${originSelect.options[originSelect.selectedIndex].text} → ${destinationSelect.options[destinationSelect.selectedIndex].text}</p>
        <p><strong>Distância:</strong> ${distance.toFixed(0)} km</p>
        <div class="tips-list">
          <strong>Dicas para reduzir a emissão:</strong>
          <ul>
            ${(transportTips[primaryResult.transport] ?? []).map((tip) => `<li>${tip}</li>`).join('')}
          </ul>
        </div>
      </article>
    `;

    comparisonResultsContainer.hidden = true;
    comparisonResultsContainer.innerHTML = '';
    compareButton.hidden = false;
    compareButton.disabled = false;

    showStep(resultsStep);
  };

  const renderComparison = () => {
    const distance = Number(distanceInput.value);
    const excludedTransport = resultsContainer.dataset.transport;
    const comparisons = calculateAllTransportComparisons(distance, excludedTransport);

    if (!comparisons.length) {
      return;
    }

    comparisonResultsContainer.hidden = false;
    comparisonResultsContainer.innerHTML = `
      <div class="results-list">
        ${comparisons.map((item) => `
          <article class="result-item">
            <h3>${transportEmojis[item.transport] ?? '♻️'} ${item.label}</h3>
            <p><strong>Consumo:</strong> ${item.emissions.toFixed(2)} kg de CO2</p>
            <p><strong>Crédito de carbono:</strong> ${item.carbonCredit.toFixed(2)} kg de CO2</p>
            <p><strong>Preço do crédito de carbono por tonelada:</strong> ${item.carbonCreditPricePerTon.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
            <p><strong>Preço final estimado:</strong> ${item.finalPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
            <div class="tips-list">
              <strong>Dicas para reduzir a emissão:</strong>
              <ul>
                ${(transportTips[item.transport] ?? []).map((tip) => `<li>${tip}</li>`).join('')}
              </ul>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  };

  originSelect.addEventListener('change', updateRouteFlow);
  destinationSelect.addEventListener('change', updateRouteFlow);
  transportInputs.forEach((input) => {
    input.addEventListener('change', () => {
      updateSelectedTransportState();
      resetComparisonView();
    });
  });

  calculateButton.addEventListener('click', renderResults);
  compareButton.addEventListener('click', renderComparison);

  updateRouteFlow();
  updateSelectedTransportState();
}