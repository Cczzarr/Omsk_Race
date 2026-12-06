export const LEVELS = [
  {
    id: 1,
    name: 'Город Омск',
    description: 'Утренние улицы. Аккуратно с пешеходами.',
    sky: 0x87ceeb,
    fog: 0xb0b8c0,
    fogDensity: 0.012,
    roadColor: 0x404045,
    stripeColor: 0xf0f0f0,
    length: 1500,           // финиш (м)
    obstacleRate: 0.8,      // частота препятствий
    topSpeed: 22,
  },
  {
    id: 2,
    name: 'Трасса М-51',
    description: 'Вечер, высокая скорость. Держи дистанцию.',
    sky: 0xff7e47,
    fog: 0x6b4a3a,
    fogDensity: 0.018,
    roadColor: 0x2a2a2e,
    stripeColor: 0xfff0a0,
    length: 2200,
    obstacleRate: 1.4,
    topSpeed: 32,
  },
];
