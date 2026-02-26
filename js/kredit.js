function hesabla() {
    const amount = document.getElementById('amount').value;
    const month = document.getElementById('month').value;
    const percent = document.getElementById('percent').value;

    document.getElementById('amountvalue').innerText = amount;
    document.getElementById('monthvalue').innerText = month;
    document.getElementById('percentvalue').innerText = percent;

    const mebleg = Number(amount) + (amount*percent /100)
    const netice = (mebleg/month).toFixed(2);

    let result = document.getElementById('result')
    result.innerText = netice + " ₼";
}

