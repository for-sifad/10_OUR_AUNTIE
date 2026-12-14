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

            const historyContainer = document.getElementById('history-container');
            const newHistory = document.createElement('div');

            const date = new Date();
            const formattedDate = date.toLocaleString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });

            newHistory.innerHTML = `
            <div class="flex  items-center gap-2 w-full p-4 bg-base-100 rounded-2xl mb-3">
                <div class="bg-base-200 p-4 rounded-full">
                    <img src="./assets/opt-6.png" alt="">
                </div>
                <div class="opacity-70">
                    <h2 class="text-xl font-bold">Add Money</h2>
                    <p>Today ${formattedDate}</p>
                </div>
            </div>
            `;

            if(historyContainer.innerText === 'No Histry!!'){
            historyContainer.innerText = '';
            };
            
            historyContainer.appendChild(newHistory);
        };
    });