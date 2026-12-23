// Завдання 1. Банківський рахунок
class BankAccount {
  constructor(owner, balance = 0) {
    if (!Number.isFinite(balance) || balance < 0) {
      throw new Error('Початковий баланс має бути невід’ємним числом');
    }
    this.owner = owner;
    this.balance = balance;
  }

  deposit(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      console.log('Поповнення відхилено: сума має бути більшою за 0.');
      return false;
    }
    this.balance += amount;
    console.log(`Поповнення: ${amount} грн`);
    return true;
  }

  withdraw(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      console.log('Зняття відхилено: сума має бути більшою за 0.');
      return false;
    }
    if (amount > this.balance) {
      console.log('Недостатньо коштів.');
      return false;
    }
    this.balance -= amount;
    console.log(`Зняття: ${amount} грн`);
    return true;
  }

  showBalance() {
    console.log(`${this.owner}: баланс ${this.balance} грн`);
    return this.balance;
  }
}

if (require.main === module) {
  console.log('=== Завдання 1. Банківський рахунок ===');
  const account = new BankAccount('Ілля', 1000);
  account.showBalance();
  account.deposit(500);
  account.withdraw(200);
  account.withdraw(2000);
  account.deposit(0);
  account.withdraw(-50);
  account.showBalance();
}

module.exports = BankAccount;
