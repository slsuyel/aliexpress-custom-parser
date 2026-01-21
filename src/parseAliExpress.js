import * as cheerio from "cheerio";

export function parseAliExpress(html, priceFromBrowser) {
  const $ = cheerio.load(html);

  const title =
    $('meta[property="og:title"]').attr("content") || $("title").text();

  const description =
    $('meta[property="og:description"]').attr("content") || "";

  const images = [];
  $('meta[property="og:image"]').each((_, el) => {
    images.push($(el).attr("content"));
  });

  return {
    title,
    price: priceFromBrowser,
    description,
    images,
    variants: [],
    source: "AliExpress",
  };
}
