// Admin panel JavaScript

function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Simple authentication (in production, use proper backend authentication)
    if (username === 'admin' && password === 'admin123') {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('adminPanel').style.display = 'block';
        loadData();
    } else {
        alert('Invalid credentials. Use admin / admin123');
    }
}

function logout() {
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
}

function loadData() {
    // In production, load from database
    const savedRates = JSON.parse(localStorage.getItem('rates') || '{}');
    const savedWallets = JSON.parse(localStorage.getItem('wallets') || '{}');
    const savedSettings = JSON.parse(localStorage.getItem('settings') || '{}');

    // Load rates
    Object.keys(savedRates).forEach(symbol => {
        const input = document.getElementById(`rate_${symbol}`);
        if (input) input.value = savedRates[symbol];
    });

    // Load wallets
    Object.keys(savedWallets).forEach(asset => {
        const input = document.getElementById(`wallet_${asset}`);
        if (input) input.value = savedWallets[asset];
    });

    // Load settings
    if (savedSettings.supportEmail) {
        const emailInput = document.getElementById('supportEmail');
        if (emailInput) emailInput.value = savedSettings.supportEmail;
    }
    if (savedSettings.transactionFee) {
        const feeInput = document.getElementById('transactionFee');
        if (feeInput) feeInput.value = savedSettings.transactionFee;
    }
    if (savedSettings.minTrade) {
        const minInput = document.getElementById('minTrade');
        if (minInput) minInput.value = savedSettings.minTrade;
    }
    if (savedSettings.maxTrade) {
        const maxInput = document.getElementById('maxTrade');
        if (maxInput) maxInput.value = savedSettings.maxTrade;
    }
}

function saveRates() {
    const rates = {};
    const symbols = ['BTC', 'ETH', 'ADA', 'XRP', 'AAPL', 'TSLA'];
    
    symbols.forEach(symbol => {
        const input = document.getElementById(`rate_${symbol}`);
        if (input) {
            rates[symbol] = parseFloat(input.value);
            
            // Update timestamp
            const now = new Date().toLocaleString();
            const timestamp = document.getElementById(`updated_${symbol}`);
            if (timestamp) timestamp.textContent = now;
        }
    });

    // In production, send to backend API
    localStorage.setItem('rates', JSON.stringify(rates));
    
    showSuccess('ratesSuccess');
}

function saveWallets() {
    const wallets = {};
    const assets = ['BTC', 'ETH', 'ADA', 'XRP', 'STOCKS'];
    
    assets.forEach(asset => {
        const input = document.getElementById(`wallet_${asset}`);
        if (input) {
            wallets[asset] = input.value;
        }
    });

    // In production, send to backend API
    localStorage.setItem('wallets', JSON.stringify(wallets));
    
    showSuccess('walletsSuccess');
}

function saveSettings() {
    const settings = {};
    
    const supportEmail = document.getElementById('supportEmail');
    const transactionFee = document.getElementById('transactionFee');
    const minTrade = document.getElementById('minTrade');
    const maxTrade = document.getElementById('maxTrade');
    
    if (supportEmail) settings.supportEmail = supportEmail.value;
    if (transactionFee) settings.transactionFee = parseFloat(transactionFee.value);
    if (minTrade) settings.minTrade = parseFloat(minTrade.value);
    if (maxTrade) settings.maxTrade = parseFloat(maxTrade.value);

    // In production, send to backend API
    localStorage.setItem('settings', JSON.stringify(settings));
    
    showSuccess('settingsSuccess');
}

function showSuccess(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.display = 'block';
        setTimeout(() => {
            element.style.display = 'none';
        }, 3000);
    }
}