import httpClient from "../../../core/http/httpClient";

export const fetchPosts = async () => {
  const res = await httpClient.get(
    "https://jsonplaceholder.typicode.com/posts",
  );
  return res.data;
};

export const fetchBitcoinPrice = async () => {
  const res = await httpClient.get(
    "https://api.coindesk.com/v1/bpi/currentprice.json",
  );
  return res.data;
};
