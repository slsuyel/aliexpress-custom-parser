export function parseAliExpressPrice(rawPrice) {
  if (!rawPrice) return null;

  // Normalize text
  const text = rawPrice.replace(/\n/g, " ").trim();

  // Extract currency (BDT, USD, etc)
  const currencyMatch = text.match(/(USD|BDT|EUR|GBP|INR)/);
  const currency = currencyMatch ? currencyMatch[1] : null;

  // Extract all numbers (with comma)
  const numbers = text
    .match(/[\d,.]+/g)
    ?.map((n) => parseFloat(n.replace(/,/g, "")));

  if (!numbers || numbers.length === 0) return null;

  let current = numbers[0];
  let discount = null;
  let original = null;

  if (numbers.length === 3) {
    // current, discount, original
    [current, discount, original] = numbers;
  } else if (numbers.length === 2) {
    [current, original] = numbers;
  }

  return {
    currency,
    current,
    original,
    discount,
  };
}
