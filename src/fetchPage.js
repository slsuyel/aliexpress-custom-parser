import axios from "axios";

export async function fetchPage(url) {
  const res = await axios.get(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      "Accept-Language": "en-US,en;q=0.9",
    },
    timeout: 20000,
  });

  return res.data;
}
