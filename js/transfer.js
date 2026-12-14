document.getElementById('transfer-btn')
    .addEventListener('click', function () {

        const userNumber = getValueById('user-number');
        if (userNumber.length !== 11) {
            alert('invalid user number!');
            return;
        };

        const transferAmount = getValueById('transfer-amount');

        const pin = getValueById('transfer-pin');
        if (pin !== '1234') {
            alert('invalid pin!');
            return;
        };

        const currentBalance = getBalance();
        const newBalance = currentBalance - Number(transferAmount);

        if (newBalance < 0) {
            alert('invalid amount!');
            return;
        }
        else {
            alert('Send money successful!');
            setNewBalance(newBalance);
        };
    });
