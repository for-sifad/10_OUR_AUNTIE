document.getElementById('withdraw-btn')
    .addEventListener('click', function () {

        const agentNumber = getValueById('agent-number');
        if (agentNumber.length !== 11) {
            alert('invalid agent number!');
            return;
        };

        const cashoutAmount = getValueById('cashout-amount');

        if (cashoutAmount < 500) {
            alert('Minimum 500tk.');
            return;
        };

        const pin = getValueById('pin');
        if (pin !== '1234') {
            alert('invalid pin!');
            return
        };

        const currentBalance = getBalance();

        const fee = 18.50 / 1000;
        const newBalance = currentBalance - Number(cashoutAmount) - Number(cashoutAmount* fee);

        if (newBalance < 0) {
            alert('invalid amount!');
            return;
        }
        else {
            alert('cashout successful!');
            setNewBalance(newBalance);
        };
    });
