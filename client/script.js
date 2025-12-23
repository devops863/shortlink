// Global modal function
function openModal(type) {
    const modals = {
        contact: {
            title: 'Contact Us',
            content: `
                <p>We'd love to hear from you! Reach out with any questions or feedback.</p>
                <div style="margin-top: 1.5rem;">
                    <p><strong>Email:</strong> support@aishortener.com</p>
                    <p><strong>Hours:</strong> 24/7 Support</p>
                    <form style="margin-top: 1rem;">
                        <input type="email" placeholder="Your email" style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 8px; margin-bottom: 0.75rem;">
                        <textarea placeholder="Your message" style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 8px; margin-bottom: 0.75rem; min-height: 120px;"></textarea>
                        <button type="submit" style="background-color: #4f46e5; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 8px; cursor: pointer; width: 100%;">Send Message</button>
                    </form>
                </div>
            `
        },
        terms: {
            title: 'Terms & Conditions',
            content: `
                <h3>1. Acceptance of Terms</h3>
                <p>By using AI Shortener, you agree to these Terms & Conditions. If you do not agree, please discontinue use immediately.</p>
                
                <h3>2. License Grant</h3>
                <p>We grant you a non-exclusive, non-transferable license to use our service for personal and commercial purposes, subject to these terms.</p>
                
                <h3>3. Acceptable Use</h3>
                <p>You agree not to use AI Shortener for:</p>
                <ul style="margin-left: 1rem;">
                    <li>Illegal or unlawful purposes</li>
                    <li>Spam, phishing, or malicious content</li>
                    <li>Infringing intellectual property rights</li>
                    <li>Disrupting service or harassing users</li>
                </ul>
                
                <h3>4. Limitations of Liability</h3>
                <p>AI Shortener is provided "as-is" without warranties. We are not liable for indirect, incidental, or consequential damages.</p>
                
                <h3>5. Governing Law</h3>
                <p>These terms are governed by applicable law. Any disputes shall be resolved through mutual agreement.</p>
            `
        },
        privacy: {
            title: 'Privacy Policy',
            content: `
                <h3>1. Information Collection</h3>
                <p>We collect information you voluntarily provide when using our service, including URLs and usage analytics.</p>
                
                <h3>2. Data Usage</h3>
                <p>Your data is used solely to improve our service and provide analytics. We do not sell or share personal data with third parties.</p>
                
                <h3>3. Data Security</h3>
                <p>We implement industry-standard security measures to protect your data. However, no online service is 100% secure.</p>
                
                <h3>4. Cookies</h3>
                <p>We use cookies to remember your preferences and track analytics. You can disable cookies in your browser settings.</p>
                
                <h3>5. Third-Party Links</h3>
                <p>AI Shortener is not responsible for third-party websites you access through shortened links.</p>
                
                <h3>6. Policy Changes</h3>
                <p>We may update this policy at any time. Continued use constitutes acceptance of changes.</p>
            `
        },
        cookie: {
            title: 'Cookie Policy',
            content: `
                <h3>What Are Cookies?</h3>
                <p>Cookies are small text files stored on your device to remember preferences and track usage.</p>
                
                <h3>How We Use Cookies</h3>
                <ul style="margin-left: 1rem;">
                    <li><strong>Essential:</strong> Required for core functionality</li>
                    <li><strong>Analytics:</strong> Track usage patterns to improve service</li>
                    <li><strong>Preferences:</strong> Remember your settings and choices</li>
                </ul>
                
                <h3>Managing Cookies</h3>
                <p>You can control cookies through your browser settings. Disabling essential cookies may affect service functionality.</p>
                
                <h3>Third-Party Cookies</h3>
                <p>We may allow analytics providers to place cookies. These are governed by their own policies.</p>
            `
        },
        faq: {
            title: 'Frequently Asked Questions',
            content: `
                <h3>What is AI Shortener?</h3>
                <p>AI Shortener is a fast URL shortening service with built-in analytics and UPI payment support.</p>
                
                <h3>How long are short links valid?</h3>
                <p>Short links are permanent and never expire. They remain active forever (or until you delete them).</p>
                
                <h3>Can I customize my short URL?</h3>
                <p>Currently, URLs are auto-generated. Custom aliases may be available in future versions.</p>
                
                <h3>Is there a limit on shortened links?</h3>
                <p>Free tier: 2 links. Paid tier: Unlimited links with lifetime access.</p>
                
                <h3>Can I delete a shortened link?</h3>
                <p>Yes, you can manage and delete links from your dashboard.</p>
                
                <h3>How do I get support?</h3>
                <p>Email us at support@aishortener.com or use the Contact Us form. We respond within 24 hours.</p>
            `
        }
    };

    const modal = modals[type];
    if (!modal) return;

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

    const content = document.createElement('div');
    content.className = 'modal-content';
    content.innerHTML = `
        <div class="modal-header">
            <h2>${modal.title}</h2>
            <button class="modal-close" onclick="this.closest('.modal-overlay').remove();">×</button>
        </div>
        <div>${modal.content}</div>
    `;

    overlay.appendChild(content);
    document.body.appendChild(overlay);
}

