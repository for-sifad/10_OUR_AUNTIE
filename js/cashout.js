document.getElementById('withdraw-btn')
    .addEventListener('click', function () {

        const agentNumebInput = document.getElementById('agent-number');
        const agentNumber = agentNumebInput.value;
        if (agentNumber.length !== 11) {
            alert('invalid agent number!');
            return;
        };

        const cashoutamoutInput = document.getElementById('cashout-amount');
        const cashoutAmount = cashoutamoutInput.value;

        const pinInput = document.getElementById('pin');
        const pin = pinInput.value;
        if (pin !== '1234') {
            alert('invalid pin!');
            return;
        };

        const currentBalance = document.getElementById('balance');
        const balance = currentBalance.innerText;

        const newBalance = Number(balance) - Number(cashoutAmount);
        if (newBalance < 0) {
            alert('invalid amount!');
            return;
        } else {
            alert('cashout successful!');
            currentBalance.innerText = newBalance.toString();
        };
    })