// ===========================
// موقع موسيقاتي - نسخة احترافية v4
// ===========================

class MosiqatiApp {
    constructor() {
        this.currentLang = localStorage.getItem('language') || 'ar';
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.currentCurrency = localStorage.getItem('currency') || 'JOD';
        this.favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        this.cartItems = JSON.parse(localStorage.getItem('cart')) || [];
        
        this.init();
    }

    init() {
        this.setupTheme();
        this.setupLanguage();
        this.setupEventListeners();
        this.updateFavoritesCount();
        this.setupNotifications();
    }

    setupTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.textContent = this.currentTheme === 'dark' ? '☀️' : '🌙';
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) themeToggle.textContent = this.currentTheme === 'dark' ? '☀️' : '🌙';
    }

    setupLanguage() {
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.addEventListener('click', () => this.toggleLanguage());
        }
        // تطبيق اللغة فوراً عند فتح الصفحة
        this.applyLanguage();
    }

    toggleLanguage() {
        this.currentLang = this.currentLang === 'ar' ? 'en' : 'ar';
        localStorage.setItem('language', this.currentLang);
        this.applyLanguage();
    }

    applyLanguage() {
        // 1. التغيير الفوري والقوي للاتجاه
        document.documentElement.setAttribute('dir', (this.currentLang === 'ar') ? 'rtl' : 'ltr');
        document.documentElement.setAttribute('lang', this.currentLang);

        // 2. تحديث نص زر اللغة
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.textContent = (this.currentLang === 'ar') ? 'EN' : 'عربي';
        }

        // 3. ترجمة النصوص
        document.querySelectorAll('[data-en]').forEach(element => {
            if (!element.hasAttribute('data-ar')) {
                element.setAttribute('data-ar', element.textContent);
            }
            element.textContent = (this.currentLang === 'en') ? element.getAttribute('data-en') : element.getAttribute('data-ar');
        });

        // 4. ترجمة الـ Placeholders
        document.querySelectorAll('[data-en-placeholder]').forEach(element => {
            if (!element.hasAttribute('data-ar-placeholder')) {
                element.setAttribute('data-ar-placeholder', element.getAttribute('placeholder'));
            }
            element.setAttribute('placeholder', (this.currentLang === 'en') ? element.getAttribute('data-en-placeholder') : element.getAttribute('data-ar-placeholder'));
        });

        // 5. ترجمة التنبيهات (Titles)
        document.querySelectorAll('[data-en-title]').forEach(element => {
            if (!element.hasAttribute('data-ar-title')) {
                element.setAttribute('data-ar-title', element.getAttribute('title'));
            }
            element.setAttribute('title', (this.currentLang === 'en') ? element.getAttribute('data-en-title') : element.getAttribute('data-ar-title'));
        });
    }

    setupNotifications() {
        this.notificationContainer = document.getElementById('notificationContainer');
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        if (this.notificationContainer) this.notificationContainer.appendChild(notification);
        else document.body.appendChild(notification);
        setTimeout(() => { notification.remove(); }, 3000);
    }

    setupEventListeners() {
        const hamburger = document.querySelector('.hamburger');
        if (hamburger) hamburger.addEventListener('click', () => this.toggleMobileMenu());
    }

    updateFavoritesCount() {
        const badge = document.getElementById('favCount');
        if (badge) badge.textContent = this.favorites.length;
    }

    toggleMobileMenu() {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        if (navMenu && hamburger) {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        }
    }
}

let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new MosiqatiApp();
});