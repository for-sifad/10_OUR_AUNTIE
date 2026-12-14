document.getElementById('btn')
    .addEventListener('click', function () {
        const numberInput = document.getElementById('number');
        const number = numberInput.value;

        const pinInput = document.getElementById('pin');
        const pin = pinInput.value;

        if (number == '01234567890' && pin == '1234') {
            alert('login successful!');
            // window.location.replace('/home.html');
            window.location.assign('/home.html');
        } else {
            alert('login failed!');
            return;
        }
    })