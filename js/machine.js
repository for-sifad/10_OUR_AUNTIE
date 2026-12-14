function getValueById(id) {
    const input = document.getElementById(id);
    return input.value;
};

function getBalance() {
    const currentBalance = document.getElementById('balance');
    const balance = currentBalance.innerText;
    return Number(balance);
};

function setnNwBalance(newBalance) {
    const currentBalance = document.getElementById('balance');
    currentBalance.innerText = newBalance;
    return currentBalance;
}