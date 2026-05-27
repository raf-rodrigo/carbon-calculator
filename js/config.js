export const appConfig = {
  appName: 'Calculadora de CO2',
  author: 'Rafael Rodrigo',
  developmentDate: '27 de maio de 2026'
};

export const carbonCreditPricePerTon = 120;

export const transportFactors = {
  bike: 0,
  car: 0.192,
  bus: 0.089,
  truck: 0.272,
  airplane: 0.255
};

export const transportLabels = {
  bike: 'Bicicleta',
  car: 'Carro',
  bus: 'Ônibus',
  truck: 'Caminhão',
  airplane: 'Avião'
};

export const transportEmojis = {
  bike: '🚲',
  car: '🚗',
  bus: '🚌',
  truck: '🚚',
  airplane: '✈️'
};

export const transportTips = {
  bike: [
    'Mantenha a bicicleta em bom estado para evitar esforço extra.',
    'Prefira trajetos seguros e curtos para deslocamentos urbanos.'
  ],
  car: [
    'Use carona compartilhada sempre que possível.',
    'Mantenha pneus calibrados e faça manutenção regular.'
  ],
  bus: [
    'Escolha horários e linhas com maior ocupação.',
    'Sempre que possível, combine o transporte público com caminhada ou bicicleta.'
  ],
  truck: [
    'Aumente a taxa de ocupação da carga para reduzir emissões por tonelada transportada.',
    'Planeje rotas e reduza viagens vazias.'
  ],
  airplane: [
    'Prefira voos diretos para reduzir emissões extras de decolagens e pousos.',
    'Leve menos bagagem e compense emissões com crédito de carbono.'
  ]
};