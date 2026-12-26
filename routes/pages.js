const router = require('express').Router();
const pages = require('../controllers/pageController');

router.get('/', pages.home);
['/about', '/services/staffing', '/services/it', '/industries', '/careers', '/contact', '/privacy']
  .forEach(url => router.get(url, pages.comingSoon));

module.exports = router;
