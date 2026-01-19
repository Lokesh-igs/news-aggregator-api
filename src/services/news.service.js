const axios = require('axios');

exports.fetchNews = async (preferences) => {
  const query = preferences.join(' OR ');
  const url = `https://newsapi.org/v2/everything?q=${query}&apiKey=${process.env.NEWS_API_KEY}`;
  const res = await axios.get(url);
  return res.data.articles;
};
