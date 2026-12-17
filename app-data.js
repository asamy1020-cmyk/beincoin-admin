/* Shared demo data for the static GitHub Pages build. Replace these helpers with API calls in production. */
(function () {
  const KEY = 'beincoin-demo-state-v1';
  const today = new Date().toISOString().slice(0, 10);
  const seed = {
    settings: { minWithdrawal: 5, supportEmail: 'hello@beincoin.example', brand: 'beincoin', withdrawalMethods: [
      { id: 'paypal', name: 'PayPal', destinationLabel: 'البريد الإلكتروني', active: true },
      { id: 'gift-card', name: 'بطاقة هدايا', destinationLabel: 'البريد الإلكتروني', active: true },
      { id: 'wallet', name: 'محفظة رقمية', destinationLabel: 'عنوان المحفظة', active: true }
    ] },
    user: { name: 'مستخدم beincoin', email: 'demo@beincoin.example', memberSince: '2026-12-01', country: 'مصر' },
    balance: 28.45,
    pending: 6.25,
    lifetime: 128.75,
    referralEarnings: 16.40,
    streak: 7,
    walls: [
      { id: 'wall-ayet', name: 'Ayet Studios', provider: 'Ayet', icon: '✦', tone: 'lime', active: true, offers: 42, payout: 'حتى $8.50', countries: 'متاح في 90+ دولة', url: '', description: 'استبيانات ومهام سريعة بمكافآت يومية.' },
      { id: 'wall-cpx', name: 'CPX Research', provider: 'CPX', icon: '◎', tone: 'purple', active: true, offers: 28, payout: 'حتى $4.20', countries: 'متاح في 70+ دولة', url: '', description: 'استبيانات رأي من شركاء بحث موثوقين.' },
      { id: 'wall-offer', name: 'OfferToro', provider: 'OfferToro', icon: '◈', tone: 'orange', active: true, offers: 36, payout: 'حتى $12.00', countries: 'متاح في 110+ دولة', url: '', description: 'ألعاب وتطبيقات وعروض تسجيل متنوعة.' },
      { id: 'wall-adgem', name: 'AdGem', provider: 'AdGem', icon: '◆', tone: 'blue', active: false, offers: 19, payout: 'حتى $6.75', countries: 'حسب الدولة', url: '', description: 'حائط احتياطي يمكن تفعيله من الإدارة.' }
    ],
    offers: [
      { id: 'offer-1', title: 'شارك رأيك في استبيان قصير', provider: 'Ayet Studios', type: 'استبيان', reward: 1.25, time: '5 دقائق', active: true, featured: true },
      { id: 'offer-2', title: 'جرّب تطبيقًا جديدًا لمدة يوم', provider: 'OfferToro', type: 'تطبيق', reward: 3.80, time: '10 دقائق', active: true, featured: true },
      { id: 'offer-3', title: 'استبيان تجربة التسوق', provider: 'CPX Research', type: 'استبيان', reward: 0.85, time: '4 دقائق', active: true, featured: false },
      { id: 'offer-4', title: 'افتح المستوى الخامس في اللعبة', provider: 'OfferToro', type: 'لعبة', reward: 6.40, time: '25 دقيقة', active: true, featured: false },
      { id: 'offer-5', title: 'استبيان العادات الرقمية', provider: 'Ayet Studios', type: 'استبيان', reward: 1.90, time: '8 دقائق', active: true, featured: false },
      { id: 'offer-6', title: 'سجّل في نشرة Bein Weekly', provider: 'Ayet Studios', type: 'تسجيل', reward: 0.45, time: 'دقيقتان', active: true, featured: false }
    ],
    activities: [
      { id: 'act-1', title: 'استبيان تجربة التسوق', provider: 'CPX Research', amount: 0.85, date: today, kind: 'earning' },
      { id: 'act-2', title: 'جرّب تطبيقًا جديدًا لمدة يوم', provider: 'OfferToro', amount: 3.80, date: today, kind: 'earning' },
      { id: 'act-3', title: 'مكافأة الإحالة', provider: 'beincoin', amount: 1.50, date: today, kind: 'referral' },
      { id: 'act-4', title: 'شارك رأيك في استبيان قصير', provider: 'Ayet Studios', amount: 1.25, date: '2026-12-16', kind: 'earning' }
    ],
    withdrawals: [
      { id: 'WD-1048', user: 'مستخدم beincoin', method: 'PayPal', destination: 'demo@beincoin.example', amount: 8.50, status: 'processing', date: today },
      { id: 'WD-1047', user: 'سارة م.', method: 'بطاقة هدايا', destination: 'sara@example.com', amount: 10.00, status: 'completed', date: '2026-12-16' },
      { id: 'WD-1046', user: 'عمر ح.', method: 'محفظة رقمية', destination: '0x••••8a21', amount: 5.00, status: 'pending', date: '2026-12-16' },
      { id: 'WD-1045', user: 'مريم ع.', method: 'PayPal', destination: 'mariam@example.com', amount: 12.75, status: 'completed', date: '2026-12-15' }
    ],
    payments: [
      { id: 'PAY-2028', withdrawalId: 'WD-1047', user: 'سارة م.', method: 'بطاقة هدايا', amount: 10, reference: 'GC-84K2M', date: '2026-12-16', status: 'sent' },
      { id: 'PAY-2027', withdrawalId: 'WD-1045', user: 'مريم ع.', method: 'PayPal', amount: 12.75, reference: 'PP-79144', date: '2026-12-15', status: 'sent' }
    ],
    users: [
      { name: 'مستخدم beincoin', email: 'demo@beincoin.example', country: 'مصر', balance: 28.45, status: 'نشط' },
      { name: 'سارة م.', email: 'sara@example.com', country: 'السعودية', balance: 14.20, status: 'نشط' },
      { name: 'عمر ح.', email: 'omar@example.com', country: 'الأردن', balance: 5.00, status: 'مراجعة' },
      { name: 'مريم ع.', email: 'mariam@example.com', country: 'مصر', balance: 21.60, status: 'نشط' }
    ]
  };
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function getState() {
    try { const saved = localStorage.getItem(KEY); return saved ? Object.assign(clone(seed), JSON.parse(saved)) : clone(seed); }
    catch (_) { return clone(seed); }
  }
  function saveState(state) { localStorage.setItem(KEY, JSON.stringify(state)); window.dispatchEvent(new CustomEvent('beincoin:updated')); return state; }
  function money(value) { return '$' + Number(value || 0).toFixed(2); }
  function dateLabel(value) { try { return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(value + 'T12:00:00')); } catch (_) { return value; } }
  function esc(value) { return String(value ?? '').replace(/[&<>'"]/g, function (char) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]; }); }
  function uid(prefix) { return prefix + '-' + Math.random().toString(36).slice(2, 8).toUpperCase(); }
  window.Beincoin = { KEY, seed, clone, getState, saveState, money, dateLabel, esc, uid };
})();
