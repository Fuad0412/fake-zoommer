/* ============================================================
   NEXORA — main.js
   Functional JS: i18n (GE/EN/RU/TR), drawer, search, cart,
   category filter, phone compare, auth form validation.
   ============================================================ */
'use strict';

/* ---------- 1. Translation dictionary ---------- */
const I18N = {
  en: {
    "nav.main":"Main","nav.categories":"Categories","nav.promotions":"Promotions","nav.compare":"Compare","nav.login":"Log In",
    "cat.title":"Categories","cat.phones":"Phones","cat.tablets":"Tablets","cat.watches":"Smart Watches",
    "cat.computers":"Computers","cat.tv":"TV & Monitors","cat.audio":"Audio","cat.gaming":"Gaming",
    "cat.accessories":"Accessories","cat.games":"PC Games","cat.all":"All","cat.none":"No products found.",
    "header.search":"Search products…",
    "home.hero1":"Smart tech,","home.hero2":"smarter prices.",
    "home.hero_sub":"The week's most-wanted electronics — handpicked for you.",
    "home.bestsellers":"This week's best sellers","home.viewall":"View all →",
    "card.best":"BEST PRICE","card.monthly":"monthly from","card.add":"Add",
    "promo.title":"Promotions","promo.sub":"Limited-time deals. Save while they last.",
    "compare.title":"Compare phones","compare.sub":"Pick two phones to see them side by side.",
    "compare.first":"First phone","compare.second":"Second phone","compare.choose":"Choose…",
    "cmp.price":"Price","cmp.spec":"Specs","cmp.monthly":"Monthly",
    "cart.title":"Your cart","cart.empty":"Your cart is empty.","cart.total":"Total","cart.checkout":"Checkout",
    "login.tagline":"Technology for a better future","login.login_tab":"Log In","login.register_tab":"Register",
    "login.legend_login":"Account login","login.legend_reg":"Create your account","login.email":"Email",
    "login.password":"Password","login.name":"Full name","login.confirm":"Confirm password",
    "login.submit_login":"Log In","login.submit_register":"Create account",
    "login.email_ph":"you@example.com","login.pass_ph":"••••••••","login.pass_ph2":"At least 6 characters",
    "login.confirm_ph":"Repeat password","login.name_ph":"Your name",
    "err.fill":"Please fill in all fields.","err.email":"Enter a valid email.",
    "err.pass":"Password must be 6+ characters.","err.match":"Passwords do not match.",
    "ok.login":"Logged in successfully!","ok.register":"Account created! Welcome.","toast.added":"Added to cart"
  },
  ge: {
    "nav.main":"მთავარი","nav.categories":"კატეგორიები","nav.promotions":"აქციები","nav.compare":"შედარება","nav.login":"შესვლა",
    "cat.title":"კატეგორიები","cat.phones":"ტელეფონები","cat.tablets":"ტაბლეტები","cat.watches":"სმარტ საათები",
    "cat.computers":"კომპიუტერები","cat.tv":"TV და მონიტორები","cat.audio":"აუდიო","cat.gaming":"გეიმინგი",
    "cat.accessories":"აქსესუარები","cat.games":"კომპიუტერული თამაშები","cat.all":"ყველა","cat.none":"პროდუქტი ვერ მოიძებნა.",
    "header.search":"მოძებნე პროდუქტი…",
    "home.hero1":"ჭკვიანი ტექნიკა,","home.hero2":"ჭკვიანი ფასები.",
    "home.hero_sub":"კვირის ყველაზე მოთხოვნადი ელექტრონიკა — შენთვის შერჩეული.",
    "home.bestsellers":"კვირის ბესტსელერები","home.viewall":"ყველას ნახვა →",
    "card.best":"საუკეთესო ფასი","card.monthly":"თვეში","card.add":"დამატება",
    "promo.title":"აქციები","promo.sub":"შეზღუდული დროით. დაზოგე სანამ გვაქვს.",
    "compare.title":"ტელეფონების შედარება","compare.sub":"აირჩიე ორი ტელეფონი გვერდიგვერდ სანახავად.",
    "compare.first":"პირველი ტელეფონი","compare.second":"მეორე ტელეფონი","compare.choose":"აირჩიე…",
    "cmp.price":"ფასი","cmp.spec":"მახასიათებლები","cmp.monthly":"თვეში",
    "cart.title":"შენი კალათა","cart.empty":"კალათა ცარიელია.","cart.total":"ჯამი","cart.checkout":"შეკვეთის გაფორმება",
    "login.tagline":"ტექნოლოგია უკეთესი მომავლისთვის","login.login_tab":"შესვლა","login.register_tab":"რეგისტრაცია",
    "login.legend_login":"ანგარიშზე შესვლა","login.legend_reg":"შექმენი ანგარიში","login.email":"ელ. ფოსტა",
    "login.password":"პაროლი","login.name":"სრული სახელი","login.confirm":"გაიმეორე პაროლი",
    "login.submit_login":"შესვლა","login.submit_register":"ანგარიშის შექმნა",
    "login.email_ph":"you@example.com","login.pass_ph":"••••••••","login.pass_ph2":"მინიმუმ 6 სიმბოლო",
    "login.confirm_ph":"გაიმეორე პაროლი","login.name_ph":"შენი სახელი",
    "err.fill":"შეავსე ყველა ველი.","err.email":"შეიყვანე სწორი ელ. ფოსტა.",
    "err.pass":"პაროლი უნდა იყოს მინიმუმ 6 სიმბოლო.","err.match":"პაროლები არ ემთხვევა.",
    "ok.login":"წარმატებით შეხვედი!","ok.register":"ანგარიში შეიქმნა! კეთილი იყოს შენი მობრძანება.","toast.added":"დაემატა კალათაში"
  },
  ru: {
    "nav.main":"Главная","nav.categories":"Категории","nav.promotions":"Акции","nav.compare":"Сравнить","nav.login":"Вход",
    "cat.title":"Категории","cat.phones":"Телефоны","cat.tablets":"Планшеты","cat.watches":"Смарт-часы",
    "cat.computers":"Компьютеры","cat.tv":"ТВ и мониторы","cat.audio":"Аудио","cat.gaming":"Гейминг",
    "cat.accessories":"Аксессуары","cat.games":"Игры для ПК","cat.all":"Все","cat.none":"Товары не найдены.",
    "header.search":"Поиск товаров…",
    "home.hero1":"Умная техника,","home.hero2":"умные цены.",
    "home.hero_sub":"Самая популярная электроника недели — выбрано для вас.",
    "home.bestsellers":"Хиты продаж недели","home.viewall":"Смотреть все →",
    "card.best":"ЛУЧШАЯ ЦЕНА","card.monthly":"в месяц от","card.add":"В корзину",
    "promo.title":"Акции","promo.sub":"Ограниченные по времени скидки. Успейте сэкономить.",
    "compare.title":"Сравнение телефонов","compare.sub":"Выберите два телефона для сравнения.",
    "compare.first":"Первый телефон","compare.second":"Второй телефон","compare.choose":"Выберите…",
    "cmp.price":"Цена","cmp.spec":"Характеристики","cmp.monthly":"В месяц",
    "cart.title":"Ваша корзина","cart.empty":"Ваша корзина пуста.","cart.total":"Итого","cart.checkout":"Оформить заказ",
    "login.tagline":"Технологии для лучшего будущего","login.login_tab":"Вход","login.register_tab":"Регистрация",
    "login.legend_login":"Вход в аккаунт","login.legend_reg":"Создайте аккаунт","login.email":"Эл. почта",
    "login.password":"Пароль","login.name":"Полное имя","login.confirm":"Повторите пароль",
    "login.submit_login":"Войти","login.submit_register":"Создать аккаунт",
    "login.email_ph":"you@example.com","login.pass_ph":"••••••••","login.pass_ph2":"Минимум 6 символов",
    "login.confirm_ph":"Повторите пароль","login.name_ph":"Ваше имя",
    "err.fill":"Заполните все поля.","err.email":"Введите корректную почту.",
    "err.pass":"Пароль не менее 6 символов.","err.match":"Пароли не совпадают.",
    "ok.login":"Вы успешно вошли!","ok.register":"Аккаунт создан! Добро пожаловать.","toast.added":"Добавлено в корзину"
  },
  tr: {
    "nav.main":"Ana Sayfa","nav.categories":"Kategoriler","nav.promotions":"Kampanyalar","nav.compare":"Karşılaştır","nav.login":"Giriş",
    "cat.title":"Kategoriler","cat.phones":"Telefonlar","cat.tablets":"Tabletler","cat.watches":"Akıllı Saatler",
    "cat.computers":"Bilgisayarlar","cat.tv":"TV ve Monitörler","cat.audio":"Ses","cat.gaming":"Oyun",
    "cat.accessories":"Aksesuarlar","cat.games":"PC Oyunları","cat.all":"Tümü","cat.none":"Ürün bulunamadı.",
    "header.search":"Ürün ara…",
    "home.hero1":"Akıllı teknoloji,","home.hero2":"akıllı fiyatlar.",
    "home.hero_sub":"Haftanın en çok aranan elektroniği — sizin için seçildi.",
    "home.bestsellers":"Bu haftanın en çok satanları","home.viewall":"Tümünü gör →",
    "card.best":"EN İYİ FİYAT","card.monthly":"aylık","card.add":"Sepete ekle",
    "promo.title":"Kampanyalar","promo.sub":"Sınırlı süreli fırsatlar. Tükenmeden kazanın.",
    "compare.title":"Telefon karşılaştırma","compare.sub":"Yan yana görmek için iki telefon seçin.",
    "compare.first":"Birinci telefon","compare.second":"İkinci telefon","compare.choose":"Seçin…",
    "cmp.price":"Fiyat","cmp.spec":"Özellikler","cmp.monthly":"Aylık",
    "cart.title":"Sepetiniz","cart.empty":"Sepetiniz boş.","cart.total":"Toplam","cart.checkout":"Ödemeye geç",
    "login.tagline":"Daha iyi bir gelecek için teknoloji","login.login_tab":"Giriş","login.register_tab":"Kayıt ol",
    "login.legend_login":"Hesap girişi","login.legend_reg":"Hesabınızı oluşturun","login.email":"E-posta",
    "login.password":"Şifre","login.name":"Ad Soyad","login.confirm":"Şifreyi onayla",
    "login.submit_login":"Giriş yap","login.submit_register":"Hesap oluştur",
    "login.email_ph":"you@example.com","login.pass_ph":"••••••••","login.pass_ph2":"En az 6 karakter",
    "login.confirm_ph":"Şifreyi tekrar girin","login.name_ph":"Adınız",
    "err.fill":"Lütfen tüm alanları doldurun.","err.email":"Geçerli bir e-posta girin.",
    "err.pass":"Şifre en az 6 karakter olmalı.","err.match":"Şifreler eşleşmiyor.",
    "ok.login":"Başarıyla giriş yaptınız!","ok.register":"Hesap oluşturuldu! Hoş geldiniz.","toast.added":"Sepete eklendi"
  }
};
const FLAG = { ge:"ge", en:"en", ru:"ru", tr:"tr" };
const CODE = { ge:"GE", en:"EN", ru:"RU", tr:"TR" };

