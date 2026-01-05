// Homepage specific JavaScript

// Market Data
const assets = [
    { name: 'Bitcoin', symbol: 'BTC', icon: '₿' },
    { name: 'Ethereum', symbol: 'ETH', icon: 'Ξ' },
    { name: 'Cardano', symbol: 'ADA', icon: '₳' },
    { name: 'Ripple', symbol: 'XRP', icon: '✕' },
    { name: 'Apple', symbol: 'AAPL', icon: '🍎' },
    { name: 'Tesla', symbol: 'TSLA', icon: '🚗' }
];

const marketData = {};

// Initialize market data
function initializeMarketData() {
    assets.forEach(asset => {
        const basePrice = asset.symbol === 'BTC' ? 45000 :
                        asset.symbol === 'ETH' ? 2800 :
                        asset.symbol === 'ADA' ? 0.65 :
                        asset.symbol === 'XRP' ? 0.55 :
                        asset.symbol === 'AAPL' ? 185 : 245;
        
        marketData[asset.symbol] = {
            ...asset,
            price: basePrice,
            change24h: (Math.random() - 0.5) * 10,
            high24h: basePrice * 1.05,
            low24h: basePrice * 0.95,
            volume: Math.floor(Math.random() * 10000000000)
        };
    });
}

function formatNumber(num) {
    if (num >= 1000000000) return (num / 1000000000).toFixed(2) + 'B';
    if (num >= 1000000) return (num / 1000000).toFixed(2) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(2) + 'K';
    return num.toFixed(2);
}

function updateMetrics() {
    const grid = document.getElementById('metricsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';

    Object.values(marketData).forEach(asset => {
        const card = document.createElement('div');
        card.className = 'metric-card';
        
        const changeClass = asset.change24h >= 0 ? 'positive' : 'negative';
        const changeSymbol = asset.change24h >= 0 ? '+' : '';
        
        card.innerHTML = `
            <div class="metric-header">
                <div class="metric-name">
                    <span style="font-size: 24px;">${asset.icon || '💎'}</span>
                    <div>
                        ${asset.name}
                        <div class="metric-symbol">${asset.symbol}</div>
                    </div>
                </div>
                <div class="metric-change ${changeClass}">
                    ${changeSymbol}${asset.change24h.toFixed(2)}%
                </div>
            </div>
            <div class="metric-price">$${asset.price.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
            <div class="metric-stats">
                <div>
                    <div>24h High</div>
                    <div style="color: #fff; margin-top: 5px;">$${asset.high24h.toFixed(2)}</div>
                </div>
                <div>
                    <div>24h Low</div>
                    <div style="color: #fff; margin-top: 5px;">$${asset.low24h.toFixed(2)}</div>
                </div>
                <div>
                    <div>Volume</div>
                    <div style="color: #fff; margin-top: 5px;">$${formatNumber(asset.volume)}</div>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

function simulatePriceUpdate() {
    Object.keys(marketData).forEach(symbol => {
        const change = (Math.random() - 0.5) * 0.5;
        marketData[symbol].price *= (1 + change / 100);
        marketData[symbol].change24h = (Math.random() - 0.5) * 10;
        marketData[symbol].high24h = Math.max(marketData[symbol].high24h, marketData[symbol].price);
        marketData[symbol].low24h = Math.min(marketData[symbol].low24h, marketData[symbol].price);
    });
    updateMetrics();
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeMarketData();
    updateMetrics();
    
    // Update every 3 seconds
    setInterval(simulatePriceUpdate, 3000);
});