document.addEventListener('DOMContentLoaded', () => {
    // === Logic for Handling Redirects ===
    const urlParams = new URLSearchParams(window.location.search);
    const shortCode = urlParams.get('s');

    if (shortCode) {
        handleRedirect(shortCode);
        return;
    }

    // === Helper Functions (DEFINED FIRST) ===
    
    function isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }

    function generateCode(length = 3) {
        return Math.random().toString(36).substring(2, 2 + length);
    }

    function getDb() {
        const data = localStorage.getItem('url_shortener_db');
        return data ? JSON.parse(data) : {};
    }

    function saveDb(data) {
        localStorage.setItem('url_shortener_db', JSON.stringify(data));
    }

    function getHistory() {
        const data = localStorage.getItem('url_shortener_history');
        return data ? JSON.parse(data) : [];
    }

    function saveToHistory(code) {
        const history = getHistory();
        history.push(code);
        localStorage.setItem('url_shortener_history', JSON.stringify(history));
    }

    function getPaymentStatus() {
        return localStorage.getItem('url_shortener_paid') === 'true';
    }

    function setPaymentStatus(paid) {
        localStorage.setItem('url_shortener_paid', paid ? 'true' : 'false');
    }

    function createShortLink(originalUrl) {
        const db = getDb();
        let code = generateCode();
        
        while (db[code]) {
            code = generateCode();
        }

        const newEntry = {
            originalUrl: originalUrl,
            shortCode: code,
            clicks: 0,
            createdAt: new Date().toISOString()
        };

        db[code] = newEntry;
        saveDb(db);
        saveToHistory(code);
        return newEntry;
    }

    function handleRedirect(code) {
        const db = getDb();
        const entry = db[code];

        if (entry) {
            entry.clicks += 1;
            saveDb(db);
            document.body.innerHTML = `<div style="display:flex;justify-content:center;align-items:center;height:100vh;font-family:sans-serif;">Redirecting to ${entry.originalUrl}...</div>`;
            setTimeout(() => {
                window.location.href = entry.originalUrl;
            }, 500);
        } else {
            document.body.innerHTML = `<div style="text-align:center;padding:50px;font-family:sans-serif;"><h1>404 Not Found</h1><p>Invalid short link.</p><a href="index.html">Go Home</a></div>`;
        }
    }

    function renderRecentLinks() {
        const recentLinksList = document.getElementById('recentLinksList');
        if (!recentLinksList) return;

        const db = getDb();
        const history = getHistory();
        recentLinksList.innerHTML = '';

        if (history.length === 0) {
            recentLinksList.innerHTML = '<p class="empty-state">No links generated yet.</p>';
            return;
        }

        history.slice().reverse().slice(0, 5).forEach(code => {
            const entry = db[code];
            if (entry) {
                const fullShortUrl = `${window.location.origin}/?s=${entry.shortCode}`;
                const item = document.createElement('div');
                item.className = 'link-item';
                item.innerHTML = `
                    <div class="link-info">
                        <a href="${fullShortUrl}" target="_blank" class="short-link" title="${fullShortUrl}">${entry.shortCode}</a>
                        <span class="link-original" title="${entry.originalUrl}">${entry.originalUrl}</span>
                    </div>
                    <div class="link-stats">
                        <span>🖱️ ${entry.clicks} clicks</span>
                    </div>
                `;
                recentLinksList.appendChild(item);
            }
        });
    }

    function showError(msg) {
        const errorMessage = document.getElementById('errorMessage');
        const longUrlInput = document.getElementById('longUrlInput');
        errorMessage.textContent = msg;
        errorMessage.classList.remove('hidden');
        longUrlInput.classList.add('error');
    }

    function hideError() {
        const errorMessage = document.getElementById('errorMessage');
        const longUrlInput = document.getElementById('longUrlInput');
        errorMessage.classList.add('hidden');
        longUrlInput.classList.remove('error');
    }

    function showResult(entry) {
        const fullShortUrl = `${window.location.origin}/?s=${entry.shortCode}`;
        const shortLinkDisplay = document.getElementById('shortLinkDisplay');
        const clickCountDisplay = document.getElementById('clickCount');
        const resultSection = document.getElementById('resultSection');
        const longUrlInput = document.getElementById('longUrlInput');
        
        shortLinkDisplay.textContent = entry.shortCode;
        shortLinkDisplay.href = fullShortUrl;
        shortLinkDisplay.title = fullShortUrl;
        clickCountDisplay.textContent = entry.clicks;
        resultSection.classList.remove('hidden');
        longUrlInput.value = '';
    }

    function initPaymentUI() {
        const isPaid = getPaymentStatus();
        const linkCount = getHistory().length;
        
        if (!isPaid && linkCount < 2) {
            const indicator = document.createElement('div');
            indicator.id = 'freeTierIndicator';
            indicator.style.cssText = `
                background: #fff3cd; 
                padding: 0.75rem 1rem; 
                border-radius: 8px; 
                margin-bottom: 1.5rem; 
                font-size: 0.875rem; 
                color: #856404;
                text-align: center;
            `;
            indicator.textContent = `Free Tier: ${linkCount}/2 links used. Upgrade now for unlimited links.`;
            
            const shortenerBox = document.querySelector('.shortener-box');
            if (shortenerBox && !document.getElementById('freeTierIndicator')) {
                shortenerBox.parentElement.insertBefore(indicator, shortenerBox);
            }
        }
    }

    function showPaymentModal() {
        const existing = document.getElementById('paymentModal');
        if (existing) existing.remove();

        const modal = document.createElement('div');
        modal.id = 'paymentModal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        `;

        const content = document.createElement('div');
        content.style.cssText = `
            background: white;
            border-radius: 12px;
            padding: 2rem;
            max-width: 400px;
            text-align: center;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        `;

        const upiString = 'upi://pay?pa=demo@upi&pn=AIShortener&am=99&tr=ShortenerId';
        const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiString)}`;

        content.innerHTML = `
            <h2 style="margin: 0 0 1rem 0; color: #111827; font-size: 1.5rem;">Unlock Full Access</h2>
            <p style="color: #6b7280; margin-bottom: 1.5rem;">Pay ₹99 for lifetime access via UPI</p>
            <img src="${qrApiUrl}" alt="UPI QR Code" style="width: 250px; height: 250px; border-radius: 8px; margin-bottom: 1.5rem; border: 2px solid #e5e7eb;">
            <p style="color: #6b7280; font-size: 0.875rem; margin-bottom: 1.5rem;">Scan with any UPI app</p>
            <button id="markPaidBtn" style="
                background-color: #4f46e5;
                color: white;
                padding: 0.75rem 1.5rem;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                width: 100%;
                margin-bottom: 0.75rem;
            ">I've Paid - Unlock Now</button>
            <button id="closeModalBtn" style="
                background-color: #eef2ff;
                color: #4f46e5;
                padding: 0.75rem 1.5rem;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                width: 100%;
            ">Cancel</button>
        `;

        modal.appendChild(content);
        document.body.appendChild(modal);

        const shortenBtn = document.getElementById('shortenBtn');
        document.getElementById('markPaidBtn').addEventListener('click', () => {
            setPaymentStatus(true);
            modal.remove();
            if (shortenBtn) shortenBtn.click();
        });

        document.getElementById('closeModalBtn').addEventListener('click', () => {
            modal.remove();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    // === DOM Elements ===
    const longUrlInput = document.getElementById('longUrlInput');
    const shortenBtn = document.getElementById('shortenBtn');
    const resultSection = document.getElementById('resultSection');
    const copyBtn = document.getElementById('copyBtn');
    const recentLinksList = document.getElementById('recentLinksList');

    // Load recent links on startup
    if (recentLinksList) {
        renderRecentLinks();
    }

    // Initialize payment system
    initPaymentUI();

    // Event Listener: Shorten Button
    if (shortenBtn) {
        shortenBtn.addEventListener('click', () => {
            const url = longUrlInput.value.trim();
            
            if (!isValidUrl(url)) {
                showError('Please enter a valid URL including http:// or https://');
                return;
            }

            const linkCount = getHistory().length;
            const isPaid = getPaymentStatus();
            
            if (!isPaid && linkCount >= 2) {
                showPaymentModal();
                return;
            }

            hideError();
            const result = createShortLink(url);
            showResult(result);
            renderRecentLinks();
        });
    }

    // Event Listener: Copy Button
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const shortLinkDisplay = document.getElementById('shortLinkDisplay');
            const textToCopy = shortLinkDisplay.href;
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalText = copyBtn.textContent;
                copyBtn.textContent = 'Copied!';
                copyBtn.classList.add('success');
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                    copyBtn.classList.remove('success');
                }, 2000);
            });
        });
    }
});