/* small localStorage helper (degrades gracefully on file://) */
const store = {
  get(k, d){ try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

let LANG = store.get("nx_lang", "en");
function t(key){ return (I18N[LANG] && I18N[LANG][key]) || I18N.en[key] || key; }

/* ---------- 2. Apply language to the page ---------- */
function applyLang(){
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  const flag = document.getElementById("langFlag");
  const code = document.getElementById("langCode");
  if (flag) flag.src = "images/flags/" + FLAG[LANG] + ".svg";
  if (code) code.textContent = CODE[LANG];
}
function setLang(code){ LANG = code; store.set("nx_lang", code); applyLang(); }

/* ---------- 3. Toast ---------- */
function toast(msg){
  let el = document.querySelector(".toast");
  if (!el){
    el = document.createElement("div");
    el.className = "toast";
    el.style.cssText = "position:fixed;left:50%;bottom:88px;transform:translateX(-50%) translateY(20px);"
      + "background:#0a1424;color:#fff;padding:12px 20px;border-radius:12px;font-weight:600;font-size:14px;"
      + "box-shadow:0 10px 30px rgba(10,20,36,.35);z-index:90;opacity:0;transition:opacity .25s,transform .25s;";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  requestAnimationFrame(() => { el.style.opacity = "1"; el.style.transform = "translateX(-50%) translateY(0)"; });
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.style.opacity = "0"; el.style.transform = "translateX(-50%) translateY(20px)"; }, 1600);
}

/* ---------- 4. Header: drawer / search / language ---------- */
function initHeader(){
  const drawer = document.getElementById("drawer");
  const overlay = document.getElementById("drawerOverlay");
  const closeBtn = document.getElementById("drawerClose");
  const openDrawer = () => { drawer.classList.add("is-open"); overlay.classList.add("is-open"); };
  const closeDrawer = () => { drawer.classList.remove("is-open"); overlay.classList.remove("is-open"); };

  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  if (overlay) overlay.addEventListener("click", closeDrawer);

  const searchBtn = document.getElementById("searchBtn");
  const searchBar = document.getElementById("searchBar");
  const siteSearch = document.getElementById("siteSearch");
  if (searchBtn && searchBar){
    searchBtn.addEventListener("click", () => {
      searchBar.classList.toggle("is-open");
      if (searchBar.classList.contains("is-open") && siteSearch) siteSearch.focus();
    });
  }
  if (siteSearch) siteSearch.addEventListener("input", e => filterCards(null, e.target.value.trim().toLowerCase()));

  const langWrap = document.getElementById("langWrap");
  const langBtn = document.getElementById("langBtn");
  if (langBtn && langWrap){
    langBtn.addEventListener("click", e => { e.stopPropagation(); langWrap.classList.toggle("is-open"); });
    document.addEventListener("click", () => langWrap.classList.remove("is-open"));
    langWrap.querySelectorAll(".lang__opt").forEach(opt => {
      opt.addEventListener("click", () => { setLang(opt.dataset.lang); langWrap.classList.remove("is-open"); });
    });
  }
}

/* ---------- 5. Cart (persisted) ---------- */
function getCart(){ return store.get("nx_cart", []); }
function saveCart(c){ store.set("nx_cart", c); updateCount(); }
function updateCount(){
  const n = getCart().reduce((s,i) => s + i.qty, 0);
  const el = document.getElementById("cartCount");
  if (el){ el.textContent = n; el.classList.remove("is-bump"); void el.offsetWidth; el.classList.add("is-bump"); }
}
function addToCart(id, name, price){
  const cart = getCart();
  const found = cart.find(i => i.id === id);
  if (found) found.qty++;
  else cart.push({ id, name, price: Number(price), qty: 1 });
  saveCart(cart);
  toast(t("toast.added"));
}
function initAddButtons(){
  document.querySelectorAll(".card__add").forEach(btn => {
    btn.addEventListener("click", () => addToCart(btn.dataset.id, btn.dataset.name, btn.dataset.price));
  });
}

/* ---------- 6. Cart page render ---------- */
function renderCart(){
  const wrap = document.getElementById("cartItems");
  if (!wrap) return;
  const empty = document.getElementById("cartEmpty");
  const summary = document.getElementById("cartSummary");
  const totalEl = document.getElementById("cartTotal");
  const checkout = document.getElementById("checkoutBtn");
  const cart = getCart();

  wrap.innerHTML = "";
  if (cart.length === 0){
    empty.hidden = false; summary.hidden = true; checkout.hidden = true; return;
  }
  empty.hidden = true; summary.hidden = false; checkout.hidden = false;

  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML =
      '<img class="cart-row__img" src="images/products/'+item.id+'.svg" alt="">'
      + '<div class="cart-row__info"><p class="cart-row__name">'+item.name+'</p>'
      + '<p class="cart-row__price">'+item.price+' ₾</p></div>'
      + '<div class="cart-row__qty"><button data-act="dec">−</button><span>'+item.qty+'</span><button data-act="inc">+</button></div>'
      + '<button class="cart-row__del" aria-label="Remove">×</button>';
    row.querySelector('[data-act="inc"]').addEventListener("click", () => { item.qty++; saveCart(cart); renderCart(); });
    row.querySelector('[data-act="dec"]').addEventListener("click", () => {
      item.qty--; if (item.qty <= 0) cart.splice(cart.indexOf(item), 1); saveCart(cart); renderCart();
    });
    row.querySelector(".cart-row__del").addEventListener("click", () => {
      cart.splice(cart.indexOf(item), 1); saveCart(cart); renderCart();
    });
    wrap.appendChild(row);
  });
  totalEl.textContent = total.toLocaleString() + " ₾";
  if (checkout && !checkout._bound){
    checkout._bound = true;
    checkout.addEventListener("click", () => { saveCart([]); renderCart(); toast("✓"); });
  }
}

