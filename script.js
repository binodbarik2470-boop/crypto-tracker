const bitcoin = document.getElementById("bitcoin");
const ethereum = document.getElementById("ethereum");
const dogecoin = document.getElementById("dogecoin");

async function getCryptoPrices() {

  const response = await fetch(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd"
  );

  const data = await response.json();

  bitcoin.innerHTML = `$${data.bitcoin.usd}`;
  ethereum.innerHTML = `$${data.ethereum.usd}`;
  dogecoin.innerHTML = `$${data.dogecoin.usd}`;
}

// Load prices immediately
getCryptoPrices();

// Refresh every 10 seconds
setInterval(getCryptoPrices, 10000);
