export const convertCurrency = (amount: number | string) => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
  }).format(+amount);
};

export const generateColumnStyle = (idx: number, total = 1) => {
  const intensity = 100 - (idx / (total - 1)) * 50;
  return {
    backgroundColor: `hsla(280, 52%, ${intensity}%, 30%)`,
  };
};