/* ---------- 7. Category filter + search ---------- */
let activeFilter = "all";
function filterCards(category, query){
  const grid = document.getElementById("catGrid") || document.getElementById("homeGrid");
  if (!grid) return;
  if (category !== null) activeFilter = category;
  const q = (query !== undefined) ? query
    : (document.getElementById("siteSearch") ? document.getElementById("siteSearch").value.trim().toLowerCase() : "");
  let shown = 0;
  grid.querySelectorAll(".card").forEach(card => {
    const okCat = activeFilter === "all" || card.dataset.category === activeFilter;
    const okQ = !q || card.dataset.name.includes(q);
    const vis = okCat && okQ;
    card.style.display = vis ? "" : "none";
    if (vis) shown++;
  });
  const none = document.getElementById("noResult");
  if (none) none.hidden = shown !== 0;
}
function initFilter(){
  const chips = document.getElementById("filterChips");
  if (!chips) return;
  chips.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      chips.querySelectorAll(".chip").forEach(c => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      filterCards(chip.dataset.filter);
    });
  });
  // honour #hash from drawer links (e.g. categories.html#phones)
  const hash = location.hash.replace("#", "");
  if (hash){
    const chip = chips.querySelector('[data-filter="'+hash+'"]');
    if (chip) chip.click();
  }
}

