const products = [
  { name: 'Royal Oud', price: 4500 },
  { name: 'Amber Night', price: 3800 },
  { name: 'Falcon', price: 2500 }
];

const cheap = products.filter(product => product.price < 3000);
console.log(cheap);

const names = cheap.map(product => product.price);
console.log(names);