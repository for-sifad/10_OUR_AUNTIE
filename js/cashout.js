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
        const newBalance = currentBalance - Number(cashoutAmount) - Number(cashoutAmount * fee);

        if (newBalance < 0) {
            alert('invalid amount!');
            return;
        }
        else {
            alert('cashout successful!');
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
                    <h2 class="text-xl font-bold">Cashout</h2>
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
