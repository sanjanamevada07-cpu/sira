const { Product, Category } = require('./models');
const { Product: P2, Category: C2 } = require('./models/Product');

console.log('--- Model Import Test ---');
console.log('Product from index.js defined:', !!Product);
console.log('Category from index.js defined:', !!Category);
console.log('Product from Product.js defined:', !!P2);
console.log('Category from Product.js defined:', !!C2);

if (Product && Category) {
    console.log('Associations on Product:', Object.keys(Product.associations));
    console.log('Associations on Category:', Object.keys(Category.associations));
}
console.log('--- End Test ---');
