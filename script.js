// script.js

// Get elements
const addAccountBtn = document.getElementById('add-account-btn');
const accountsList = document.getElementById('accounts-list');
const addUserBtn = document.getElementById('add-user-btn');
const usersList = document.getElementById('users-list');
const addBalanceBtn = document.getElementById('add-balance-btn');
const balancesList = document.getElementById('balances-list');
const saveSettingsBtn = document.getElementById('save-settings-btn');

// Add event listeners
addAccountBtn.addEventListener('click', () => {
    const accountId = getAccountId();
    const accountName = prompt('Enter account name:');
    const accountBalance = prompt('Enter account balance:');
    if (accountId && accountName && accountBalance) {
        addAccount(accountId, accountName, accountBalance);
    }
});

addUserBtn.addEventListener('click', () => {
    const userId = getUserId();
    const userName = prompt('Enter user name:');
    const userEmail = prompt('Enter user email:');
    if (userId && userName && userEmail) {
        addUser(userId, userName, userEmail);
    }
});

addBalanceBtn.addEventListener('click', () => {
    const accountId = getAccountId();
    const balanceAmount = prompt('Enter balance amount:');
    if (accountId && balanceAmount) {
        addBalance(accountId, balanceAmount);
    }
});

saveSettingsBtn.addEventListener('click', () => {
    const settings = getSettings();
    if (settings) {
        saveSettings(settings);
    }
});

// Helper functions
function getAccountId() {
    return Math.floor(Math.random() * 1000);
}

function getUserId() {
    return Math.floor(Math.random() * 1000);
}

function getSettings() {
    const accounts = [];
    const users = [];
    const balances = [];
    for (let i = 0; i < 10; i++) {
        accounts.push({
            id: getAccountId(),
            name: `Account ${i}`,
            balance: 1000
        });
        users.push({
            id: getUserId(),
            name: `User ${i}`,
            email: `user${i}@oasistrust.com`
        });
        balances.push({
            id: getAccountId(),
            account: getAccountId(),
            amount: 1000
        });
    }
    return {
        accounts,
        users,
        balances
    };
}

function addAccount(accountId, accountName, accountBalance) {
    const account = {
        id: accountId,
        name: accountName,
        balance: accountBalance
    };
    accountsList.innerHTML += `
        <li>
            <span>${account.name}</span>
            <span>${account.balance}</span>
            <button class="delete-btn">Delete</button>
        </li>
    `;
    saveAccounts();
}

function addUser(userId, userName, userEmail) {
    const user = {
        id: userId,
        name: userName,
        email: userEmail
    };
    usersList.innerHTML += `
        <li>
            <span>${user.name}</span>
            <span>${user.email}</span>
            <button class="delete-btn">Delete</button>
        </li>
    `;
    saveUsers();
}

function addBalance(accountId, balanceAmount) {
    const balance = {
        id: accountId,
        account: getAccountId(),
        amount: balanceAmount
    };
    balancesList.innerHTML += `
        <li>
            <span>${balance.account}</span>
            <span>${balance.amount}</span>
        </li>
    `;
    saveBalances();
}

function saveAccounts() {
    const accounts = [];
    const accountElements = document.querySelectorAll('.account');
    accountElements.forEach((element) => {
        const accountId = element.dataset.accountId;
        const accountName = element.querySelector('.name').textContent;
        const accountBalance = element.querySelector('.balance').textContent;
        accounts.push({
            id: accountId,
            name: accountName,
            balance: accountBalance
        });
    });
    // Simulate saving accounts to a database
    console.log('Accounts saved:', accounts);
}

function saveUsers() {
    const users = [];
    const userElements = document.querySelectorAll('.user');
    userElements.forEach((element) => {
        const userId = element.dataset.userId;
        const userName = element.querySelector('.name').textContent;
        const userEmail = element.querySelector('.email').textContent;
        users.push({
            id: userId,
            name: userName,
            email: userEmail
        });
    });
    // Simulate saving users to a database
    console.log('Users saved:', users);
}

function saveBalances() {
    const balances = [];
    const balanceElements = document.querySelectorAll('.balance');
    balanceElements.forEach((element) => {
        const balanceId = element.dataset.balanceId;
        const balanceAmount = element.querySelector('.amount').textContent;
        balances.push({
            id: balanceId,
            account: getAccountId(),
            amount: balanceAmount
        });
    });
    // Simulate saving balances to a database
    console.log('Balances saved:', balances);
}

function getSettings() {
    const accounts = [];
    const users = [];
    const balances = [];
    for (let i = 0; i < 10; i++) {
        accounts.push({
            id: getAccountId(),
            name: `Account ${i}`,
            balance: 1000
        });
        users.push({
            id: getUserId(),
            name: `User ${i}`,
            email: `user${i}@oasistrust.com`
        });
        balances.push({
            id: getAccountId(),
            account: getAccountId(),
            amount: 1000
        });
    }
    return {
        accounts,
        users,
        balances
    };
}
