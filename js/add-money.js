document.getElementById('add-money-btn')
    .addEventListener('click', function () {

        const selectBank = getValueById('select-bank');
        if (selectBank === 'Select back') {
            alert('Pic a valid bank!');
            return;
        };

        const bankAccount = getValueById('bank-account');
        if (bankAccount.length !== 11) {
            alert('invalid account number!');
            return;
        };

        const addAmount = getValueById('add-account');
        if (addAmount < 0) {
            alert('Invalid add account number!');
        };

        const currentBalance = getBalance();
        const newBalance = currentBalance + Number(addAmount);

        const pin = getValueById('add-money-pin');
        if (pin !== '1234') {
            alert('Invalid pin!');
            return;
        }
        else {
            alert(`Money added successfully in ${bankAccount} at ${new Date()}! `);
            setNewBalance(newBalance);
        };
    });