const USD_TO_INR = 92.39;

export const formatINR = (amount) => {
  const inrAmount = Number(amount || 0) * USD_TO_INR;

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(inrAmount);
};