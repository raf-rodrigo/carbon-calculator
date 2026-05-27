export const routesData = [
	{ origin: 'sao-paulo', destination: 'rio-de-janeiro', distance: 430 },
	{ origin: 'sao-paulo', destination: 'belo-horizonte', distance: 586 },
	{ origin: 'sao-paulo', destination: 'curitiba', distance: 408 },
	{ origin: 'sao-paulo', destination: 'brasilia', distance: 1013 },
	{ origin: 'sao-paulo', destination: 'salvador', distance: 2094 },
	{ origin: 'sao-paulo', destination: 'recife', distance: 2600 },
	{ origin: 'sao-paulo', destination: 'fortaleza', distance: 2950 },
	{ origin: 'rio-de-janeiro', destination: 'belo-horizonte', distance: 434 },
	{ origin: 'rio-de-janeiro', destination: 'curitiba', distance: 850 },
	{ origin: 'rio-de-janeiro', destination: 'brasilia', distance: 1148 },
	{ origin: 'rio-de-janeiro', destination: 'salvador', distance: 1640 },
	{ origin: 'rio-de-janeiro', destination: 'recife', distance: 2300 },
	{ origin: 'rio-de-janeiro', destination: 'fortaleza', distance: 2790 },
	{ origin: 'belo-horizonte', destination: 'curitiba', distance: 915 },
	{ origin: 'belo-horizonte', destination: 'brasilia', distance: 716 },
	{ origin: 'belo-horizonte', destination: 'salvador', distance: 1600 },
	{ origin: 'belo-horizonte', destination: 'recife', distance: 2070 },
	{ origin: 'belo-horizonte', destination: 'fortaleza', distance: 2350 },
	{ origin: 'curitiba', destination: 'brasilia', distance: 1360 },
	{ origin: 'curitiba', destination: 'salvador', distance: 2280 },
	{ origin: 'curitiba', destination: 'recife', distance: 2780 },
	{ origin: 'curitiba', destination: 'fortaleza', distance: 3100 },
	{ origin: 'brasilia', destination: 'salvador', distance: 1440 },
	{ origin: 'brasilia', destination: 'recife', distance: 2140 },
	{ origin: 'brasilia', destination: 'fortaleza', distance: 2250 },
	{ origin: 'salvador', destination: 'recife', distance: 800 },
	{ origin: 'salvador', destination: 'fortaleza', distance: 1130 },
	{ origin: 'recife', destination: 'fortaleza', distance: 800 }
];

export function getRouteDistance(origin, destination) {
	if (!origin || !destination || origin === destination) {
		return null;
	}

	const route = routesData.find((item) => {
		return (
			(item.origin === origin && item.destination === destination) ||
			(item.origin === destination && item.destination === origin)
		);
	});

	return route ? route.distance : null;
}