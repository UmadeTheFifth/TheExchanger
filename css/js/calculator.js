// Calculator page JavaScript

const rates = {
    BTC: 45000,
    ETH: 2800,
    ADA: 0.65,
    XRP: 0.55,
    AAPL: 185,
    TSLA: 245
};

const walletAddresses = {
    BTC: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    ETH: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb8',
    ADA: 'addr1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    XRP: 'rN7n7otQDd6FczFgLdlqtyMVrn3NnrcVcs',
    AAPL: 'Bank Transfer: Account #1234567890',
    TSLA: 'Bank Transfer: Account #1234567890'
};

function updateRate() {
    const asset = document.getElementById('assetSelect').value;
    const rateDisplay = document.getElementById('rateDisplay');
    const walletAddress = document.getElementById('walletAddress');
    
    if (rateDisplay) {
        rateDisplay.value = rates[asset].toFixed(2);
    }
    
    if (walletAddress) {
        walletAddress.textContent = walletAddresses[asset];
    }
    
    calculateExchange();
}

function calculateExchange() {
    const asset = document.getElementById('assetSelect').value;
    const amount = parseFloat(document.getElementById('amountInput').value) || 0;
    const rate = rates[asset];
    const resultSection = document.getElementById('resultSection');
    const resultValue = document.getElementById('resultValue');
    const resultAsset = document.getElementById('resultAsset');

    if (amount > 0 && resultSection && resultValue && resultAsset) {
        const result = amount / rate;
        resultSection.style.display = 'block';
        resultValue.textContent = result.toFixed(8) + ' ' + asset;
        resultAsset.textContent = `At current rate: $${rate.toFixed(2)} per ${asset}`;
    } else if (resultSection) {
        resultSection.style.display = 'none';
    }
}

function copyWallet() {
    const wallet = document.getElementById('walletAddress').textContent;
    navigator.clipboard.writeText(wallet).then(() => {
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => {
            btn.textContent = originalText;
        }, 2000);
    });
}

function sendReceipt() {
    const email = document.getElementById('emailInput').value;
    const asset = document.getElementById('assetSelect').value;
    const amount = document.getElementById('amountInput').value;
    const result = document.getElementById('resultValue').textContent;
    const successMessage = document.getElementById('successMessage');

    if (!email || !amount) {
        alert('Please fill in all fields');
        return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // In production, this would send to your backend API
    console.log('Sending receipt to:', email);
    console.log('Transaction details:', { asset, amount, result });

    // Simulate API call
    if (successMessage) {
        successMessage.style.display = 'block';
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);
    }

    // Here you would typically make an API call like:
    /*
    fetch('/api/send-receipt', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: email,
            asset: asset,
            amount: amount,
            result: result,
            walletAddress: walletAddresses[asset]
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            successMessage.style.display = 'block';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to send receipt. Please try again.');
    });
    */
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    const assetSelect = document.getElementById('assetSelect');
    const amountInput = document.getElementById('amountInput');
    
    if (assetSelect) {
        assetSelect.addEventListener('change', updateRate);
        updateRate(); // Initial update
    }
    
    if (amountInput) {
        amountInput.addEventListener('input', calculateExchange);
    }
});