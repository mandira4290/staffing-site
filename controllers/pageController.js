const content = require('../models/content');

exports.home = (req, res) => res.render('home', { title: 'Staffing, Recruitment and IT Services', ...content });
exports.comingSoon = (req, res) => res.render('message', { title: 'Coming in Phase 2', text: 'This page is not built yet.' });
