const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const app = express();
const port = 3000;

// Setup view engine dan layout
app.set('view engine', 'ejs');
app.use(expressLayouts);
app.set('layout', 'layout/main-layout');

app.get('/', (req, res) => {
  // res.sendFile('./index.html', {root: __dirname});
  const mahasiswa = [
    {
      nama: 'ade',
      email: 'ade@gmail.com'
    },
    {
      nama: 'Asep',
      email: 'asep@gmail.com'
    },
    {
      nama: 'agus',
      email: 'agus@gmail.com'
    }
  ];
 
  res.render('index', {
    nama: 'Ade',
    Email: 'aa@gmail.com',
    noHP: '0811111',
    mahasiswa: mahasiswa
  });
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'halaman about' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'halaman kontak' });
});

app.get('/product/:id', (req, res) => {
  res.send(`Product ID: ${req.params.id} <br> Category ID: ${req.params.idCat}`);
});

// 404 handler - harus di bagian paling bawah
app.use('*', (req, res) => {
  res.status(404);
  res.send('<h1>404 - Page Not Found</h1>');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});