import { fetchPageWithBrowser } from "./browserFetch.js";
import { parseAliExpress } from "./parseAliExpress.js";
import { parseAliExpressPrice } from "./helpers.js";

const URL = "https://www.aliexpress.com/item/1005010066856820.html";

async function run() {
  console.log("Fetching page...");
  const { html, price } = await fetchPageWithBrowser(URL);

  console.log("Parsing page...");
  const product = parseAliExpress(html, price);

  // ✅ CLEAN PRICE
  product.price = parseAliExpressPrice(product.price);

  console.log(JSON.stringify(product, null, 2));
}

run();
