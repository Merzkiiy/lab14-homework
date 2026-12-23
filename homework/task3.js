// Завдання 3. Електронний гаманець
class Wallet {
  #balance = 0;
  #transactions = [];

  addMoney(amount) {
    if (!Number.isFinite(amount) || amount <= 0) return false;
    this.#balance += amount;
    this.#transactions.push({ type: 'Поповнення', amount });
    return true;
  }

  spendMoney(amount) {
    if (!Number.isFinite(amount) || amount <= 0 || amount > this.#balance) {
      return false;
    }
    this.#balance -= amount;
    this.#transactions.push({ type: 'Витрата', amount });
    return true;
  }

  getBalance() {
    return this.#balance;
  }

  // Повертаємо копію, щоб історію не можна було змінити ззовні.
  getTransactions() {
    return this.#transactions.map(operation => ({ ...operation }));
  }
}

if (require.main === module) {
  console.log('=== Завдання 3. Електронний гаманець ===');
  const wallet = new Wallet();
  wallet.addMoney(800);
  wallet.spendMoney(250);
  if (!wallet.spendMoney(1000)) console.log('Витрату відхилено: недостатньо коштів.');
  console.log(`Баланс: ${wallet.getBalance()} грн`);
  console.log('Історія операцій:');
  for (const operation of wallet.getTransactions()) {
    console.log(`${operation.type}: ${operation.amount} грн`);
  }
}

module.exports = Wallet;
