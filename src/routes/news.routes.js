const express = require('express');
const auth = require('../middleware/auth.middleware');
const { setPreferences, getNews } = require('../controllers/news.controller');

const router = express.Router();

router.post('/preferences', auth, setPreferences);
router.get('/', auth, getNews);

module.exports = router;
