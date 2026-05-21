import fetchPrices from "./fetch_prices.js";


function renderCryptoList(cryptoList) {
    const container = document.getElementsByClassName("crypto_container")[0];
    container.innerHTML = "";
    cryptoList.forEach(crypto => {
        const cryptoItem = document.createElement("div");
        const name = document.createElement("h3");
        const price = document.createElement("p");
        cryptoItem.className = "crypto_item";
        name.textContent = `${crypto.name} (${crypto.symbol})`;
        price.textContent = `$${crypto.price_usd}`;
        cryptoItem.appendChild(name);
        cryptoItem.appendChild(price);
        container.appendChild(cryptoItem);
    });
    document.body.appendChild(container);
}


export default renderCryptoList;