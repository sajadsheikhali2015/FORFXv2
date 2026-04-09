
import { ACADEMY_CONTENT, QUIZ_QUESTIONS, TELEGRAM_LINK, AFFILIATE_LINK } from './data.js';

// --- State ---
let currentState = {
    view: 'home',
    theme: localStorage.getItem('theme') || 'dark',
    user: JSON.parse(localStorage.getItem('userProfile')) || { name: '', bio: '', avatarId: 'default' },
    quiz: {
        step: 'register',
        currentQuestion: 0,
        answers: [],
        timeLeft: 120,
        score: 0,
        timer: null
    },
    agent: {
        isLoggedIn: false,
        activeTab: 'Overview'
    }
};

// --- Initialization ---
function init() {
    applyTheme();
    renderTicker();
    createCandlesticks();
    window.addEventListener('scroll', handleScroll);
    
    // Initial Route
    const path = window.location.hash.replace('#', '') || 'home';
    navigateTo(path);
}

// --- Router ---
window.navigateTo = function(view) {
    currentState.view = view;
    window.location.hash = view;
    render();
    window.scrollTo(0, 0);
    updateActiveLink();
};

function updateActiveLink() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.id === `link-${currentState.view}`) {
            link.classList.add('active');
        }
    });
}

// --- Theme ---
window.toggleTheme = function() {
    currentState.theme = currentState.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', currentState.theme);
    applyTheme();
    renderTicker(); // Re-render ticker for theme change
};

function applyTheme() {
    const body = document.body;
    const icon = document.getElementById('theme-icon');
    if (currentState.theme === 'light') {
        body.classList.add('light');
        if (icon) icon.setAttribute('data-lucide', 'moon');
    } else {
        body.classList.remove('light');
        if (icon) icon.setAttribute('data-lucide', 'sun');
    }
    lucide.createIcons();
}

// --- UI Helpers ---
function handleScroll() {
    const nav = document.getElementById('main-nav');
    if (window.scrollY > 20) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
}

function renderTicker() {
    const container = document.getElementById('ticker-container');
    if (!container) return;
    container.innerHTML = '<div class="tradingview-widget-container"><div class="tradingview-widget-container__widget"></div></div>';
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
        "symbols": [
            { "proName": "FX_IDC:EURUSD", "title": "EUR/USD" },
            { "proName": "BITSTAMP:BTCUSD", "title": "BTC/USD" },
            { "proName": "FX:XAUUSD", "title": "Gold" },
            { "proName": "FX:GBPUSD", "title": "GBP/USD" },
            { "proName": "FX:USDJPY", "title": "USD/JPY" },
            { "proName": "BITSTAMP:ETHUSD", "title": "ETH/USD" }
        ],
        "showSymbolLogo": true,
        "colorTheme": currentState.theme,
        "isTransparent": true,
        "displayMode": "adaptive",
        "locale": "en"
    });
    container.appendChild(script);
}

function createCandlesticks() {
    const container = document.getElementById('candlesticks');
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < 25; i++) {
        const candle = document.createElement('div');
        candle.className = 'candlestick';
        const color = Math.random() > 0.5 ? '#00ff41' : '#ff3131';
        candle.style.left = `${Math.random() * 100}%`;
        candle.style.top = `${Math.random() * 100}%`;
        candle.style.height = `${30 + Math.random() * 80}px`;
        candle.style.backgroundColor = color;
        candle.style.boxShadow = `0 0 15px ${color}66`;
        candle.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(candle);
    }
}

// --- Views ---

