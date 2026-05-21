import fetchPrices from "./fetch_prices.js";


function renderCryptoList(cryptoList) {
    const container = document.getElementsByClassName("crypto_container")[0];
    container.innerHTML = "";
    cryptoList.forEach(crypto => {
        const cryptoItem = document.createElement("div");
        const name = document.createElement("h3");
        const price = document.createElement("p");
        const percent_change_24h = document.createElement("p");
        percent_change_24h.className = "percent_change_24h";
        if (crypto.percent_change_24h > 0) {
            percent_change_24h.style.color = "green";
        } else {
            percent_change_24h.style.color = "red";
        }
        cryptoItem.className = "crypto_item";
        name.textContent = `${crypto.name} (${crypto.symbol})`;
        price.textContent = `$${crypto.price_usd}`;
        percent_change_24h.textContent = `${crypto.percent_change_24h}%`;
        cryptoItem.appendChild(name);
        cryptoItem.appendChild(price);
        cryptoItem.appendChild(percent_change_24h);
        container.appendChild(cryptoItem);
    });
    document.body.appendChild(container);
}


export default renderCryptoList;