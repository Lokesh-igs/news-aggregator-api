const { fetchNews } = require('../services/news.service');
const { users } = require('./auth.controller');

exports.setPreferences = (req, res) => {
  const user = users.find(u => u.email === req.user.email);
  user.preferences = req.body.preferences;
  res.json({ message: 'Preferences updated' });
};

exports.getNews = async (req, res, next) => {
  try {
    const user = users.find(u => u.email === req.user.email);
    const news = await fetchNews(user.preferences);
    res.json(news);
  } catch (err) {
    next(err);
  }
};
