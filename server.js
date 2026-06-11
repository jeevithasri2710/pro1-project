const express = require('express');
const app = express();

app.use(express.static('public'));

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000
  },
  {
    id: 2,
    name: "Mobile",
    price: 20000
  },
  {
    id: 3,
    name: "Headphones",
    price: 3000
  }
];

app.get('/products', (req, res) => {
  res.json(products);
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});