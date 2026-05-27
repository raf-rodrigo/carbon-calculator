import { carbonCreditPricePerTon, transportFactors, transportLabels } from './config.js';

function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

function calculateCreditPrice(emissions) {
  return (emissions / 1000) * carbonCreditPricePerTon;
}

export function calculateCarbonFootprint(distance, selectedTransports) {
  if (!Number.isFinite(distance) || distance <= 0 || !selectedTransports.length) {
    return [];
  }

  return selectedTransports.map((transport) => {
    const factor = transportFactors[transport] ?? 0;
    const emissions = distance * factor;

    return {
      transport,
      label: transportLabels[transport] ?? transport,
      factor,
      emissions,
      carbonCredit: emissions,
      carbonCreditPricePerTon,
      creditCost: calculateCreditPrice(emissions),
      finalPrice: calculateCreditPrice(emissions)
    };
  }).sort((firstItem, secondItem) => firstItem.emissions - secondItem.emissions);
}

export function calculateAllTransportComparisons(distance, excludedTransport) {
  if (!Number.isFinite(distance) || distance <= 0) {
    return [];
  }

  return Object.keys(transportFactors)
    .filter((transport) => transport !== excludedTransport)
    .map((transport) => {
      const factor = transportFactors[transport] ?? 0;
      const emissions = distance * factor;
      const creditCost = calculateCreditPrice(emissions);

      return {
        transport,
        label: transportLabels[transport] ?? transport,
        factor,
        emissions,
        carbonCredit: emissions,
        carbonCreditPricePerTon,
        creditCost,
        finalPrice: creditCost
      };
    })
    .sort((firstItem, secondItem) => firstItem.emissions - secondItem.emissions);
}