import fetchPrices from "./fetch_prices.js";
import renderCryptoList from "./render.js";

const cryptoList = await fetchPrices();
renderCryptoList(cryptoList);

const searchInput = document.querySelector("input[placeholder='search']");
const select = document.querySelector("select");
let searchTimer = null;

select.addEventListener("change", renderUI);

searchInput.addEventListener("input", () => {
  if (searchTimer) {
    clearTimeout(searchTimer);
  }
  searchTimer = setTimeout(renderUI, 500);
});

function renderUI() {
  const processedList = cryptoList.filter(
    (crypto) =>
      crypto.name
        .toLowerCase()
        .includes(searchInput.value.toLowerCase().trim()) ||
      crypto.symbol
        .toLowerCase()
        .includes(searchInput.value.toLowerCase().trim())
  );

  if (processedList.length === 0) {
    alert("No results found");
    return;
  }

  let finalizedList = processedList;

  if (select.value === "expensive") {
    finalizedList = [...processedList].sort((a, b) => b.price_usd - a.price_usd);
  }
  if (select.value === "cheap") {
    finalizedList = [...processedList].sort((a, b) => a.price_usd - b.price_usd);
  }
  if (select.value === "growing") {
    finalizedList = [...processedList].sort((a, b) => b.percent_change_24h - a.percent_change_24h);
  }
  if (select.value === "falling") {
    finalizedList = [...processedList].sort((a, b) => a.percent_change_24h - b.percent_change_24h);
  }

  renderCryptoList(finalizedList);
}