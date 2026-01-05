// FAQ page JavaScript

const faqs = [
    {
        category: 'general',
        question: 'What is theExchanger?',
        answer: 'theExchanger is a modern financial platform that allows you to trade cryptocurrencies and stocks with competitive rates, secure transactions, and comprehensive insurance coverage.'
    },
    {
        category: 'general',
        question: 'How do I create an account?',
        answer: 'Click on the "Get Started" button on the homepage, fill in your personal information, verify your email address, and complete the KYC (Know Your Customer) process. Account creation typically takes 5-10 minutes.'
    },
    {
        category: 'trading',
        question: 'What assets can I trade?',
        answer: 'You can trade major cryptocurrencies like Bitcoin, Ethereum, Cardano, Ripple, Solana, and major stocks like Apple, Tesla, Microsoft, and Amazon. We continuously add new assets based on user demand.'
    },
    {
        category: 'trading',
        question: 'What are the trading fees?',
        answer: 'Trading fees vary based on your account tier. Standard accounts have a 1% fee, Gold accounts 0.5%, and Platinum accounts 0.25%. There are no hidden fees, and you can see the exact fee before confirming any trade.'
    },
    {
        category: 'trading',
        question: 'What are the minimum and maximum trade amounts?',
        answer: 'The minimum trade amount is $10, and there is no maximum limit. However, large trades over $100,000 may require additional verification for security purposes.'
    },
    {
        category: 'security',
        question: 'How secure is my account?',
        answer: 'We use bank-level encryption, two-factor authentication (2FA), and cold storage for crypto assets. Your funds are insured, and we conduct regular security audits by third-party experts.'
    },
    {
        category: 'security',
        question: 'What should I do if I suspect unauthorized access?',
        answer: 'Immediately contact our 24/7 support team, change your password, and enable 2FA if not already active. Our security team will investigate and freeze any suspicious transactions.'
    },
    {
        category: 'payments',
        question: 'What payment methods do you accept?',
        answer: 'We accept bank transfers, credit/debit cards, PayPal, and cryptocurrency deposits. Payment processing times vary: cards are instant, bank transfers take 1-3 business days.'
    },
    {
        category: 'payments',
        question: 'How long do withdrawals take?',
        answer: 'Cryptocurrency withdrawals are processed within 30 minutes to 2 hours. Bank withdrawals take 1-3 business days. Card withdrawals take 3-5 business days depending on your card issuer.'
    },
    {
        category: 'payments',
        question: 'Are there withdrawal limits?',
        answer: 'Daily withdrawal limits depend on your account verification level. Basic accounts: $5,000/day, Verified accounts: $50,000/day, Premium accounts: $500,000/day. Limits reset at midnight UTC.'
    },
    {
        category: 'general',
        question: 'Is theExchanger available in my country?',
        answer: 'theExchanger is available in over 150 countries. Due to regulatory requirements, we do not currently operate in a few jurisdictions. Check our supported countries list during registration.'
    },
    {
        category: 'security',
        question: 'Do you offer insurance on my assets?',
        answer: 'Yes! We offer three insurance tiers: Basic ($50K coverage), Premium ($250K coverage), and Enterprise ($1M coverage). Insurance covers theft, fraud, and unauthorized access.'
    }
];

let currentCategory = 'all';

function renderFAQs(faqsToRender = faqs) {
    const faqList = document.getElementById('faqList');
    if (!faqList) return;
    
    faqList.innerHTML = '';

    const filteredFAQs = currentCategory === 'all' 
        ? faqsToRender 
        : faqsToRender.filter(f => f.category === currentCategory);

    filteredFAQs.forEach((faq, index) => {
        const faqItem = document.createElement('div');
        faqItem.className = 'faq-item';
        faqItem.innerHTML = `
            <div class="faq-question" onclick="toggleFAQ(${index})">
                <span>${faq.question}</span>
                <span class="faq-icon">+</span>
            </div>
            <div class="faq-answer">
                <p>${faq.answer}</p>
            </div>
        `;
        faqList.appendChild(faqItem);
    });
}

function toggleFAQ(index) {
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems[index]) {
        faqItems[index].classList.toggle('active');
    }
}

function filterCategory(category) {
    currentCategory = category;
    
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    renderFAQs();
}

function searchFAQ(event) {
    const searchTerm = event.target.value.toLowerCase();
    if (searchTerm === '') {
        renderFAQs();
        return;
    }

    const filtered = faqs.filter(faq => 
        faq.question.toLowerCase().includes(searchTerm) || 
        faq.answer.toLowerCase().includes(searchTerm)
    );
    renderFAQs(filtered);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    renderFAQs();
});