/* ---------- 8. Compare phones ---------- */
function initCompare(){
  const selA = document.getElementById("selA");
  const selB = document.getElementById("selB");
  if (!selA || !selB || !window.PHONE_DATA) return;
  const data = window.PHONE_DATA;
  function fill(side, slug){
    const d = data[slug];
    const set = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
    set("c"+side+"-name", d ? d.name : "—");
    set("c"+side+"-price", d ? d.price + " ₾" : "—");
    set("c"+side+"-spec", d ? d.spec : "—");
    set("c"+side+"-mon", d ? Math.round(d.price/36) + " ₾" : "—");
  }
  selA.addEventListener("change", () => fill("A", selA.value));
  selB.addEventListener("change", () => fill("B", selB.value));

  // prefill from compare list set via card compare buttons
  const list = store.get("nx_compare", []);
  if (list[0]){ selA.value = list[0]; fill("A", list[0]); }
  if (list[1]){ selB.value = list[1]; fill("B", list[1]); }
}
function initCompareButtons(){
  document.querySelectorAll(".card__cmp").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      if (card.dataset.category !== "phones"){ toast("⇄ phones only"); return; }
      let list = store.get("nx_compare", []);
      const id = card.dataset.id;
      if (list.includes(id)){ list = list.filter(x => x !== id); btn.classList.remove("is-on"); }
      else { list.push(id); if (list.length > 2) list.shift(); btn.classList.add("is-on"); }
      store.set("nx_compare", list);
      if (list.length === 2) location.href = "compare.html";
    });
  });
}

