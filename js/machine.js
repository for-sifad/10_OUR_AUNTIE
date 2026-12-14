function getValueById(id) {
    const input = document.getElementById(id);
    return input.value;
};

function getBalance() {
    const currentBalance = document.getElementById('balance');
    const balance = currentBalance.innerText;
    return Number(balance);
};

function setNewBalance(newBalance) {
    const currentBalance = document.getElementById('balance');
    currentBalance.innerText = newBalance;
    return currentBalance;
};

function showOnly(id) {
    const addMoney = document.getElementById('add-money');
    const cashout = document.getElementById('cashout');
    const sendMoney = document.getElementById('send-money');
    const transfer = document.getElementById('transfer-money');

    addMoney.classList.add('hidden');
    cashout.classList.add('hidden');
    sendMoney.classList.add('hidden');
    transfer.classList.add('hidden');

    const selected = document.getElementById(id);
    selected.classList.remove('hidden');
}