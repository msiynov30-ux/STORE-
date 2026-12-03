const categories = {
    jackets: {
        label: "Куртки",
        names: ["Куртка-бомбер «Город»", "Лёгкая ветровка", "Куртка «Север»", "Джинсовая куртка", "Куртка-рубашка", "Стёганый бомбер", "Куртка «Минимал»", "Ветровка «Маршрут»", "Куртка оверсайз", "Парка «Движение»"],
        prices: [7990, 6490, 8990, 5990, 5490, 7290, 6790, 4990, 7490, 9990],
        photos: ["photo-1551028719-00167b16eac5", "photo-1591047139829-d91aecb6caea", "photo-1544923246-77307dd654cb"]
    },
    hoodies: {
        label: "Худи",
        names: ["Худи «Свободный день»", "Свитшот базовый", "Худи с мягким начёсом", "Свитшот «Пауза»", "Худи оверсайз", "Свитшот без капюшона", "Худи «Тихий город»", "Толстовка на молнии", "Худи «Своя волна»", "Свитшот хлопковый"],
        prices: [4290, 3490, 4790, 3990, 4590, 3290, 4490, 4990, 4290, 3790],
        photos: ["photo-1556821840-3a63f95609a7", "photo-1578681994506-b8f463449011", "photo-1578768079052-aa76e52ff62e"]
    },
    sneakers: {
        label: "Кроссовки",
        names: ["Кроссовки «Темп»", "Кеды «Первый шаг»", "Кроссовки городские", "Кроссовки «Линия»", "Кеды классические", "Кроссовки на каждый день", "Кроссовки «Ритм»", "Кеды высокие", "Кроссовки лёгкие", "Кроссовки «Маршрут»"],
        prices: [6990, 4990, 7490, 6290, 4590, 5790, 7990, 5490, 6790, 7290],
        photos: ["photo-1542291026-7eec264c27ff", "photo-1549298916-b41d501d3772", "photo-1460353581641-37baddab0fa2"]
    },
    pants: {
        label: "Штаны",
        names: ["Брюки свободного кроя", "Джоггеры «Ритм»", "Брюки прямые", "Карго «Маршрут»", "Спортивные штаны", "Джинсы расслабленные", "Брюки «Каждый день»", "Джоггеры хлопковые", "Карго свободные", "Брюки оверсайз"],
        prices: [4990, 3990, 4590, 5490, 3790, 5990, 4290, 3490, 5290, 4790],
        photos: ["photo-1473966968600-fa801b869a1a", "photo-1624378439575-d8705ad7ae80", "photo-1517438476312-10d79c077509"]
    }
};