/* ---------- 9. Auth forms ---------- */
function initAuth(){
  const tabs = document.querySelectorAll(".auth__tab");
  const loginForm = document.getElementById("loginForm");
  const regForm = document.getElementById("registerForm");
  if (!tabs.length) return;
  tabs.forEach(tab => tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("is-active"));
    tab.classList.add("is-active");
    const isLogin = tab.dataset.tab === "login";
    loginForm.classList.toggle("is-active", isLogin);
    regForm.classList.toggle("is-active", !isLogin);
  }));

  const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const showMsg = (el, msg, ok) => {
    el.hidden = false; el.textContent = msg;
    el.style.color = ok ? "#7ee0a0" : "#ff9b8a";
  };

  loginForm.addEventListener("submit", e => {
    e.preventDefault();
    const email = loginForm.email.value.trim(), pass = loginForm.password.value;
    const err = document.getElementById("loginError");
    if (!email || !pass) return showMsg(err, t("err.fill"));
    if (!isEmail(email)) return showMsg(err, t("err.email"));
    if (pass.length < 6) return showMsg(err, t("err.pass"));
    showMsg(err, t("ok.login"), true); loginForm.reset();
  });

  regForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = regForm.fullname.value.trim(), email = regForm.email.value.trim();
    const pass = regForm.password.value, conf = regForm.confirm.value;
    const err = document.getElementById("regError");
    if (!name || !email || !pass || !conf) return showMsg(err, t("err.fill"));
    if (!isEmail(email)) return showMsg(err, t("err.email"));
    if (pass.length < 6) return showMsg(err, t("err.pass"));
    if (pass !== conf) return showMsg(err, t("err.match"));
    showMsg(err, t("ok.register"), true); regForm.reset();
  });
}

