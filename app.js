// アプリケーションのメイン機能
class DailyWisdomApp {
    constructor() {
        this.currentLanguage = 'jp';
        this.currentMood = null;
        this.currentQuote = null;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadLanguagePreference();
        this.updateLanguageDisplay();
    }
    
    setupEventListeners() {
        // 言語切り替えボタン
        const langToggle = document.getElementById('langToggle');
        langToggle.addEventListener('click', () => this.toggleLanguage());
        
        // 気分選択ボタン
        const moodCards = document.querySelectorAll('.mood-card');
        moodCards.forEach(card => {
            card.addEventListener('click', (e) => {
                const mood = e.currentTarget.dataset.mood;
                this.selectMood(mood);
            });
        });
        
        // 格言画面のボタン
        const newQuoteBtn = document.getElementById('newQuoteBtn');
        const backToMoodBtn = document.getElementById('backToMoodBtn');
        
        newQuoteBtn.addEventListener('click', () => this.showNewQuote());
        backToMoodBtn.addEventListener('click', () => this.backToMoodSelection());
        
        // キーボードナビゲーション
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
    }
    
    loadLanguagePreference() {
        // ローカルストレージから言語設定を読み込み
        const savedLanguage = localStorage.getItem('dailyWisdom_language');
        if (savedLanguage && (savedLanguage === 'jp' || savedLanguage === 'en')) {
            this.currentLanguage = savedLanguage;
        } else {
            // ブラウザの言語設定から推測
            const browserLang = navigator.language || navigator.userLanguage;
            this.currentLanguage = browserLang.startsWith('ja') ? 'jp' : 'en';
        }
    }
    
    saveLanguagePreference() {
        localStorage.setItem('dailyWisdom_language', this.currentLanguage);
    }
    
    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'jp' ? 'en' : 'jp';
        this.updateLanguageDisplay();
        this.saveLanguagePreference();
        
