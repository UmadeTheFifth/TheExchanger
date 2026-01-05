// Rates page JavaScript

const assetsData = [
    { name: 'Bitcoin', symbol: 'BTC', icon: '₿', type: 'crypto', price: 92280, change: 2.5, high: 95000, low: 87500, marketCap: 143900000000 },
    { name: 'Ethereum', symbol: 'ETH', icon: 'Ξ', type: 'crypto', price: 3100, change: 1.8, high: 2900, low: 2750, marketCap: 340000000000 },
    { name: 'Cardano', symbol: 'ADA', icon: '₳', type: 'crypto', price: 1.65, change: -1.2, high: 0.68, low: 0.63, marketCap: 23000000000 },
    { name: 'Ripple', symbol: 'XRP', icon: '✕', type: 'crypto', price: 30.55, change: 3.4, high: 0.58, low: 0.52, marketCap: 29000000000 },
    { name: 'Solana', symbol: 'SOL', icon: '◎', type: 'crypto', price: 98, change: 5.6, high: 102, low: 92, marketCap: 43000000000 },
    { name: 'Dogecoin', symbol: 'DOGE', icon: 'Ð', type: 'crypto', price: 0.08, change: -2.1, high: 0.085, low: 0.078, marketCap: 11000000000 },
    { name: 'Apple', symbol: 'AAPL', icon: '🍎', type: 'stock', price: 185, change: 0.8, high: 187, low: 183, marketCap: 2900000000000 },
    { name: 'Tesla', symbol: 'TSLA', icon: '🚗', type: 'stock', price: 245, change: -1.5, high: 250, low: 242, marketCap: 780000000000 },
    { name: 'Microsoft', symbol: 'MSFT', icon: '💻', type: 'stock', price: 378, change: 1.2, high: 382, low: 375, marketCap: 2800000000000 },
    { name: 'Amazon', symbol: 'AMZN', icon: '📦', type: 'stock', price: 152, change: 0.5, high: 154, low: 150, marketCap: 1560000000000 },
];

let currentFilter = 'all';

function formatNumber(num) {
    if (num >= 1000000000000) return '$' + (num / 1000000000000).toFixed(2) + 'T';
    if (num >= 1000000000) return '$' + (num / 1000000000).toFixed(2) + 'B';
    if (num >= 1000000) return '$' + (num / 1000000).toFixed(2) + 'M';
    return '$' + num.toFixed(2);
}

function renderTable() {
    const tbody = document.getElementById('ratesTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';

    const filteredAssets = currentFilter === 'all' 
        ? assetsData 
        : assetsData.filter(a => a.type === currentFilter);

    filteredAssets.forEach(asset => {
        const changeClass = asset.change >= 0 ? 'positive' : 'negative';
        const changeSymbol = asset.change >= 0 ? '+' : '';

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="asset-info">
                    <div class="asset-icon">${asset.icon}</div>
                    <div>
                        <div class="asset-name">${asset.name}</div>
                        <div class="asset-symbol">${asset.symbol}</div>
                    </div>
                </div>
            </td>
            <td class="price">$${asset.price.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
            <td><span class="change ${changeClass}">${changeSymbol}${asset.change.toFixed(2)}%</span></td>
            <td>$${asset.high.toFixed(2)}</td>
            <td>$${asset.low.toFixed(2)}</td>
            <td>${formatNumber(asset.marketCap)}</td>
            <td><button class="trade-btn" onclick="window.location.href='calculator.html'">Trade</button></td>
        `;
        tbody.appendChild(row);
    });
}

function filterAssets(type) {
    currentFilter = type;
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    renderTable();
}

function updatePrices() {
    assetsData.forEach(asset => {
        const change = (Math.random() - 0.5) * 0.5;
        asset.price *= (1 + change / 100);
        asset.change = (Math.random() - 0.5) * 10;
        asset.high = Math.max(asset.high, asset.price);
        asset.low = Math.min(asset.low, asset.price);
    });
    renderTable();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    renderTable();
    setInterval(updatePrices, 5000);
});