const Views = {
    home: () => `
        <section class="hero">
            <div class="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold text-neon-green border border-neon-green/30 bg-neon-green/5 mb-10" style="display: inline-flex; align-items: center; gap: 8px;">
                <span style="width: 8px; height: 8px; background: var(--neon-green); border-radius: 50%; box-shadow: 0 0 8px var(--neon-green);"></span>
                پلتفرم هوشمند آموزش و تحلیل ترید
            </div>
            <h1>مرزهای سودآوری را <br> <span class="gradient-text">دوباره تعریف کنید</span></h1>
            <p>
                ${currentState.user.name ? `سلام <span style="color: var(--neon-green); font-weight: bold;">${currentState.user.name}</span> عزیز، آماده شکار فرصت‌ها هستید؟ 🦅` : 'در آکادمی FORFX، ما دانش را به ثروت تبدیل می‌کنیم. با متدهای حرفه‌ای، مسیر استقلال مالی شما هموارتر از همیشه است.'}
            </p>
            <div style="display: flex; gap: 20px;">
                <button class="btn btn-primary" onclick="navigateTo('quiz')">شروع چالش ۱۰ مرحله‌ای</button>
                <button class="btn btn-secondary" onclick="navigateTo('academy')">ورود به آکادمی</button>
            </div>
        </section>
        
        <section style="padding: 60px 20px; background: rgba(255,255,255,0.02); border-top: 1px solid rgba(255,255,255,0.05); border-bottom: 1px solid rgba(255,255,255,0.05);">
            <div style="max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 40px; text-align: center;">
                <div><div style="font-size: 2rem; font-weight: 900;">+۵۰۰</div><div style="font-size: 0.75rem; color: #64748b; font-weight: 700; text-transform: uppercase;">دانشجوی فعال</div></div>
                <div><div style="font-size: 2rem; font-weight: 900;">۸۵٪</div><div style="font-size: 0.75rem; color: #64748b; font-weight: 700; text-transform: uppercase;">دقت تحلیل‌ها</div></div>
                <div><div style="font-size: 2rem; font-weight: 900;">+۱۰۰</div><div style="font-size: 0.75rem; color: #64748b; font-weight: 700; text-transform: uppercase;">ساعت آموزش</div></div>
                <div><div style="font-size: 2rem; font-weight: 900;">۹۸٪</div><div style="font-size: 0.75rem; color: #64748b; font-weight: 700; text-transform: uppercase;">رضایت کاربران</div></div>
            </div>
        </section>
    `,

    academy: () => `
        <div style="padding: 60px 20px; text-align: center;">
            <span style="color: var(--neon-green); font-weight: 700; text-transform: uppercase; font-size: 0.875rem; letter-spacing: 2px;">پایگاه دانش</span>
            <h2 style="font-size: 3rem; font-weight: 900; margin: 20px 0;">تسلط بر مفاهیم پایه</h2>
            <div style="width: 100px; height: 4px; background: var(--neon-green); margin: 0 auto; border-radius: 2px; box-shadow: 0 0 15px var(--neon-green);"></div>
        </div>
        <div class="academy-grid">
            ${ACADEMY_CONTENT.map((item, idx) => `
                <div class="card glass-panel ${item.type === 'risk' ? 'risk' : ''}">
                    <div class="card-icon">
                        <i data-lucide="${item.icon}"></i>
                    </div>
                    <h3 style="margin-bottom: 12px;">${item.title}</h3>
                    <p style="color: #94a3b8; font-size: 0.875rem; margin-bottom: 24px;">${item.description}</p>
                    <div style="background: rgba(255,255,255,0.05); padding: 16px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);">
                        <div style="font-size: 0.75rem; font-weight: 900; color: var(--neon-green); margin-bottom: 8px;">مثال کاربردی:</div>
                        <p style="font-size: 0.875rem; font-style: italic; color: #cbd5e1;">"${item.example}"</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `,

    quiz: () => {
        const { step } = currentState.quiz;
        if (step === 'register') {
            return `
                <div style="min-height: 70vh; display: flex; align-items: center; justify-content: center; padding: 20px;">
                    <div class="glass-panel" style="padding: 40px; border-radius: 32px; max-width: 400px; width: 100%; text-align: center; border-top: 4px solid var(--neon-green);">
                        <h2 style="font-size: 2rem; font-weight: 900; margin-bottom: 12px;">چالش مهارت ترید</h2>
                        <p style="color: #94a3b8; margin-bottom: 32px;">اطلاعات خود را وارد کنید و جایزه بگیرید.</p>
                        <form onsubmit="startQuiz(event)" style="display: flex; flex-direction: column; gap: 20px; text-align: right;">
                            <div>
                                <label style="display: block; font-size: 0.875rem; font-weight: 700; color: var(--neon-green); margin-bottom: 8px;">نام تریدر</label>
                                <input type="text" id="quiz-name" required style="width: 100%; padding: 12px; background: rgba(0,0,0,0.5); border: 1px solid #334155; border-radius: 12px; color: white;">
                            </div>
                            <div>
                                <label style="display: block; font-size: 0.875rem; font-weight: 700; color: var(--neon-green); margin-bottom: 8px;">شماره تماس</label>
                                <input type="tel" id="quiz-phone" required style="width: 100%; padding: 12px; background: rgba(0,0,0,0.5); border: 1px solid #334155; border-radius: 12px; color: white; text-align: left;" dir="ltr">
                            </div>
                            <div>
                                <label style="display: block; font-size: 0.875rem; font-weight: 700; color: var(--neon-green); margin-bottom: 8px;">ایمیل</label>
                                <input type="email" id="quiz-email" required style="width: 100%; padding: 12px; background: rgba(0,0,0,0.5); border: 1px solid #334155; border-radius: 12px; color: white; text-align: left;" dir="ltr">
                            </div>
                            <button type="submit" class="btn btn-primary" style="margin-top: 20px;">شروع چالش</button>
                        </form>
                    </div>
                </div>
            `;
        }
        if (step === 'quiz') {
            const q = QUIZ_QUESTIONS[currentState.quiz.currentQuestion];
            const progress = (currentState.quiz.currentQuestion / QUIZ_QUESTIONS.length) * 100;
            return `
                <div style="max-width: 800px; margin: 60px auto; padding: 20px;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 24px;">
                        <div>
                            <div style="color: #64748b; font-size: 0.875rem;">سوال</div>
                            <div style="font-size: 2rem; font-weight: 900;">${currentState.quiz.currentQuestion + 1} <span style="font-size: 1rem; color: #475569;">/ ${QUIZ_QUESTIONS.length}</span></div>
                        </div>
                        <div style="background: rgba(0, 255, 65, 0.1); border: 1px solid rgba(0, 255, 65, 0.3); padding: 8px 16px; border-radius: 12px; color: var(--neon-green); font-weight: 700; font-family: monospace;">
                            ${currentState.quiz.timeLeft}s
                        </div>
                    </div>
                    <div style="width: 100%; height: 8px; background: #1e293b; border-radius: 4px; margin-bottom: 40px; overflow: hidden;">
                        <div style="width: ${progress}%; height: 100%; background: var(--neon-green); box-shadow: 0 0 10px var(--neon-green); transition: width 0.3s;"></div>
                    </div>
                    <div class="glass-panel" style="padding: 40px; border-radius: 32px;">
                        <h3 style="font-size: 1.75rem; font-weight: 700; margin-bottom: 40px;">${q.question}</h3>
                        <div style="display: grid; gap: 16px;">
                            ${q.options.map((opt, i) => `
                                <button onclick="handleQuizAnswer('${opt}')" style="width: 100%; text-align: right; padding: 20px; background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.05); border-radius: 16px; color: #e2e8f0; font-weight: 500; cursor: pointer; transition: all 0.3s;" onmouseover="this.style.borderColor='var(--neon-green)'; this.style.background='rgba(0,255,65,0.05)'" onmouseout="this.style.borderColor='rgba(255,255,255,0.05)'; this.style.background='rgba(0,0,0,0.4)'">
                                    ${opt}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        }
        if (step === 'result') {
            const isSuccess = currentState.quiz.score >= 800;
            return `
                <div style="min-height: 70vh; display: flex; align-items: center; justify-content: center; padding: 20px;">
                    <div class="glass-panel" style="padding: 60px; border-radius: 32px; max-width: 500px; width: 100%; text-align: center; border: 2px solid ${isSuccess ? 'var(--neon-green)' : '#ef4444'}; box-shadow: 0 0 30px ${isSuccess ? 'rgba(0,255,65,0.2)' : 'rgba(239,68,68,0.2)'};">
                        <div style="font-size: 4rem; margin-bottom: 24px;">${isSuccess ? '🏆' : '⚠️'}</div>
                        <h2 style="font-size: 2rem; font-weight: 900; margin-bottom: 8px;">${currentState.user.name}</h2>
                        <div style="color: #94a3b8; margin-bottom: 24px;">امتیاز نهایی: <span style="font-size: 1.5rem; font-weight: 900; color: ${isSuccess ? 'var(--neon-green)' : '#ef4444'};">${currentState.quiz.score}</span></div>
                        <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 32px; color: ${isSuccess ? 'var(--neon-green)' : '#94a3b8'};">${isSuccess ? 'تبریک! شما یک Master Trader هستید' : 'نیاز به آموزش بیشتر دارید'}</h3>
                        
                        ${isSuccess ? `
                            <div style="background: rgba(0,255,65,0.1); border: 1px solid var(--neon-green); padding: 24px; border-radius: 20px; margin-bottom: 32px;">
                                <p style="color: #86efac; font-size: 0.875rem; font-weight: 700; margin-bottom: 16px;">با این کد از ۲۰٪ تخفیف ویژه برای چالش‌های Forfx بهره‌مند شوید.</p>
                                <div style="background: #000; border: 1px solid rgba(0,255,65,0.4); padding: 12px; border-radius: 12px; display: flex; justify-content: space-between; align-items: center;">
                                    <span style="font-family: monospace; font-size: 1.5rem; font-weight: 900; color: var(--neon-green); letter-spacing: 4px;">Nikpour20</span>
                                    <button onclick="copyToClipboard('Nikpour20')" class="btn btn-primary" style="padding: 8px 16px; font-size: 0.875rem;">کپی</button>
                                </div>
                            </div>
                        ` : `
                            <div style="background: rgba(239,68,68,0.1); border: 1px solid #ef4444; padding: 16px; border-radius: 12px; color: #fca5a5; font-size: 0.875rem; margin-bottom: 32px;">
                                امتیاز شما کمتر از ۸۰۰ است. برای دریافت کد تخفیف، دانش خود را ارتقا دهید.
                            </div>
                        `}
                        
                        <div style="display: flex; flex-direction: column; gap: 16px;">
                            <a href="${TELEGRAM_LINK}" target="_blank" class="btn btn-primary" style="background: #2563eb; box-shadow: 0 0 20px rgba(37,99,235,0.3);">عضویت در کانال تلگرام</a>
                            <button onclick="navigateTo('leaderboard')" class="btn btn-secondary">مشاهده جدول برترین‌ها</button>
                        </div>
                    </div>
                </div>
            `;
        }
    },

    analysis: () => `
        <div style="padding: 40px 20px; text-align: center;">
            <span style="color: var(--neon-green); font-weight: 700; text-transform: uppercase; font-size: 0.875rem; letter-spacing: 2px;">اتاق فرمان تحلیل</span>
            <h2 style="font-size: 3rem; font-weight: 900; margin: 20px 0;">آنالیز <span class="gradient-text">هوشمند و تعاملی</span></h2>
            <div style="margin-bottom: 40px;">
                <a href="${TELEGRAM_LINK}" target="_blank" class="btn btn-primary" style="background: #2563eb; box-shadow: 0 0 30px rgba(37,99,235,0.4);">دریافت سیگنال‌های روزانه</a>
            </div>
        </div>
        <div style="max-width: 1200px; margin: 0 auto; padding: 20px; display: grid; grid-template-columns: 1fr; gap: 40px;">
            <div class="glass-panel" style="padding: 32px; border-radius: 32px; margin-bottom: 40px;">
                <h3 style="margin-bottom: 24px; display: flex; align-items: center; gap: 12px;"><i data-lucide="calculator"></i> ابزار فیبوناچی اصلاحی</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 24px;">
                    <div>
                        <label style="display: block; font-size: 0.75rem; color: #94a3b8; margin-bottom: 8px;">نقطه شروع (A)</label>
                        <input type="number" id="fibo-start" value="1.1000" style="width: 100%; padding: 12px; background: rgba(0,0,0,0.5); border: 1px solid #334155; border-radius: 12px; color: white;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.75rem; color: #94a3b8; margin-bottom: 8px;">نقطه پایان (B)</label>
                        <input type="number" id="fibo-end" value="1.0500" style="width: 100%; padding: 12px; background: rgba(0,0,0,0.5); border: 1px solid #334155; border-radius: 12px; color: white;">
                    </div>
                </div>
                <button onclick="calculateFibo()" class="btn btn-primary" style="width: 100%; margin-bottom: 32px;">محاسبه سطوح</button>
                <div id="fibo-results" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 12px;"></div>
            </div>
            <div class="glass-panel" style="height: 600px; border-radius: 32px; overflow: hidden; position: relative;">
                <iframe src="https://s.tradingview.com/widgetembed/?symbol=FX%3AEURUSD&interval=H1&theme=dark&style=1&locale=en" style="width: 100%; height: 100%; border: none;"></iframe>
            </div>
        </div>
    `,

    news: () => `
        <div style="padding: 40px 20px; text-align: center;">
            <span style="color: #fb923c; font-weight: 700; text-transform: uppercase; font-size: 0.875rem; letter-spacing: 2px;">اتاق خبر فارکس</span>
            <h2 style="font-size: 3rem; font-weight: 900; margin: 20px 0;">تقویم اقتصادی <span style="background: linear-gradient(to right, #fb923c, #ef4444); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">لحظه‌ای</span></h2>
        </div>
        <div style="max-width: 1200px; margin: 0 auto; padding: 20px;">
            <div class="glass-panel" style="border-radius: 32px; overflow: hidden;">
                <div style="padding: 24px; background: rgba(15, 23, 42, 0.8); border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center;">
                    <h3 style="font-weight: 700;">رویدادهای امروز</h3>
                    <button onclick="render()" class="btn-secondary" style="padding: 8px;"><i data-lucide="refresh-ccw"></i></button>
                </div>
                <div style="overflow-x: auto;">
                    <table style="width: 100%; text-align: right; border-collapse: collapse;">
                        <thead style="background: rgba(255,255,255,0.05); font-size: 0.75rem; color: #94a3b8; text-transform: uppercase;">
                            <tr>
                                <th style="padding: 16px;">زمان</th>
                                <th style="padding: 16px;">ارز</th>
                                <th style="padding: 16px;">اهمیت</th>
                                <th style="padding: 16px;">رویداد</th>
                                <th style="padding: 16px;">پیش‌بینی</th>
                                <th style="padding: 16px;">قبلی</th>
                            </tr>
                        </thead>
                        <tbody style="font-size: 0.875rem;">
                            ${[
                                { time: '14:30', currency: 'USD', impact: 'HIGH', event: 'Core CPI m/m', forecast: '0.3%', previous: '0.4%' },
                                { time: '16:00', currency: 'GBP', impact: 'MEDIUM', event: 'GDP q/q', forecast: '0.1%', previous: '0.2%' },
                                { time: '18:15', currency: 'EUR', impact: 'HIGH', event: 'ECB Press Conference', forecast: '-', previous: '-' },
                                { time: '20:30', currency: 'CAD', impact: 'LOW', event: 'Retail Sales', forecast: '0.5%', previous: '0.3%' }
                            ].map(item => `
                                <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                    <td style="padding: 16px; font-family: monospace;">${item.time}</td>
                                    <td style="padding: 16px; font-weight: 900;">${item.currency}</td>
                                    <td style="padding: 16px;"><span style="background: ${item.impact === 'HIGH' ? 'rgba(239,68,68,0.1)' : item.impact === 'MEDIUM' ? 'rgba(245,158,11,0.1)' : 'rgba(34,197,94,0.1)'}; color: ${item.impact === 'HIGH' ? '#ef4444' : item.impact === 'MEDIUM' ? '#f59e0b' : '#22c55e'}; padding: 2px 8px; border-radius: 4px; font-size: 0.625rem; font-weight: 700;">${item.impact}</span></td>
                                    <td style="padding: 16px; font-weight: 700;">${item.event}</td>
                                    <td style="padding: 16px; font-family: monospace;">${item.forecast}</td>
                                    <td style="padding: 16px; font-family: monospace;">${item.previous}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `,

    funding: () => `
        <div style="padding: 60px 20px; text-align: center;">
            <h2 style="font-size: 3rem; font-weight: 900; margin-bottom: 16px;">دریافت سرمایه و <span style="color: var(--neon-green);">چالش‌ها</span></h2>
            <div style="width: 100px; height: 4px; background: var(--neon-green); margin: 0 auto; border-radius: 2px; box-shadow: 0 0 15px var(--neon-green);"></div>
        </div>
        <div class="academy-grid">
            ${[
                { id: 'legend', title: 'حساب لجند', fee: 55, balance: '5,000', color: '#facc15' },
                { id: 'peak', title: 'حساب پیک اسکلپ', fee: 44, balance: '5,000', color: '#60a5fa' },
                { id: 'flash', title: 'حساب فلش', fee: 50, balance: '5,000', color: '#c084fc' }
            ].map(plan => `
                <div class="card glass-panel" style="text-align: center; border-color: ${plan.color}33;">
                    <h3 style="font-size: 1.5rem; margin-bottom: 12px;">${plan.title}</h3>
                    <p style="color: #94a3b8; font-size: 0.875rem; margin-bottom: 32px;">بهترین گزینه برای رشد سریع سرمایه.</p>
                    <div style="background: rgba(0,0,0,0.3); padding: 24px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.05);">
                        <div style="font-size: 0.75rem; color: #64748b; margin-bottom: 4px;">Balance</div>
                        <div style="font-size: 1.5rem; font-weight: 900; margin-bottom: 16px;">$${plan.balance}</div>
                        <div style="font-size: 2rem; font-weight: 900; color: ${plan.color};">$${plan.fee}</div>
                        <a href="${AFFILIATE_LINK}" target="_blank" class="btn btn-primary" style="background: ${plan.color}; color: #000; width: 100%; margin-top: 24px; display: block;">شروع چالش</a>
                    </div>
                </div>
            `).join('')}
        </div>
    `,

    calculator: () => `
        <div style="max-width: 600px; margin: 60px auto; padding: 20px;">
            <div style="text-align: center; margin-bottom: 40px;">
                <h2 style="font-size: 2.5rem; font-weight: 900;">محاسبه‌گر پوزیشن</h2>
                <p style="color: #94a3b8;">مدیریت ریسک حرفه‌ای برای هر معامله</p>
            </div>
            <div class="glass-panel" style="padding: 40px; border-radius: 32px; border-top: 4px solid var(--apple-blue);">
                <div style="display: grid; grid-template-columns: 1fr; gap: 20px; margin-bottom: 32px;">
                    <div>
                        <label style="display: block; font-size: 0.75rem; font-weight: 700; color: #94a3b8; margin-bottom: 8px;">سرمایه کل ($)</label>
                        <input type="number" id="pos-balance" value="10000" style="width: 100%; padding: 12px; background: rgba(0,0,0,0.5); border: 1px solid #334155; border-radius: 12px; color: white;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.75rem; font-weight: 700; color: #94a3b8; margin-bottom: 8px;">ریسک (درصد)</label>
                        <input type="number" id="pos-risk" value="1" style="width: 100%; padding: 12px; background: rgba(0,0,0,0.5); border: 1px solid #334155; border-radius: 12px; color: white;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.75rem; font-weight: 700; color: #94a3b8; margin-bottom: 8px;">حد ضرر (پیپ)</label>
                        <input type="number" id="pos-sl" value="20" style="width: 100%; padding: 12px; background: rgba(0,0,0,0.5); border: 1px solid #334155; border-radius: 12px; color: white;">
                    </div>
                </div>
                <button onclick="calculatePosition()" class="btn btn-primary" style="width: 100%; background: var(--apple-blue); margin-bottom: 32px;">محاسبه حجم</button>
                <div id="pos-result" style="background: rgba(0,122,255,0.1); border: 1px solid var(--apple-blue); padding: 32px; border-radius: 20px; text-align: center;">
                    <div style="font-size: 0.75rem; color: #94a3b8; font-weight: 700; margin-bottom: 8px;">حجم پیشنهادی (Lot)</div>
                    <div id="pos-value" style="font-size: 3rem; font-weight: 900; color: var(--apple-blue);">0.50</div>
                </div>
            </div>
        </div>
    `,

    'margin-calculator': () => `
        <div style="max-width: 600px; margin: 60px auto; padding: 20px;">
            <div style="text-align: center; margin-bottom: 40px;">
                <h2 style="font-size: 2.5rem; font-weight: 900;">محاسبه‌گر مارجین</h2>
                <p style="color: #94a3b8;">محاسبه دقیق وجه تضمین مورد نیاز</p>
            </div>
            <div class="glass-panel" style="padding: 40px; border-radius: 32px; border-top: 4px solid var(--neon-green);">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 32px;">
                    <div>
                        <label style="display: block; font-size: 0.75rem; font-weight: 700; color: #94a3b8; margin-bottom: 8px;">قیمت جاری</label>
                        <input type="number" id="calc-price" value="1.0850" style="width: 100%; padding: 12px; background: rgba(0,0,0,0.5); border: 1px solid #334155; border-radius: 12px; color: white;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.75rem; font-weight: 700; color: #94a3b8; margin-bottom: 8px;">لوریج</label>
                        <input type="number" id="calc-leverage" value="100" style="width: 100%; padding: 12px; background: rgba(0,0,0,0.5); border: 1px solid #334155; border-radius: 12px; color: white;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.75rem; font-weight: 700; color: #94a3b8; margin-bottom: 8px;">حجم (Lot)</label>
                        <input type="number" id="calc-lot" value="1" style="width: 100%; padding: 12px; background: rgba(0,0,0,0.5); border: 1px solid #334155; border-radius: 12px; color: white;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.75rem; font-weight: 700; color: #94a3b8; margin-bottom: 8px;">Contract Size</label>
                        <input type="number" id="calc-contract" value="100000" style="width: 100%; padding: 12px; background: rgba(0,0,0,0.5); border: 1px solid #334155; border-radius: 12px; color: white;">
                    </div>
                </div>
                <button onclick="calculateMargin()" class="btn btn-primary" style="width: 100%; margin-bottom: 32px;">محاسبه مارجین</button>
                <div style="background: rgba(0,255,65,0.1); border: 1px solid var(--neon-green); padding: 32px; border-radius: 20px; text-align: center;">
                    <div style="font-size: 0.75rem; color: #94a3b8; font-weight: 700; margin-bottom: 8px;">مارجین مورد نیاز</div>
                    <div id="margin-value" style="font-size: 3rem; font-weight: 900; color: var(--neon-green); text-shadow: 0 0 15px var(--neon-green);">$1,085.00</div>
                </div>
            </div>
        </div>
    `,

    leaderboard: () => `
        <div style="padding: 60px 20px; text-align: center;">
            <h2 style="font-size: 3rem; font-weight: 900; margin-bottom: 16px;">تالار مشاهیر</h2>
            <p style="color: #94a3b8;">برترین تریدرهای هفته با بالاترین امتیاز انضباط و دانش</p>
        </div>
        <div style="max-width: 1000px; margin: 0 auto; padding: 20px;">
            <div class="glass-panel" style="border-radius: 32px; overflow: hidden;">
                <table style="width: 100%; text-align: right; border-collapse: collapse;">
                    <thead style="background: rgba(255,255,255,0.05); font-size: 0.75rem; color: #94a3b8; text-transform: uppercase;">
                        <tr>
                            <th style="padding: 24px;">رتبه</th>
                            <th style="padding: 24px;">تریدر</th>
                            <th style="padding: 24px;">سطح</th>
                            <th style="padding: 24px;">امتیاز</th>
                        </tr>
                    </thead>
                    <tbody style="font-size: 1rem;">
                        ${[
                            { rank: 1, name: 'Ali Rezai', score: 1240, level: 'Master' },
                            { rank: 2, name: 'Sarah J.', score: 1180, level: 'Master' },
                            { rank: 3, name: 'Michael R.', score: 1150, level: 'Master' }
                        ].map(t => `
                            <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                <td style="padding: 24px;"><span style="background: ${t.rank === 1 ? '#facc15' : t.rank === 2 ? '#94a3b8' : '#b45309'}; color: #000; padding: 4px 12px; border-radius: 8px; font-weight: 900;">${t.rank}</span></td>
                                <td style="padding: 24px; font-weight: 700;">${t.name}</td>
                                <td style="padding: 24px;"><span style="background: rgba(0,255,65,0.1); color: var(--neon-green); padding: 4px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 700;">${t.level}</span></td>
                                <td style="padding: 24px; font-family: monospace; font-weight: 900; font-size: 1.25rem;">${t.score}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `,

    profile: () => `
        <div style="max-width: 800px; margin: 60px auto; padding: 20px;">
            <div style="text-align: center; margin-bottom: 40px;">
                <h2 style="font-size: 2.5rem; font-weight: 900;">پروفایل تریدر</h2>
                <p style="color: #94a3b8;">هویت معاملاتی خود را بسازید</p>
            </div>
            <div class="glass-panel" style="padding: 40px; border-radius: 32px; border-top: 4px solid var(--neon-green);">
                <form onsubmit="saveProfile(event)" style="display: flex; flex-direction: column; gap: 24px; text-align: right;">
                    <div>
                        <label style="display: block; font-size: 0.875rem; font-weight: 700; color: #94a3b8; margin-bottom: 8px;">نام نمایشی</label>
                        <input type="text" id="profile-name" value="${currentState.user.name}" style="width: 100%; padding: 12px; background: rgba(0,0,0,0.5); border: 1px solid #334155; border-radius: 12px; color: white;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.875rem; font-weight: 700; color: #94a3b8; margin-bottom: 8px;">بیوگرافی</label>
                        <textarea id="profile-bio" style="width: 100%; padding: 12px; background: rgba(0,0,0,0.5); border: 1px solid #334155; border-radius: 12px; color: white; height: 100px;">${currentState.user.bio}</textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">ذخیره پروفایل</button>
                </form>
            </div>
        </div>
    `,

    agent: () => {
        if (!currentState.agent.isLoggedIn) {
            return `
                <div class="agent-portal" style="display: flex; align-items: center; justify-content: center; min-height: 100vh; background: #050508;">
                    <div class="login-card">
                        <div style="text-align: center; margin-bottom: 48px;">
                            <div style="width: 64px; height: 64px; background: rgba(0, 122, 255, 0.1); border: 1px solid rgba(0, 122, 255, 0.3); border-radius: 20px; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px; color: var(--apple-blue); box-shadow: 0 0 30px rgba(0, 122, 255, 0.2);">
                                <i data-lucide="shield-check" size="32"></i>
                            </div>
                            <h1 style="font-size: 2.5rem; font-weight: 900; letter-spacing: -2px; margin-bottom: 8px;">FOR<span style="color: var(--apple-blue);">FX</span></h1>
                            <p style="color: #64748b; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 3px; font-weight: 800;">Internal Support Portal</p>
                        </div>
                        <form onsubmit="agentLogin(event)" style="display: flex; flex-direction: column; gap: 24px;">
                            <div style="position: relative;">
                                <i data-lucide="mail" size="18" style="position: absolute; right: 16px; top: 18px; color: #475569;"></i>
                                <input type="email" value="agent@forfx.com" readonly style="width: 100%; padding: 18px 48px 18px 16px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; color: white; font-weight: 600;">
                            </div>
                            <div style="position: relative;">
                                <i data-lucide="lock" size="18" style="position: absolute; right: 16px; top: 18px; color: #475569;"></i>
                                <input type="password" value="password" readonly style="width: 100%; padding: 18px 48px 18px 16px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; color: white; font-weight: 600;">
                            </div>
                            <button type="submit" class="btn btn-primary" style="background: var(--apple-blue); box-shadow: 0 15px 35px rgba(0,122,255,0.4); padding: 18px; font-size: 1rem; margin-top: 12px;">Access Dashboard</button>
                        </form>
                        <p style="text-align: center; margin-top: 32px; font-size: 0.75rem; color: #475569;">Authorized Personnel Only. All activities are logged.</p>
                    </div>
                </div>
            `;
        }

        const tabs = [
            { id: 'Overview', icon: 'layout-dashboard' },
            { id: 'My Tickets', icon: 'user-check' },
            { id: 'Open Cases', icon: 'inbox' },
            { id: 'Escalations', icon: 'alert-triangle' },
            { id: 'Client Lookup', icon: 'search' },
            { id: 'Settings', icon: 'settings' }
        ];

        const mockTickets = [
            { id: '#4412', client: 'Ali Rezai', subject: 'Withdrawal Issue', status: 'Open', priority: 'High', time: '2h ago' },
            { id: '#4411', client: 'Sarah J.', subject: 'KYC Verification', status: 'Pending', priority: 'Medium', time: '4h ago' },
            { id: '#4410', client: 'Michael R.', subject: 'MT5 Connection', status: 'Resolved', priority: 'Low', time: '1d ago' },
            { id: '#4409', client: 'David K.', subject: 'Deposit Not Showing', status: 'Open', priority: 'High', time: '5h ago' },
            { id: '#4408', client: 'Elena M.', subject: 'Password Reset', status: 'Resolved', priority: 'Low', time: '2d ago' }
        ];

        return `
            <div class="agent-portal">
                <div class="sidebar-overlay" id="sidebar-overlay" onclick="toggleAgentSidebar()"></div>
                <div class="agent-layout">
                    <aside class="agent-sidebar" id="agent-sidebar">
                        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 48px; padding: 0 8px;">
                            <div style="width: 32px; height: 32px; background: var(--apple-blue); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white;">
                                <i data-lucide="shield" size="18"></i>
                            </div>
                            <h2 style="font-size: 1.5rem; font-weight: 900; letter-spacing: -1px;">FOR<span style="color: var(--apple-blue);">FX</span></h2>
                        </div>
                        
                        <div style="display: flex; flex-direction: column; gap: 4px; flex: 1;">
                            ${tabs.map(tab => `
                                <button onclick="setAgentTab('${tab.id}')" class="agent-nav-btn ${currentState.agent.activeTab === tab.id ? 'active' : ''}">
                                    <i data-lucide="${tab.icon}"></i>
                                    ${tab.id}
                                </button>
                            `).join('')}
                        </div>

                        <div style="margin-top: auto; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.05);">
                            <button onclick="agentLogout()" class="agent-nav-btn" style="color: #ef4444;">
                                <i data-lucide="log-out"></i>
                                Sign Out
                            </button>
                        </div>
                    </aside>

                    <main class="agent-main">
                        <header class="agent-header">
                            <div style="display: flex; align-items: center; gap: 16px;">
                                <button class="btn-secondary lg:hidden" onclick="toggleAgentSidebar()" style="padding: 8px; border-radius: 10px;">
                                    <i data-lucide="menu"></i>
                                </button>
                                <div>
                                    <h1 style="font-size: 1.25rem; font-weight: 800;">${currentState.agent.activeTab}</h1>
                                    <p style="color: #64748b; font-size: 0.75rem;">Support Agent Sarah Jenkins</p>
                                </div>
                            </div>
                            
                            <div style="display: flex; align-items: center; gap: 24px;">
                                <div style="display: flex; gap: 12px;">
                                    <button class="btn-secondary" style="padding: 10px; border-radius: 12px; position: relative;">
                                        <i data-lucide="bell" size="20"></i>
                                        <span style="position: absolute; top: 8px; right: 8px; width: 8px; height: 8px; background: #ef4444; border-radius: 50%; border: 2px solid #0a0a0f;"></span>
                                    </button>
                                    <button class="btn-secondary" style="padding: 10px; border-radius: 12px;">
                                        <i data-lucide="message-square" size="20"></i>
                                    </button>
                                </div>
                                <div style="display: flex; align-items: center; gap: 12px; padding-right: 24px; border-right: 1px solid rgba(255,255,255,0.05);">
                                    <div style="text-align: right;">
                                        <div style="font-weight: 700; font-size: 0.875rem;">Sarah Jenkins</div>
                                        <div style="font-size: 0.625rem; color: var(--apple-blue); text-transform: uppercase; font-weight: 800;">Senior Agent</div>
                                    </div>
                                    <div style="width: 40px; height: 40px; background: linear-gradient(135deg, var(--apple-blue), #60a5fa); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 1.25rem;">S</div>
                                </div>
                            </div>
                        </header>

                        <div class="agent-content">
                            ${currentState.agent.activeTab === 'Overview' ? `
                                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; margin-bottom: 40px;">
                                    <div class="stat-card" style="border-right: 4px solid #ef4444;">
                                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px;">
                                            <div style="width: 40px; height: 40px; background: rgba(239, 68, 68, 0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #ef4444;">
                                                <i data-lucide="inbox"></i>
                                            </div>
                                            <span style="font-size: 0.75rem; color: #ef4444; font-weight: 700;">+2 since last hour</span>
                                        </div>
                                        <div style="color: #64748b; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; margin-bottom: 4px;">Open Tickets</div>
                                        <div style="font-size: 2.5rem; font-weight: 900;">12</div>
                                    </div>
                                    <div class="stat-card" style="border-right: 4px solid #22c55e;">
                                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px;">
                                            <div style="width: 40px; height: 40px; background: rgba(34, 197, 148, 0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #22c55e;">
                                                <i data-lucide="clock"></i>
                                            </div>
                                            <span style="font-size: 0.75rem; color: #22c55e; font-weight: 700;">-1.2m avg</span>
                                        </div>
                                        <div style="color: #64748b; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; margin-bottom: 4px;">Avg Response</div>
                                        <div style="font-size: 2.5rem; font-weight: 900;">4.2m</div>
                                    </div>
                                    <div class="stat-card" style="border-right: 4px solid var(--apple-blue);">
                                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px;">
                                            <div style="width: 40px; height: 40px; background: rgba(0, 122, 255, 0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--apple-blue);">
                                                <i data-lucide="check-circle"></i>
                                            </div>
                                            <span style="font-size: 0.75rem; color: var(--apple-blue); font-weight: 700;">Target: 95%</span>
                                        </div>
                                        <div style="color: #64748b; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; margin-bottom: 4px;">Resolution Rate</div>
                                        <div style="font-size: 2.5rem; font-weight: 900;">94%</div>
                                    </div>
                                </div>

                                <div class="glass-panel" style="border-radius: 28px; overflow: hidden;">
                                    <div style="padding: 24px 32px; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center;">
                                        <h3 style="font-weight: 800; font-size: 1.125rem;">Recent Activity</h3>
                                        <button class="btn-secondary" style="font-size: 0.75rem; padding: 8px 16px;">View All</button>
                                    </div>
                                    <div style="overflow-x: auto;">
                                        <table style="width: 100%; text-align: left; border-collapse: collapse;">
                                            <thead style="background: rgba(255,255,255,0.01); font-size: 0.7rem; color: #475569; text-transform: uppercase; letter-spacing: 1px;">
                                                <tr>
                                                    <th style="padding: 20px 32px;">ID</th>
                                                    <th style="padding: 20px 32px;">Client</th>
                                                    <th style="padding: 20px 32px;">Subject</th>
                                                    <th style="padding: 20px 32px;">Status</th>
                                                    <th style="padding: 20px 32px;">Priority</th>
                                                </tr>
                                            </thead>
                                            <tbody style="font-size: 0.875rem;">
                                                ${mockTickets.slice(0, 4).map(t => `
                                                    <tr style="border-bottom: 1px solid rgba(255,255,255,0.03); transition: background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.01)'" onmouseout="this.style.background='transparent'">
                                                        <td style="padding: 20px 32px; font-family: monospace; color: #64748b;">${t.id}</td>
                                                        <td style="padding: 20px 32px; font-weight: 700;">${t.client}</td>
                                                        <td style="padding: 20px 32px; color: #94a3b8;">${t.subject}</td>
                                                        <td style="padding: 20px 32px;">
                                                            <span class="badge" style="background: ${t.status === 'Open' ? 'rgba(239,68,68,0.1)' : t.status === 'Pending' ? 'rgba(245,158,11,0.1)' : 'rgba(34,197,94,0.1)'}; color: ${t.status === 'Open' ? '#ef4444' : t.status === 'Pending' ? '#f59e0b' : '#22c55e'};">
                                                                ${t.status}
                                                            </span>
                                                        </td>
                                                        <td style="padding: 20px 32px;">
                                                            <span style="color: ${t.priority === 'High' ? '#ef4444' : t.priority === 'Medium' ? '#f59e0b' : '#94a3b8'}; font-weight: 700;">${t.priority}</span>
                                                        </td>
                                                    </tr>
                                                `).join('')}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            ` : currentState.agent.activeTab === 'My Tickets' || currentState.agent.activeTab === 'Open Cases' || currentState.agent.activeTab === 'Escalations' ? `
                                <div style="display: grid; grid-template-columns: 1fr; gap: 16px;">
                                    ${mockTickets.filter(t => {
                                        if (currentState.agent.activeTab === 'Escalations') return t.priority === 'High';
                                        if (currentState.agent.activeTab === 'My Tickets') return t.status !== 'Resolved';
                                        return true;
                                    }).map(t => `
                                        <div class="ticket-card">
                                            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px;">
                                                <div style="display: flex; gap: 16px; align-items: center;">
                                                    <div style="width: 48px; height: 48px; background: rgba(255,255,255,0.05); border-radius: 14px; display: flex; align-items: center; justify-content: center; font-weight: 800; color: #64748b;">
                                                        ${t.client.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <h4 style="font-weight: 800; font-size: 1rem; margin-bottom: 2px;">${t.subject}</h4>
                                                        <p style="font-size: 0.75rem; color: #64748b;">Ticket ${t.id} • Opened by ${t.client}</p>
                                                    </div>
                                                </div>
                                                <div style="text-align: right;">
                                                    <span class="badge" style="background: ${t.priority === 'High' ? 'rgba(239,68,68,0.1)' : 'rgba(255,255,255,0.05)'}; color: ${t.priority === 'High' ? '#ef4444' : '#94a3b8'};">
                                                        ${t.priority} Priority
                                                    </span>
                                                    <p style="font-size: 0.65rem; color: #475569; margin-top: 8px;">Last update: ${t.time}</p>
                                                </div>
                                            </div>
                                            <div style="display: flex; justify-content: flex-end; gap: 12px; border-top: 1px solid rgba(255,255,255,0.03); padding-top: 16px;">
                                                <button class="btn-secondary" style="font-size: 0.75rem; padding: 8px 16px;">View Details</button>
                                                <button class="btn btn-primary" style="background: var(--apple-blue); font-size: 0.75rem; padding: 8px 16px;">Reply</button>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            ` : currentState.agent.activeTab === 'Client Lookup' ? `
                                <div class="glass-panel" style="padding: 40px; border-radius: 32px;">
                                    <div style="max-width: 600px; margin: 0 auto;">
                                        <h3 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 12px; text-align: center;">Find Client Information</h3>
                                        <p style="color: #64748b; text-align: center; margin-bottom: 32px; font-size: 0.875rem;">Search our global database by email, account ID, or phone number.</p>
                                        
                                        <div style="position: relative; margin-bottom: 40px;">
                                            <i data-lucide="search" size="20" style="position: absolute; left: 20px; top: 18px; color: #475569;"></i>
                                            <input type="text" placeholder="Search accounts..." style="width: 100%; padding: 18px 20px 18px 56px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; color: white; font-size: 1rem;">
                                            <button class="btn btn-primary" style="position: absolute; right: 8px; top: 8px; background: var(--apple-blue); padding: 10px 24px; font-size: 0.875rem;">Search</button>
                                        </div>

                                        <div style="border-top: 1px solid rgba(255,255,255,0.05); padding-top: 32px;">
                                            <h4 style="font-size: 0.75rem; font-weight: 800; color: #475569; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px;">Recent Lookups</h4>
                                            <div style="display: grid; gap: 12px;">
                                                ${['ali.rezai@gmail.com', 'sarah.j@outlook.com', 'ACC-99812'].map(item => `
                                                    <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px 20px; background: rgba(255,255,255,0.02); border-radius: 12px; border: 1px solid rgba(255,255,255,0.03);">
                                                        <span style="font-size: 0.875rem; color: #94a3b8;">${item}</span>
                                                        <i data-lucide="chevron-left" size="16" style="color: #475569;"></i>
                                                    </div>
                                                `).join('')}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ` : currentState.agent.activeTab === 'Settings' ? `
                                <div style="max-width: 800px; margin: 0 auto;">
                                    <div class="glass-panel" style="padding: 40px; border-radius: 32px; margin-bottom: 24px;">
                                        <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 24px;">Profile Settings</h3>
                                        <div style="display: grid; gap: 24px;">
                                            <div style="display: flex; align-items: center; gap: 24px;">
                                                <div style="width: 80px; height: 80px; background: linear-gradient(135deg, var(--apple-blue), #60a5fa); border-radius: 24px; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 2rem;">S</div>
                                                <div>
                                                    <button class="btn btn-primary" style="background: var(--apple-blue); font-size: 0.75rem; padding: 8px 16px; margin-bottom: 8px;">Change Avatar</button>
                                                    <p style="font-size: 0.65rem; color: #475569;">JPG, GIF or PNG. Max size of 800K</p>
                                                </div>
                                            </div>
                                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                                                <div>
                                                    <label style="display: block; font-size: 0.75rem; font-weight: 700; color: #64748b; margin-bottom: 8px;">Full Name</label>
                                                    <input type="text" value="Sarah Jenkins" style="width: 100%; padding: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; color: white;">
                                                </div>
                                                <div>
                                                    <label style="display: block; font-size: 0.75rem; font-weight: 700; color: #64748b; margin-bottom: 8px;">Email Address</label>
                                                    <input type="email" value="agent@forfx.com" style="width: 100%; padding: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; color: white;">
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="glass-panel" style="padding: 40px; border-radius: 32px;">
                                        <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 24px; color: #ef4444;">Danger Zone</h3>
                                        <p style="color: #64748b; font-size: 0.875rem; margin-bottom: 24px;">Once you delete your account, there is no going back. Please be certain.</p>
                                        <button class="btn-secondary" style="color: #ef4444; border-color: rgba(239, 68, 68, 0.2);">Deactivate Account</button>
                                    </div>
                                </div>
                            ` : ''}
                        </div>
                    </main>
                </div>
            </div>
        `;
    }

};

// --- Render ---
function render() {
    const app = document.getElementById('app');
    const footer = document.getElementById('main-footer');
    const nav = document.getElementById('main-nav');
    const ticker = document.getElementById('ticker-container');
    
    if (currentState.view === 'agent') {
        footer.style.display = 'none';
        nav.style.display = 'none';
        ticker.style.display = 'none';
        document.body.style.marginTop = '0';
    } else {
        footer.style.display = 'block';
        nav.style.display = 'block';
        ticker.style.display = 'block';
        document.body.style.marginTop = '104px';
    }

    const viewFn = Views[currentState.view] || Views.home;
    app.innerHTML = viewFn();
    
    lucide.createIcons();
}

// --- Event Handlers ---

window.startQuiz = function(e) {
    e.preventDefault();
    const name = document.getElementById('quiz-name').value;
    currentState.user.name = name;
    localStorage.setItem('userProfile', JSON.stringify(currentState.user));
    currentState.quiz.step = 'quiz';
    currentState.quiz.timeLeft = 120;
    startTimer();
    render();
};

function startTimer() {
    if (currentState.quiz.timer) clearInterval(currentState.quiz.timer);
    currentState.quiz.timer = setInterval(() => {
        currentState.quiz.timeLeft--;
        if (currentState.quiz.timeLeft <= 0) {
            finishQuiz();
        } else {
            const timerEl = document.querySelector('[style*="font-family: monospace"]');
            if (timerEl) timerEl.innerText = `${currentState.quiz.timeLeft}s`;
        }
    }, 1000);
}

window.handleQuizAnswer = function(ans) {
    currentState.quiz.answers.push(ans);
    if (currentState.quiz.currentQuestion < QUIZ_QUESTIONS.length - 1) {
        currentState.quiz.currentQuestion++;
        render();
    } else {
        finishQuiz();
    }
};

function finishQuiz() {
    clearInterval(currentState.quiz.timer);
    let correct = 0;
    currentState.quiz.answers.forEach((ans, i) => {
        if (ans === QUIZ_QUESTIONS[i].correctAnswer) correct++;
    });
    currentState.quiz.score = (correct * 100) + (currentState.quiz.timeLeft * 2);
    currentState.quiz.step = 'result';
    render();
}

window.calculateMargin = function() {
    const price = parseFloat(document.getElementById('calc-price').value);
    const leverage = parseFloat(document.getElementById('calc-leverage').value);
    const lot = parseFloat(document.getElementById('calc-lot').value);
    const contract = parseFloat(document.getElementById('calc-contract').value);
    
    const margin = (price * lot * contract) / leverage;
    document.getElementById('margin-value').innerText = `$${margin.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

window.calculateFibo = function() {
    const start = parseFloat(document.getElementById('fibo-start').value);
    const end = parseFloat(document.getElementById('fibo-end').value);
    const diff = start - end;
    const levels = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1];
    const resultsContainer = document.getElementById('fibo-results');
    resultsContainer.innerHTML = levels.map(lvl => {
        const val = start - (diff * lvl);
        return `
            <div style="background: rgba(255,255,255,0.05); padding: 12px; border-radius: 12px; text-align: center; border: 1px solid rgba(255,255,255,0.1);">
                <div style="font-size: 0.625rem; color: #94a3b8; margin-bottom: 4px;">${(lvl * 100).toFixed(1)}%</div>
                <div style="font-size: 0.875rem; font-weight: 700; color: var(--neon-green);">${val.toFixed(5)}</div>
            </div>
        `;
    }).join('');
};

window.calculatePosition = function() {
    const balance = parseFloat(document.getElementById('pos-balance').value);
    const riskPercent = parseFloat(document.getElementById('pos-risk').value);
    const slPips = parseFloat(document.getElementById('pos-sl').value);
    
    const riskAmount = balance * (riskPercent / 100);
    const pipValue = 10; // Standard lot pip value for EURUSD
    const lotSize = riskAmount / (slPips * pipValue);
    
    document.getElementById('pos-value').innerText = lotSize.toFixed(2);
};

window.saveProfile = function(e) {
    e.preventDefault();
    currentState.user.name = document.getElementById('profile-name').value;
    currentState.user.bio = document.getElementById('profile-bio').value;
    localStorage.setItem('userProfile', JSON.stringify(currentState.user));
    alert('پروفایل ذخیره شد!');
    render();
};

window.agentLogin = function(e) {
    e.preventDefault();
    currentState.agent.isLoggedIn = true;
    render();
};

window.agentLogout = function() {
    currentState.agent.isLoggedIn = false;
    render();
};

window.setAgentTab = function(tab) {
    currentState.agent.activeTab = tab;
    render();
};

window.copyToClipboard = function(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('کپی شد!');
    });
};

window.toggleAgentSidebar = function() {
    const sidebar = document.getElementById('agent-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sidebar && overlay) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }
};

// --- Start ---
init();
render();
