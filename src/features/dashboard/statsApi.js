import httpClient from "../../core/http/httpClient";

export const fetchPosts = async () => {
  try {
    const res = await httpClient.get("https://jsonplaceholder.typicode.com/posts");
    return res.data;
  } catch (error) {
    console.error("Error fetching posts:", error);
    // Fallback data
    return [
      { id: 1, userId: 1, title: "Getting Started with React", body: "Sample content..." },
      { id: 2, userId: 1, title: "Modern Design Trends", body: "Exploring glassmorphism..." },
      { id: 3, userId: 2, title: "Performance in 2024", body: "Optimizing your app..." },
    ];
  }
};

export const fetchBitcoinPrice = async () => {
  try {
    const res = await httpClient.get("https://api.coindesk.com/v1/bpi/currentprice.json");
    return res.data;
  } catch (error) {
    console.error("Error fetching BTC price:", error);
    // Fallback data
    return {
      bpi: {
        USD: { code: "USD", rate: "69,420.50", rate_float: 69420.5, description: "United States Dollar" },
        GBP: { code: "GBP", rate: "54,123.45", rate_float: 54123.45, description: "British Pound Sterling" },
        EUR: { code: "EUR", rate: "63,987.12", rate_float: 63987.12, description: "Euro" },
      },
      time: { updated: new Date().toISOString() },
    };
  }
};
