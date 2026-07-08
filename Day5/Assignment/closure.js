function bank() {
    let balance = 0;

    function deposit(amount) {
        balance += amount;
        console.log(`Deposited: ${amount}. New balance: ${balance}`);
    }

    function withdraw(amount) {
        if (amount <= balance) {
            balance -= amount;
            console.log(`Withdrew: ${amount}. New balance: ${balance}`);
        } else {
            console.log(`Insufficient funds. Current balance: ${balance}`);
        }
    }

    function getBalance() {
        console.log(`Current balance: ${balance}`);
    }

    return { deposit, withdraw, getBalance };
}

let account1 = bank();

account1.deposit(1000);
account1.withdraw(500);
account1.getBalance();