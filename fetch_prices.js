const fetchPrices = async () => {
  const url = "https://api.coinlore.net/api/tickers/?start=1&limit=100";

  try {
      const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    const crypto_list = await data.data
    return crypto_list;
    return crypto_list;
  } catch (error) {
    console.error("Error fetching prices:", error);
  }
};
export default fetchPrices;