const translations = {
    ru: {
        shipping: "Бесплатная доставка от 5 000 сом", newCollection: "Новая коллекция уже здесь",
        catalog: "Каталог", jackets: "Куртки", hoodies: "Худи", sneakers: "Кроссовки", pants: "Штаны", cart: "Корзина",
        heroEyebrow: "Одежда для своего ритма", heroTitleOne: "Твой стиль.", heroTitleTwo: "Твои правила.",
        heroDescription: "Вещи, в которых удобно быть собой. Собрали базу для города, выходных и всего, что между ними.",
        heroButton: "Смотреть коллекцию", heroNote: "Уже выбрали свой стиль <strong>2 400+</strong> человек",
        heroImageAlt: "Модель в стильной городской одежде", collection2026: "Коллекция 2026",
        categoriesAria: "Категории товаров", tileJackets: "01 / ВЕРХНЯЯ ОДЕЖДА", tileHoodies: "02 / НА КАЖДЫЙ ДЕНЬ",
        tileSneakers: "03 / ЛЕГКО НА НОГАХ", tilePants: "04 / СВОБОДА ДВИЖЕНИЯ",
        catalogEyebrow: "ВЫБИРАЙ СВОЁ", catalogTitle: "Каталог<span class=\"heading-period\">.</span>",
        catalogDescription: "Продуманные детали. Комфортная посадка.<br>И никакого лишнего.", filtersAria: "Фильтр по категориям",
        all: "Всё", searchPlaceholder: "Найти вещь...", searchAria: "Поиск товаров", clearSearch: "Очистить поиск",
        sort: "Сортировка:", sortAria: "Сортировка товаров", sortPopular: "Популярное", sortCheaper: "Сначала дешевле",
        sortCostlier: "Сначала дороже", sortName: "По названию", resultsDecoration: "НАЙДИ СВОЮ ФОРМУ&nbsp; — &nbsp;НАЙДИ СВОЮ ФОРМУ",
        emptyTitle: "Ничего не нашли", emptyDescription: "Попробуй изменить запрос или выбрать другую категорию.",
        resetFilters: "Сбросить фильтры", bannerEyebrow: "НЕ СТОЙ НА МЕСТЕ", bannerLineOne: "Комфорт — это",
        bannerLineTwo: "тоже стиль.", bannerButton: "Выбрать свой образ", footerLine: "Хорошие вещи. Твой собственный ритм.",
        drawerEyebrow: "ТВОЙ ВЫБОР", closeCart: "Закрыть корзину", cartEmpty: "Пока здесь пусто",
        cartEmptyDescription: "Самое время найти что-то своё.", continueShopping: "Перейти к покупкам",
        total: "Итого", checkout: "Оформить заказ", deliveryNote: "Доставка рассчитывается при оформлении",
        item: ["товар", "товара", "товаров"], hit: "ХИТ", new: "НОВИНКА",
        addToCart: "В корзину", addAria: "Добавить товар в корзину", removeFavorite: "Убрать из избранного",
        addFavorite: "Добавить в избранное", decrease: "Уменьшить количество", increase: "Увеличить количество",
        removeItem: "Удалить товар", toastAdded: "Добавили в корзину", toastStorage: "Не удалось сохранить корзину в браузере",
        toastCheckout: "Спасибо! Оформление заказа скоро появится", themeDark: "Включить тёмную тему", themeLight: "Включить светлую тему",
        addedCurrency: "сом", language: "Язык", openMenu: "Открыть меню"
    },
    ky: {
        shipping: "5 000 сомдон жогору заказга жеткирүү акысыз", newCollection: "Жаңы коллекция келди",
        catalog: "Каталог", jackets: "Курткалар", hoodies: "Худи", sneakers: "Кроссовкалар", pants: "Шымдар", cart: "Себет",
        heroEyebrow: "Өз ыргагың үчүн кийим", heroTitleOne: "Сенин стилиң.", heroTitleTwo: "Сенин эрежелериң.",
        heroDescription: "Өзүңдөй болууга ыңгайлуу кийимдер. Шаарга, дем алышка жана ар бир күнгө ылайыктуу.",
        heroButton: "Коллекцияны көрүү", heroNote: "Өз стилин тандагандар <strong>2 400+</strong>",
        heroImageAlt: "Шаардык стилдеги кийим кийген модель", collection2026: "2026 коллекциясы",
        categoriesAria: "Товарлардын категориялары", tileJackets: "01 / СЫРТ КИЙИМ", tileHoodies: "02 / КҮНҮМДҮК КИЙИМ",
        tileSneakers: "03 / ЖЕҢИЛ КАДАМ", tilePants: "04 / ЭРКИН КЫЙМЫЛ",
        catalogEyebrow: "ӨЗҮҢӨ ТАНДА", catalogTitle: "Каталог<span class=\"heading-period\">.</span>",
        catalogDescription: "Ойлонулган деталдар. Ыңгайлуу тигиш.<br>Ашыкча эч нерсе жок.", filtersAria: "Категория боюнча тандоо",
        all: "Баары", searchPlaceholder: "Товар издөө...", searchAria: "Товар издөө", clearSearch: "Издөөнү тазалоо",
        sort: "Иреттөө:", sortAria: "Товарларды иреттөө", sortPopular: "Популярдуу", sortCheaper: "Арзандан кымбатка",
        sortCostlier: "Кымбаттан арзанга", sortName: "Аталышы боюнча", resultsDecoration: "ӨЗ СТИЛИҢДИ ТАП&nbsp; — &nbsp;ӨЗ СТИЛИҢДИ ТАП",
        emptyTitle: "Эч нерсе табылган жок", emptyDescription: "Издөөнү өзгөртүп же башка категорияны тандап көр.",
        resetFilters: "Чыпкаларды тазалоо", bannerEyebrow: "АЛГА ЖЫЛА", bannerLineOne: "Ыңгайлуулук — бул",
        bannerLineTwo: "да стиль.", bannerButton: "Өз образыңды танда", footerLine: "Жакшы кийим. Өз ыргагың.",
        drawerEyebrow: "СЕНИН ТАНДООҢ", closeCart: "Себетти жабуу", cartEmpty: "Азырынча бош",
        cartEmptyDescription: "Өзүңө жаккан нерсени танда.", continueShopping: "Сатып алууну улантуу",
        total: "Жалпысы", checkout: "Заказ берүү", deliveryNote: "Жеткирүү баасы заказда эсептелет",
        item: ["товар", "товар", "товар"], hit: "ХИТ", new: "ЖАҢЫ",
        addToCart: "Себетке", addAria: "Товарды себетке кошуу", removeFavorite: "Тандалгандардан алып салуу",
        addFavorite: "Тандалгандарга кошуу", decrease: "Санын азайтуу", increase: "Санын көбөйтүү",
        removeItem: "Товарды өчүрүү", toastAdded: "Себетке кошулду", toastStorage: "Себетти браузерде сактоо мүмкүн болгон жок",
        toastCheckout: "Рахмат! Заказ берүү жакында жеткиликтүү болот", themeDark: "Караңгы теманы күйгүзүү", themeLight: "Жарык теманы күйгүзүү",
        addedCurrency: "сом", language: "Тил", openMenu: "Менюну ачуу"
    },
    en: {
        shipping: "Free delivery on orders over 5,000 som", newCollection: "The new collection is here",
        catalog: "Catalog", jackets: "Jackets", hoodies: "Hoodies", sneakers: "Sneakers", pants: "Pants", cart: "Cart",
        heroEyebrow: "Clothes for your own rhythm", heroTitleOne: "Your style.", heroTitleTwo: "Your rules.",
        heroDescription: "Pieces that feel like you. Everyday essentials for the city, weekends, and everything in between.",
        heroButton: "Explore collection", heroNote: "Already found their style: <strong>2,400+</strong>",
        heroImageAlt: "Model wearing stylish city clothes", collection2026: "2026 Collection",
        categoriesAria: "Product categories", tileJackets: "01 / OUTERWEAR", tileHoodies: "02 / EVERYDAY COMFORT",
        tileSneakers: "03 / LIGHT ON YOUR FEET", tilePants: "04 / MOVE FREELY",
        catalogEyebrow: "FIND YOUR FIT", catalogTitle: "Catalog<span class=\"heading-period\">.</span>",
        catalogDescription: "Thoughtful details. Easy fit.<br>Nothing you don't need.", filtersAria: "Filter by category",
        all: "All", searchPlaceholder: "Find a piece...", searchAria: "Search products", clearSearch: "Clear search",
        sort: "Sort:", sortAria: "Sort products", sortPopular: "Popular", sortCheaper: "Price: low to high",
        sortCostlier: "Price: high to low", sortName: "Name", resultsDecoration: "FIND YOUR FORM&nbsp; — &nbsp;FIND YOUR FORM",
        emptyTitle: "Nothing found", emptyDescription: "Try a different search or choose another category.",
        resetFilters: "Reset filters", bannerEyebrow: "KEEP MOVING", bannerLineOne: "Comfort is",
        bannerLineTwo: "a style too.", bannerButton: "Find your look", footerLine: "Good clothes. Your own rhythm.",
        drawerEyebrow: "YOUR PICKS", closeCart: "Close cart", cartEmpty: "Your cart is empty",
        cartEmptyDescription: "Time to find something you love.", continueShopping: "Continue shopping",
        total: "Total", checkout: "Checkout", deliveryNote: "Delivery is calculated at checkout",
        item: ["item", "items", "items"], hit: "BESTSELLER", new: "NEW",
        addToCart: "Add to cart", addAria: "Add item to cart", removeFavorite: "Remove from favorites",
        addFavorite: "Add to favorites", decrease: "Decrease quantity", increase: "Increase quantity",
        removeItem: "Remove item", toastAdded: "Added to cart", toastStorage: "Could not save your cart in this browser",
        toastCheckout: "Thanks! Checkout is coming soon", themeDark: "Switch to dark theme", themeLight: "Switch to light theme",
        addedCurrency: "som", language: "Language", openMenu: "Open menu"
    }
};

