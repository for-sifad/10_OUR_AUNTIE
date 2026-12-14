document.getElementById('withdraw-btn')
    .addEventListener('click', function () {

        const agentNumber = getValueById('agent-number');
        if (agentNumber.length !== 11) {
            alert('invalid agent number!');
            return;
        };

        const cashoutAmount = getValueById('cashout-amount');
        const pin = getValueById('pin');
        if (pin !== '1234') {
            alert('invalid pin!');
            return
        };

        const currentBalance = document.getElementById('balance');
        const balance = currentBalance.innerText;

        const newBalance = Number(balance) - Number(cashoutAmount);

        if (newBalance < 0) {
            alert('invalid amount!');
            return;
        }
        else {
            alert('cashout successful!');
            currentBalance.innerText = newBalance;
        };
    });
