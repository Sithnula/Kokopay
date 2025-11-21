function calculateInstallment() {
    const amount = parseFloat(document.getElementById('amount').value);
    const phone = document.getElementById('phone').value;
    const period = parseInt(document.getElementById('installment-period').value);

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    const kokoTaxRate = 0.14;
    const totalWithTax = amount + (amount * kokoTaxRate);
    const installment = totalWithTax / period;

    let installmentDetails = `<p><strong>Additional with Total:</strong> LKR. ${totalWithTax.toFixed(2)}</p>
                              <p><strong>${period} Monthly Payments</strong></p>`;

    for (let i = 1; i <= period; i++) {
        installmentDetails += `<p>Payment ${i}: LKR. ${installment.toFixed(2)}</p>`;
    }

    document.getElementById('result').innerHTML = installmentDetails;
    document.getElementById('installment-details').style.display = 'block';
    document.getElementById('checkout').style.display = 'block';
}

function sendOrderDetails() {
    const amount = parseFloat(document.getElementById('amount').value);
    const phone = document.getElementById('phone').value;
    const period = parseInt(document.getElementById('installment-period').value);

    if (isNaN(amount) || amount <= 0 || !phone) {
        alert("Please fill in all fields before proceeding.");
        return;
    }

    const kokoTaxRate = 0.14;
    const totalWithTax = amount + (amount * kokoTaxRate);
    const installment = totalWithTax / period;

    let message = `Order Details:
Total Amount: LKR. ${totalWithTax.toFixed(2)}
${period} Monthly Payments:`;

    for (let i = 1; i <= period; i++) {
        message += `\nPayment ${i}: LKR. ${installment.toFixed(2)}`;
    }
    message += `\nKoko Number: ${phone}`;

    const encodedMessage = encodeURIComponent(message.trim());
    const whatsappLink = `https://wa.me/94750284359?text=${encodedMessage}`;
    window.open(whatsappLink, '_blank');
}