const categoryOrder = ["jackets", "hoodies", "sneakers", "pants"];
const imageUrl = (photo, index) => `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=700&q=80&crop=entropy&sat=-8&ixlib=rb-4.1.0&ixid=${index}`;
const products = categoryOrder.flatMap((category, categoryIndex) =>
    categories[category].names.map((name, index) => ({
        id: `${category}-${index + 1}`,
        category,
        categoryLabel: categories[category].label,
        name,
        price: categories[category].prices[index],
        image: imageUrl(categories[category].photos[index % categories[category].photos.length], `${category}-${index}`),
        rating: (4.7 + ((index + categoryIndex) % 4) * 0.1).toFixed(1),
        badge: index === 0 ? "ХИТ" : index === 1 ? "НОВИНКА" : ""
    }))
);

const productGrid = document.querySelector("#product-grid");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#search-input");
const searchBox = document.querySelector(".search-box");
const sortSelect = document.querySelector("#sort-select");
const cartDrawer = document.querySelector("#cart-drawer");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartFooter = document.querySelector("#cart-footer");
const overlay = document.querySelector("#overlay");
const toast = document.querySelector("#toast");
let language = "ru";
try {
    language = localStorage.getItem("store-language") || "ru";
} catch (error) {
    console.warn("Не удалось загрузить сохранённый язык.", error);
}
if (!translations[language]) language = "ru";
const localizedCategoryNames = {
    ru: { jackets: "Куртка", hoodies: "Худи", sneakers: "Кроссовки", pants: "Штаны" },
    ky: { jackets: "Куртка", hoodies: "Худи", sneakers: "Кроссовка", pants: "Шым" },
    en: { jackets: "Jacket", hoodies: "Hoodie", sneakers: "Sneaker", pants: "Pants" }
};
let activeCategory = "all";
let toastTimer;
let favorites = new Set();
let cart = [];

