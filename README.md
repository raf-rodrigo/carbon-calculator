# Calculadora de CO2

## Visão Geral
Este projeto tem como objetivo calcular e comparar o consumo estimado de CO2 em diferentes meios de transporte, considerando bicicleta, carro, ônibus, caminhão e avião. A proposta é apresentar o consumo estimado, o crédito de carbono necessário e a comparação entre as opções de viagem.

## Autoria
O projeto foi desenvolvido em conjunto com o desenvolvedor e com o GitHub Copilot.

## Estrutura do Projeto
- `index.html`: estrutura principal da interface.
- `css/style.css`: estilos visuais da aplicação.
- `js/routes-data.js`: dados de rotas e distâncias.
- `js/config.js`: configurações gerais, fatores e dicas dos transportes.
- `js/calculator.js`: lógica de cálculo de consumo e crédito de carbono.
- `js/ui.js`: controle de interface e renderização dos resultados.
- `js/app.js`: ponto de entrada da aplicação.
- `README.md`: documentação e registro das interações.

## Histórico de Interações
### Interação 01
Definimos a estrutura inicial do projeto para a calculadora de consumo de CO2, com os arquivos principais em HTML, CSS e JavaScript separados por responsabilidade.

### Interação 02
Montamos a primeira versão do HTML com cabeçalho, rodapé, quatro sessões do fluxo e importações do CSS e dos arquivos JS.

### Interação 03
Ligamos o comportamento das sessões no JavaScript para exibir a distância e a seleção de transporte quando origem e destino forem escolhidos, além de preparar o cálculo e a comparação dos resultados.

### Interação 04
Ampliamos as opções de origem e destino com cidades que possuem aeroportos de voos comerciais e adicionamos o meio de transporte avião na comparação.

### Interação 05
Ajustamos a comparação para exibir apenas os outros meios de transporte, sem repetir o meio já selecionado pelo usuário.

### Interação 06
Incluímos dicas para reduzir emissões, o custo do crédito de carbono por tonelada e o preço final estimado na comparação de transportes.

### Interação 07
Adicionamos também as dicas de redução de emissão no resultado principal do meio de transporte selecionado.