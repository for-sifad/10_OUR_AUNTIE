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
                    <h2 class="text-xl font-bold">Send Money</h2>
                    <p>Today ${formattedDate}</p>
                </div>
            </div>
            `;

            if (historyContainer.innerText === 'No Histry!!') {
                historyContainer.innerText = '';
            };

            historyContainer.appendChild(newHistory);
        };
    });