try {
    const savedCart = JSON.parse(localStorage.getItem("store-cart") || "[]");
    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(item =>
            item && products.some(product => product.id === item.id) &&
            Number.isInteger(item.quantity) && item.quantity > 0
        );
    }
} catch (error) {
    console.warn("Не удалось загрузить сохранённую корзину.", error);
}

function formatPrice(price) {
    const locale = language === "ky" ? "ky-KG" : language === "en" ? "en-US" : "ru-RU";
    return `${new Intl.NumberFormat(locale).format(price)} ${translations[language].addedCurrency}`;
}

function translatePage() {
    const dictionary = translations[language];
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach(element => {
        element.innerHTML = dictionary[element.dataset.i18n];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        element.placeholder = dictionary[element.dataset.i18nPlaceholder];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(element => {
        element.setAttribute("aria-label", dictionary[element.dataset.i18nAria]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(element => {
        element.alt = dictionary[element.dataset.i18nAlt];
    });
    document.querySelector("#language-select").value = language;
    const isDark = document.body.classList.contains("dark-theme");
    const themeLabel = isDark ? dictionary.themeLight : dictionary.themeDark;
    themeToggle.setAttribute("aria-label", themeLabel);
    themeToggle.title = themeLabel;
    document.querySelector(".menu-toggle").setAttribute("aria-label", dictionary.openMenu);
    renderProducts();
    renderCart();
}

function renderProducts() {
    const dictionary = translations[language];
    const query = searchInput.value.trim().toLocaleLowerCase("ru");
    let visibleProducts = products.filter(product => {
        const matchesCategory = activeCategory === "all" || product.category === activeCategory;
        const translatedName = language === "ru" ? product.name : `${localizedCategoryNames[language][product.category]} ${String(Number(product.id.split("-")[1])).padStart(2, "0")}`;
        product.displayName = translatedName;
        product.displayCategory = dictionary[product.category];
        const matchesQuery = `${translatedName} ${product.name} ${product.displayCategory}`.toLocaleLowerCase(language === "en" ? "en" : "ru").includes(query);
        return matchesCategory && matchesQuery;
    });

    if (sortSelect.value === "price-asc") visibleProducts.sort((a, b) => a.price - b.price);
    if (sortSelect.value === "price-desc") visibleProducts.sort((a, b) => b.price - a.price);
    if (sortSelect.value === "name") visibleProducts.sort((a, b) => a.displayName.localeCompare(b.displayName, language));

    productGrid.innerHTML = visibleProducts.map(product => `
        <article class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.displayName}" loading="lazy">
                ${product.badge ? `<span class="product-badge">${product.badge === "ХИТ" ? dictionary.hit : product.badge === "НОВИНКА" ? dictionary.new : product.badge}</span>` : ""}
                <button class="favorite-button${favorites.has(product.id) ? " active" : ""}" type="button" data-favorite="${product.id}" aria-label="${favorites.has(product.id) ? dictionary.removeFavorite : dictionary.addFavorite}" aria-pressed="${favorites.has(product.id)}">♡</button>
            </div>
            <div class="product-info">
                <div class="product-meta"><span class="product-category">${product.displayCategory}</span><span class="product-rating">★ ${product.rating}</span></div>
                <h3 class="product-name">${product.displayName}</h3>
                <div class="product-bottom"><span class="product-price">${formatPrice(product.price)}</span><button class="add-button" type="button" data-add="${product.id}" aria-label="${dictionary.addAria}"><span>+</span><span>${dictionary.addToCart}</span></button></div>
            </div>
        </article>
    `).join("");

    resultsCount.textContent = `${visibleProducts.length} ${getWordForm(visibleProducts.length, dictionary.item)}`;
    emptyState.hidden = visibleProducts.length > 0;
    productGrid.hidden = visibleProducts.length === 0;
}

function getWordForm(number, forms) {
    const remainder100 = number % 100;
    if (remainder100 >= 11 && remainder100 <= 14) return forms[2];
    const remainder10 = number % 10;
    if (remainder10 === 1) return forms[0];
    if (remainder10 >= 2 && remainder10 <= 4) return forms[1];
    return forms[2];
}

function saveCart() {
    try {
        localStorage.setItem("store-cart", JSON.stringify(cart));
    } catch (error) {
        console.warn("Не удалось сохранить корзину.", error);
        showToast(translations[language].toastStorage);
    }
}

function renderCart() {
    const dictionary = translations[language];
    const quantity = cart.reduce((total, item) => total + item.quantity, 0);
    const total = cart.reduce((sum, item) => {
        const product = products.find(entry => entry.id === item.id);
        return sum + (product ? product.price * item.quantity : 0);
    }, 0);

    document.querySelector(".cart-count").textContent = quantity;
    document.querySelector(".drawer-count").textContent = `(${quantity})`;
    document.querySelector("#cart-total").textContent = formatPrice(total);
    cartEmpty.hidden = quantity > 0;
    cartFooter.hidden = quantity === 0;
    cartItems.innerHTML = cart.map(item => {
        const product = products.find(entry => entry.id === item.id);
        if (!product) return "";
        const productName = language === "ru" ? product.name : `${localizedCategoryNames[language][product.category]} ${String(Number(product.id.split("-")[1])).padStart(2, "0")}`;
        return `
            <article class="cart-row">
                <img src="${product.image}" alt="${productName}">
                <div><h3>${productName}</h3><p>${formatPrice(product.price)}</p>
                    <div class="quantity-control">
                        <button type="button" data-quantity="${product.id}" data-change="-1" aria-label="${dictionary.decrease}">−</button>
                        <span>${item.quantity}</span>
                        <button type="button" data-quantity="${product.id}" data-change="1" aria-label="${dictionary.increase}">+</button>
                    </div>
                </div>
                <div class="cart-row-end"><span>${formatPrice(product.price * item.quantity)}</span><button class="remove-item" type="button" data-remove="${product.id}" aria-label="${dictionary.removeItem}">×</button></div>
            </article>
        `;
    }).join("");
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2300);
}

function setCategory(category) {
    activeCategory = category;
    document.querySelectorAll(".filter-chip").forEach(button => {
        button.classList.toggle("active", button.dataset.filter === category);
    });
    renderProducts();
}

function openCart() {
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    overlay.classList.add("open");
    document.body.classList.add("drawer-open");
    document.querySelector(".close-drawer").focus();
}

function closeCart() {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    overlay.classList.remove("open");
    document.body.classList.remove("drawer-open");
}

document.querySelectorAll(".filter-chip").forEach(button => {
    button.addEventListener("click", () => setCategory(button.dataset.filter));
});

document.querySelectorAll(".category-tile, .main-nav [data-nav-category]").forEach(button => {
    button.addEventListener("click", () => {
        const category = button.dataset.category || button.dataset.navCategory;
        setCategory(category);
        document.querySelector(".main-nav").classList.remove("open");
        document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
    });
});

searchInput.addEventListener("input", () => {
    searchBox.classList.toggle("has-value", searchInput.value.length > 0);
    renderProducts();
});
document.querySelector(".clear-search").addEventListener("click", () => {
    searchInput.value = "";
    searchBox.classList.remove("has-value");
    renderProducts();
    searchInput.focus();
});
document.querySelector(".search-toggle").addEventListener("click", () => {
    document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => searchInput.focus(), 350);
});
sortSelect.addEventListener("change", renderProducts);

productGrid.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");
    if (addButton) {
        const item = cart.find(entry => entry.id === addButton.dataset.add);
        if (item) item.quantity += 1;
        else cart.push({ id: addButton.dataset.add, quantity: 1 });
        saveCart();
        renderCart();
        showToast(translations[language].toastAdded);
        return;
    }
    const favoriteButton = event.target.closest("[data-favorite]");
    if (favoriteButton) {
        const id = favoriteButton.dataset.favorite;
        if (favorites.has(id)) favorites.delete(id);
        else favorites.add(id);
        renderProducts();
    }
});

cartItems.addEventListener("click", event => {
    const quantityButton = event.target.closest("[data-quantity]");
    const removeButton = event.target.closest("[data-remove]");
    if (removeButton) {
        cart = cart.filter(item => item.id !== removeButton.dataset.remove);
    } else if (quantityButton) {
        const item = cart.find(entry => entry.id === quantityButton.dataset.quantity);
        if (item) item.quantity += Number(quantityButton.dataset.change);
        cart = cart.filter(entry => entry.quantity > 0);
    } else {
        return;
    }
    saveCart();
    renderCart();
});

document.querySelector(".cart-button").addEventListener("click", openCart);
document.querySelector(".close-drawer").addEventListener("click", closeCart);
document.querySelector(".continue-shopping").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCart();
        document.querySelector(".main-nav").classList.remove("open");
        document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
    }
});