/* ---------- 10. Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  applyLang();
  initHeader();
  updateCount();
  initAddButtons();
  initCompareButtons();
  renderCart();
  initFilter();
  initCompare();
  initAuth();
});



window.PHONE_DATA = {
  "iphone-17e": {"name": "Apple iPhone 17e e-SIM | 256GB Soft Pink", "price": 1999, "spec": "6.1\" OLED \u00b7 A18 \u00b7 256GB"}, "iphone-16-pro": {"name": "Apple iPhone 16 Pro | 256GB Titanium", "price": 2990, "spec": "6.3\" OLED \u00b7 A18 Pro \u00b7 256GB"}, "iphone-16": {"name": "Apple iPhone 16 | 128GB Ultramarine", "price": 2299, "spec": "6.1\" OLED \u00b7 A18 \u00b7 128GB"}, "galaxy-s25-ultra": {"name": "Samsung Galaxy S25 Ultra | 256GB Titanium", "price": 2899, "spec": "6.9\" AMOLED \u00b7 SD8 Elite \u00b7 256GB"}, "galaxy-s25": {"name": "Samsung Galaxy S25 | 128GB Navy", "price": 1999, "spec": "6.2\" AMOLED \u00b7 SD8 Elite \u00b7 128GB"}, "pixel-9-pro": {"name": "Google Pixel 9 Pro | 256GB Obsidian", "price": 2499, "spec": "6.3\" OLED \u00b7 Tensor G4 \u00b7 256GB"}, "xiaomi-14t-pro": {"name": "Xiaomi 14T Pro | 512GB Black", "price": 1599, "spec": "6.67\" AMOLED \u00b7 D9300+ \u00b7 512GB"}, "galaxy-a56": {"name": "Samsung Galaxy A56 | 256GB Graphite", "price": 1099, "spec": "6.7\" AMOLED \u00b7 Exynos 1580 \u00b7 256GB"}
};


// Drawer submenu toggle (for categories.html and promotions.html)

const menuBtn = document.getElementById("menuBtn");
const tools = document.querySelector(".topbar__tools");

menuBtn.addEventListener("click", () => {
    const isOpen = tools.classList.toggle("active");
    menuBtn.classList.toggle("open", isOpen);
    menuBtn.setAttribute("aria-expanded", isOpen);
});
      window.PHONE_DATA = {"iphone-17e": {"name": "Apple iPhone 17e e-SIM | 256GB Soft Pink", "price": 1999, "spec": "6.1\" OLED \u00b7 A18 \u00b7 256GB"}, "iphone-16-pro": {"name": "Apple iPhone 16 Pro | 256GB Titanium", "price": 2990, "spec": "6.3\" OLED \u00b7 A18 Pro \u00b7 256GB"}, "iphone-16": {"name": "Apple iPhone 16 | 128GB Ultramarine", "price": 2299, "spec": "6.1\" OLED \u00b7 A18 \u00b7 128GB"}, "galaxy-s25-ultra": {"name": "Samsung Galaxy S25 Ultra | 256GB Titanium", "price": 2899, "spec": "6.9\" AMOLED \u00b7 SD8 Elite \u00b7 256GB"}, "galaxy-s25": {"name": "Samsung Galaxy S25 | 128GB Navy", "price": 1999, "spec": "6.2\" AMOLED \u00b7 SD8 Elite \u00b7 128GB"}, "pixel-9-pro": {"name": "Google Pixel 9 Pro | 256GB Obsidian", "price": 2499, "spec": "6.3\" OLED \u00b7 Tensor G4 \u00b7 256GB"}, "xiaomi-14t-pro": {"name": "Xiaomi 14T Pro | 512GB Black", "price": 1599, "spec": "6.67\" AMOLED \u00b7 D9300+ \u00b7 512GB"}, "galaxy-a56": {"name": "Samsung Galaxy A56 | 256GB Graphite", "price": 1099, "spec": "6.7\" AMOLED \u00b7 Exynos 1580 \u00b7 256GB"}};
      