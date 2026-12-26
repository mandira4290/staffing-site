require('dotenv').config();
const path = require('path');
const express = require('express');
const helmet = require('helmet');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(helmet());
app.use(express.static(path.join(__dirname, 'public')));
app.locals.site = require('./config/site');
app.use('/', require('./routes/pages'));

app.use((req, res) => res.status(404).render('message', { title: 'Page not found', text: 'Check the address or go back to Home.' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Something went wrong. Please try again.');
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Running on port ${port}`));