        // 格言表示中の場合は、同じ気分で新しい格言を表示
        if (this.currentMood) {
            this.showQuote(this.currentMood);
        }
    }
    
    updateLanguageDisplay() {
        document.body.setAttribute('data-lang', this.currentLanguage);
        
        const langToggle = document.getElementById('langToggle');
        const langText = langToggle.querySelector('.lang-text');
        langText.textContent = this.currentLanguage === 'jp' ? 'EN' : '日本語';
        
        // フォントファミリーの更新
        if (this.currentLanguage === 'jp') {
            document.body.style.fontFamily = "'Noto Sans JP', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif";
        } else {
            document.body.style.fontFamily = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif";
        }
    }
    
    selectMood(mood) {
        this.currentMood = mood;
        this.showQuote(mood);
        
        // アナリティクス（将来的な拡張用）
        this.logMoodSelection(mood);
    }
    
    showQuote(mood) {
        const quote = getRandomQuote(mood, this.currentLanguage);
        this.currentQuote = quote;
        
        // 格言を表示
        const quoteText = document.getElementById('quoteText');
        const quoteAuthor = document.getElementById('quoteAuthor');
        
        quoteText.textContent = quote.text;
        quoteAuthor.textContent = quote.author;
        
        // 画面を切り替え
        this.showQuoteDisplay();
        
        // アニメーション効果
        this.animateQuoteDisplay();
    }
    
    showQuoteDisplay() {
        const moodSelection = document.getElementById('moodSelection');
        const quoteDisplay = document.getElementById('quoteDisplay');
        
        moodSelection.style.display = 'none';
        quoteDisplay.style.display = 'block';
        
        // スクロールを最上部に
        window.scrollTo(0, 0);
    }
    
    showMoodSelection() {
        const moodSelection = document.getElementById('moodSelection');
        const quoteDisplay = document.getElementById('quoteDisplay');
        
        quoteDisplay.style.display = 'none';
        moodSelection.style.display = 'block';
        
        // スクロールを最上部に
        window.scrollTo(0, 0);
    }
    
    showNewQuote() {
        if (this.currentMood) {
            this.showQuote(this.currentMood);
        }
    }
    
    backToMoodSelection() {
        this.currentMood = null;
        this.currentQuote = null;
        this.showMoodSelection();
    }
    
    animateQuoteDisplay() {
        const quoteCard = document.querySelector('.quote-card');
        
        // リセット
        quoteCard.style.opacity = '0';
        quoteCard.style.transform = 'translateY(20px)';
        
        // アニメーション実行
        setTimeout(() => {
            quoteCard.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            quoteCard.style.opacity = '1';
            quoteCard.style.transform = 'translateY(0)';
        }, 50);
    }
    
    handleKeyDown(e) {
        // Escapeキーで気分選択に戻る
        if (e.key === 'Escape' && this.currentMood) {
            this.backToMoodSelection();
        }
        
        // Enterキーで新しい格言を表示
        if (e.key === 'Enter' && this.currentMood) {
            this.showNewQuote();
        }
        
        // Spaceキーで言語切り替え
        if (e.key === ' ' && e.ctrlKey) {
            e.preventDefault();
            this.toggleLanguage();
        }
    }
    
    logMoodSelection(mood) {
        // 使用統計の記録（プライバシーに配慮）
        const today = new Date().toDateString();
        const usage = JSON.parse(localStorage.getItem('dailyWisdom_usage') || '{}');
        
        if (!usage[today]) {
            usage[today] = {};
        }
        
        usage[today][mood] = (usage[today][mood] || 0) + 1;
        
        // 過去30日分のみ保持
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        
        Object.keys(usage).forEach(date => {
            if (new Date(date) < thirtyDaysAgo) {
                delete usage[date];
            }
        });
        
        localStorage.setItem('dailyWisdom_usage', JSON.stringify(usage));
    }
    
    // PWA関連の機能
    initPWA() {
        // サービスワーカーの登録
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then((registration) => {
                        console.log('ServiceWorker registration successful');
                    })
                    .catch((error) => {
                        console.log('ServiceWorker registration failed');
                    });
            });
        }
        
        // インストールプロンプトの処理
        let deferredPrompt;
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            
            // インストールボタンを表示（必要に応じて）
            this.showInstallPrompt(deferredPrompt);
        });
    }
    
    showInstallPrompt(deferredPrompt) {
        // インストールプロンプトの表示ロジック
        // 必要に応じて実装
    }
    
    // ユーティリティメソッド
    shareQuote() {
        if (this.currentQuote && navigator.share) {
            const moodName = getMoodDisplayName(this.currentMood, this.currentLanguage);
            const shareText = `"${this.currentQuote.text}" - ${this.currentQuote.author}\n\n今日の格言 | Daily Wisdom`;
            
            navigator.share({
                title: '今日の格言 | Daily Wisdom',
                text: shareText,
                url: window.location.href
            }).catch((error) => {
                console.log('Sharing failed:', error);
            });
        } else {
            // フォールバック: クリップボードにコピー
            this.copyQuoteToClipboard();
        }
    }
    
    copyQuoteToClipboard() {
        if (this.currentQuote) {
            const shareText = `"${this.currentQuote.text}" - ${this.currentQuote.author}`;
            
            if (navigator.clipboard) {
                navigator.clipboard.writeText(shareText).then(() => {
                    this.showNotification(
                        this.currentLanguage === 'jp' ? 
                        'クリップボードにコピーしました' : 
                        'Copied to clipboard'
                    );
                });
            }
        }
    }
    
    showNotification(message) {
        // 簡単な通知表示（必要に応じて実装）
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            z-index: 1000;
            animation: fadeInOut 3s ease-in-out;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// アプリケーションの初期化
document.addEventListener('DOMContentLoaded', () => {
    window.dailyWisdomApp = new DailyWisdomApp();
    
    // PWA機能の初期化
    window.dailyWisdomApp.initPWA();
});

// CSS アニメーション追加
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateY(-10px); }
        20% { opacity: 1; transform: translateY(0); }
        80% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-10px); }
    }
    
    .notification {
        font-family: inherit;
        font-size: 0.875rem;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }
`;
document.head.appendChild(style);
