// Завдання 2. Кошик інтернет-магазину
class ShoppingCart {
  constructor() {
    this.products = [];
  }

  addProduct(name, price) {
    if (!name || !Number.isFinite(price) || price < 0) return false;
    this.products.push({ name, price });
    return true;
  }

  removeProduct(name) {
    const index = this.products.findIndex(product => product.name === name);
    if (index === -1) return false;
    this.products.splice(index, 1);
    return true;
  }

  getTotal() {
    return this.products.reduce((total, product) => total + product.price, 0);
  }

  showProducts() {
    if (this.products.length === 0) console.log('Кошик порожній.');
    for (const product of this.products) {
      console.log(`${product.name}: ${product.price} грн`);
    }
  }
}

if (require.main === module) {
  console.log('=== Завдання 2. Кошик інтернет-магазину ===');
  const cart = new ShoppingCart();
  cart.addProduct('Миша', 350);
  cart.addProduct('Клавіатура', 650);
  cart.addProduct('Навушники', 500);
  cart.showProducts();
  console.log(`Разом: ${cart.getTotal()} грн`);
  cart.removeProduct('Миша');
  console.log('Після видалення миші:');
  cart.showProducts();
  console.log(`Разом: ${cart.getTotal()} грн`);
}

module.exports = ShoppingCart;
