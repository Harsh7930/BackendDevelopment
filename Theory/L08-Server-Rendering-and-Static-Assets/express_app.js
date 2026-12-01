const express = require('express');
const path = require('path');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/static', express.static(path.join(__dirname, 'public')));

const students = [
  { name: 'Harsh Verma', course: 'Backend Development' },
  { name: 'Aarav Singh', course: 'Node.js' },
];

app.get('/', (req, res) => res.redirect('/students'));
app.get('/students', (req, res) => res.render('students', { students }));
app.listen(3000, () => console.log('Express example: http://localhost:3000/students'));
