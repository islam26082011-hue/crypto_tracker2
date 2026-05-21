import fetchPrices from "./fetch_prices.js";
import renderCryptoList from "./render.js";


renderCryptoList(await fetchPrices());
const searchInput = document.querySelector("input[placeholder='search']");
const button = document.querySelector(".button");
const cryptoList = await fetchPrices();
const searchTimer = null;

function search() {
  const searched_array = cryptoList.filter(
    (crypto) =>
      crypto.name.toLowerCase().includes(searchInput.value.toLowerCase().trim()) ||
      crypto.symbol.toLowerCase().includes(searchInput.value.toLowerCase().trim()),
  );
  if (searched_array.length === 0) {
    alert("No results found");
    return;
  }
  renderCryptoList(searched_array);
  
}
searchInput.addEventListener("input", ()=>{
    if (searchTimer) {
        clearTimeout(searchTimer);
    }
    setTimeout(search, 500);
});