document.querySelector(".menu-toggle").addEventListener("click", event => {
    const menu = document.querySelector(".main-nav");
    const isOpen = menu.classList.toggle("open");
    event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});
document.querySelector(".reset-button").addEventListener("click", () => {
    searchInput.value = "";
    searchBox.classList.remove("has-value");
    sortSelect.value = "popular";
    setCategory("all");
});
document.querySelector(".checkout-button").addEventListener("click", () => {
    showToast(translations[language].toastCheckout);
});

document.querySelector("#language-select").addEventListener("change", event => {
    language = event.currentTarget.value;
    try {
        localStorage.setItem("store-language", language);
    } catch (error) {
        console.warn("Не удалось сохранить выбранный язык.", error);
    }
    translatePage();
});

const themeToggle = document.querySelector(".theme-toggle");
function setTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);
    themeToggle.querySelector("span").textContent = isDark ? "☀" : "☾";
    const label = isDark ? translations[language].themeLight : translations[language].themeDark;
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
    try {
        localStorage.setItem("store-theme", isDark ? "dark" : "light");
    } catch (error) {
        console.warn("Не удалось сохранить тему оформления.", error);
    }
}
themeToggle.addEventListener("click", () => setTheme(!document.body.classList.contains("dark-theme")));
let savedTheme = "light";
try {
    savedTheme = localStorage.getItem("store-theme") || "light";
} catch (error) {
    console.warn("Не удалось загрузить сохранённую тему.", error);
}
setTheme(savedTheme === "dark");

window.addEventListener("scroll", () => {
    document.querySelector(".site-header").classList.toggle("is-scrolled", window.scrollY > 8);
}, { passive: true });

translatePage();