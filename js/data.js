/*
 * Данные сайта «Колбасы Приуралья» (ТОО «Колбасы Приуралья», г. Уральск).
 * Информация синхронизирована с официальным Instagram @kolbasy_priuralya,
 * реестром «Халал Даму» ДУМК (сертификат № 000146) и каталогом продукции DiSAI.
 * Примечание: розничные цены ориентировочные — итоговая сумма уточняется при взвешивании.
 */
window.KP = {
  config: {
    company: 'ТОО «Колбасы Приуралья»',
    bin: '141240016474',
    halalCert: '№ 000146 («Халал Даму» ДУМК, действителен до 22.01.2027)',
    city: 'Уральск',
    address: 'ул. Григория Потанина, 1Н',
    addressFull: 'г. Уральск, ул. Григория Потанина, 1Н',
    phones: [
      { label: '+7 747 711-23-39', href: 'tel:+77477112339' },
      { label: '+7 705 567-06-01', href: 'tel:+77055670601' }
    ],
    // Номер для заказов в WhatsApp (только цифры, с кодом страны)
    whatsapp: '77477112339',
    instagram: 'https://www.instagram.com/kolbasy_priuralya/',
    instagramHandle: '@kolbasy_priuralya',
    gis: 'https://2gis.kz/uralsk/firm/70000001076541529',
    yandex: 'https://yandex.kz/maps/ru/org/kolbasy_priuralya/122272064085/',
    // Часовой пояс Уральска: UTC+5
    utcOffset: 5,
    // Режим работы фирменного магазина: [открытие, закрытие] в часах, null — выходной
    // 0 — воскресенье, 1 — понедельник … 6 — суббота
    hours: {
      0: null,
      1: [8, 17],
      2: [8, 17],
      3: [8, 17],
      4: [8, 17],
      5: [8, 17],
      6: [8, 13]
    }
  },

  categories: [
    { id: 'boiled', name: 'Варёные колбасы', short: 'Варёные', img: 'assets/img/boiled.jpg' },
    { id: 'ham', name: 'Ветчина и рулеты', short: 'Ветчина', img: 'assets/img/ham.jpg' },
    { id: 'franks', name: 'Сосиски и сардельки', short: 'Сосиски', img: 'assets/img/franks.jpg' },
    { id: 'semismoked', name: 'Полукопчёные колбасы', short: 'Полукопчёные', img: 'assets/img/semismoked.jpg' },
    { id: 'smoked', name: 'Сервелаты и салями', short: 'Сервелаты', img: 'assets/img/cervelat.jpg' },
    { id: 'horse', name: 'Из конины', short: 'Конина', img: 'assets/img/kazy.jpg' },
    { id: 'poultry', name: 'Из птицы', short: 'Птица', img: 'assets/img/turkey.jpg' },
    { id: 'deli', name: 'Мясные деликатесы', short: 'Деликатесы', img: 'assets/img/deli.jpg' },
    { id: 'semi', name: 'Полуфабрикаты', short: 'Полуфабрикаты', img: 'assets/img/pelmeni.jpg' },
    { id: 'cheese', name: 'Сыры, чечил и курт', short: 'Сыры и чечил', img: 'assets/img/cheese.jpg' }
  ],

  /*
   * unit: 'кг' — весовой товар (шаг 0,5 кг), 'шт' — штучный/упаковка.
   * tags: 'hit' — хит продаж, 'new' — новинка, 'insta' — в подборке Instagram.
   */
  products: [
    // Варёные колбасы
    { id: 'na-zavtrak', cat: 'boiled', name: 'Колбаса «На завтрак, на обед, на ужин»', meat: 'Телятина, куриное филе', pack: 'Высший сорт · батон ~1 кг', unit: 'кг', price: 3250, img: 'assets/img/boiled.jpg', tags: ['hit', 'insta'],
      desc: 'Фирменная варёная мусульманская колбаса высшего сорта. Сочетает сочную телятину и нежное куриное филе — особый аромат, мягкий вкус и высокий источник белка для всей семьи.' },
    { id: 'doktorskaya', cat: 'boiled', name: 'Колбаса варёная «Докторская» халяль', meat: 'Говядина', pack: 'Батон ~1 кг', unit: 'кг', price: 3150, img: 'assets/img/boiled.jpg', tags: ['insta'],
      desc: 'Непревзойдённая варёная колбаса с нежной однородной текстурой по классической рецептуре стандарта халяль — выбор для сбалансированного питания без компромиссов во вкусе.' },
    { id: 'musulmanskaya', cat: 'boiled', name: 'Колбаса варёная «Мусульманская»', meat: 'Говядина', pack: 'Батон ~1 кг', unit: 'кг', price: 3200, img: 'assets/img/boiled.jpg', tags: ['hit'],
      desc: 'Классическая варёная колбаса из отборной говядины с мягким сливочным вкусом. Выпускается по стандарту «Халал Даму».' },
    { id: 'molochnaya', cat: 'boiled', name: 'Колбаса варёная «Молочная»', meat: 'Говядина, птица', pack: 'Батон ~0,8 кг', unit: 'кг', price: 2950, img: 'assets/img/boiled.jpg', tags: [],
      desc: 'Лёгкая варёная колбаса с добавлением молока — отлично подходит для утренних бутербродов и детского меню.' },
    { id: 'lyubitelskaya', cat: 'boiled', name: 'Колбаса варёная «Любительская»', meat: 'Говядина', pack: 'Батон ~1 кг', unit: 'кг', price: 3350, img: 'assets/img/boiled.jpg', tags: [],
      desc: 'Плотная ароматная варёная колбаса с выраженным мясным вкусом и классическим рисунком на срезе.' },
    { id: 'chaynaya', cat: 'boiled', name: 'Колбаса варёная «Чайная»', meat: 'Говядина, птица', pack: 'Батон ~0,8 кг', unit: 'кг', price: 2850, img: 'assets/img/boiled.jpg', tags: [],
      desc: 'Деликатная варёная колбаса на каждый день с мягким букетом специй.' },

    // Ветчина и рулеты
    { id: 'vetchina-mramornaya', cat: 'ham', name: 'Ветчина «Мраморная»', meat: 'Говядина, птица', pack: 'Батон ~0,8 кг', unit: 'кг', price: 4200, img: 'assets/img/ham.jpg', tags: ['hit', 'insta'],
      desc: 'Фирменная мраморная ветчина с выразительным мясным рисунком на срезе. Сочная, плотная — идеально подходит для праздничной нарезки и бутербродов.' },
    { id: 'vetchina-izmaylovskaya', cat: 'ham', name: 'Ветчина «Измайловская»', meat: 'Говядина', pack: 'Батон ~0,8 кг', unit: 'кг', price: 4100, img: 'assets/img/ham.jpg', tags: [],
      desc: 'Классическая говяжья ветчина с кусочками отборного мяса и мягкими пряностями.' },
    { id: 'vetchina-kurinaya', cat: 'ham', name: 'Ветчина «Куриная»', meat: 'Курица', pack: 'Батон ~0,8 кг', unit: 'кг', price: 3500, img: 'assets/img/ham.jpg', tags: [],
      desc: 'Нежная диетическая ветчина из филе птицы с лёгким ароматом специй.' },
    { id: 'rulet-domashniy', cat: 'ham', name: 'Рулет мясной «Домашний»', meat: 'Говядина, птица', pack: 'Батон ~0,7 кг', unit: 'кг', price: 4300, img: 'assets/img/ham.jpg', tags: ['hit'],
      desc: 'Натуральный мясной рулет по домашнему рецепту — одна из самых любимых позиций покупателей фирменного магазина.' },

    // Сосиски и сардельки
    { id: 'sosiski-kroha', cat: 'franks', name: 'Сосиски детские «Кроха»', meat: 'Говядина, птица', pack: 'Упаковка 400 г', unit: 'шт', price: 1450, img: 'assets/img/franks.jpg', tags: ['hit', 'insta'],
      desc: 'Нежные небольшие сосиски в яркой фирменной детской упаковке — без острых специй, любимый завтрак для детей.' },
    { id: 'sardelki-govyazhi', cat: 'franks', name: 'Сардельки говяжьи', meat: 'Говядина', pack: 'Весовые', unit: 'кг', price: 3450, img: 'assets/img/franks.jpg', tags: ['hit'],
      desc: 'Толстые сочные сардельки из говядины в натуральной оболочке — хит по отзывам покупателей Уральска.' },
    { id: 'sardelki-syr', cat: 'franks', name: 'Сардельки с сыром', meat: 'Говядина, сыр', pack: 'Весовые', unit: 'кг', price: 3650, img: 'assets/img/franks.jpg', tags: ['new'],
      desc: 'Сочные сардельки с нежными кусочками расплавленного сыра — хороши отварными и на сковороде.' },
    { id: 'sosiski-halal', cat: 'franks', name: 'Сосиски «Халал»', meat: 'Говядина', pack: 'Весовые', unit: 'кг', price: 3300, img: 'assets/img/franks.jpg', tags: [],
      desc: 'Сочные говяжьи сосиски по стандарту «Халал Даму». Варить 3–5 минут или обжарить.' },
    { id: 'sosiski-musulmanskie', cat: 'franks', name: 'Сосиски «Мусульманские»', meat: 'Говядина', pack: 'Весовые', unit: 'кг', price: 3250, img: 'assets/img/franks.jpg', tags: [],
      desc: 'Мягкие говяжьи сосиски с деликатным ароматом натуральных специй.' },
    { id: 'sosiski-bavarskie', cat: 'franks', name: 'Сосиски «Баварские»', meat: 'Говядина', pack: 'Весовые', unit: 'кг', price: 3550, img: 'assets/img/franks.jpg', tags: [],
      desc: 'Сосиски с крупным помолом и лёгким дымным ароматом — отлично подходят для гриля.' },
    { id: 'sosiski-gost', cat: 'franks', name: 'Сосиски «ГОСТ»', meat: 'Говядина', pack: 'Весовые', unit: 'кг', price: 3600, img: 'assets/img/franks.jpg', tags: [],
      desc: 'Говяжьи сосиски по ГОСТ-рецептуре: отборное мясо, специи и нежная сочность.' },
    { id: 'sosiski-gannoverskie', cat: 'franks', name: 'Сосиски «Ганноверские»', meat: 'Говядина, птица', pack: 'Весовые', unit: 'кг', price: 3400, img: 'assets/img/franks.jpg', tags: [],
      desc: 'Ароматные подкопчённые сосиски с хрустящей оболочкой.' },

    // Полукопчёные колбасы
    { id: 'bayram', cat: 'semismoked', name: 'Колбаса п/к «Байрам»', meat: 'Говядина', pack: 'Батон ~0,5 кг', unit: 'кг', price: 4450, img: 'assets/img/semismoked.jpg', tags: ['hit'],
      desc: 'Знаменитая полукопчёная колбаса цеха — насыщенный пряный вкус, плотный срез и аромат натурального копчения. Безусловный фаворит покупателей.' },
    { id: 'akzhayik', cat: 'semismoked', name: 'Колбаса п/к «Акжайык»', meat: 'Говядина, конина', pack: 'Батон ~0,5 кг', unit: 'кг', price: 4650, img: 'assets/img/semismoked.jpg', tags: ['new'],
      desc: 'Фирменная уральская полукопчёная колбаса с богатым мясным вкусом и традиционным букетом специй.' },
    { id: 'krakovskaya-lux', cat: 'semismoked', name: 'Колбаса п/к «Краковская» Люкс', meat: 'Говядина', pack: 'Подкова ~0,5 кг', unit: 'кг', price: 4400, img: 'assets/img/semismoked.jpg', tags: ['hit'],
      desc: 'Полукопчёная колбаса с чесноком и свежемолотым чёрным перцем, копчение на натуральной щепе.' },
    { id: 'tulpar', cat: 'semismoked', name: 'Колбаса п/к «Тулпар»', meat: 'Говядина, конина', pack: 'Батон ~0,5 кг', unit: 'кг', price: 4700, img: 'assets/img/semismoked.jpg', tags: [],
      desc: 'Плотная полукопчёная колбаса с добавлением конины — насыщенный вкус для сытного стола.' },
    { id: 'musulmanskaya-osobaya', cat: 'semismoked', name: 'Колбаса п/к «Мусульманская особая»', meat: 'Говядина', pack: 'Батон ~0,5 кг', unit: 'кг', price: 4300, img: 'assets/img/semismoked.jpg', tags: [],
      desc: 'Отборная полукопчёная говяжья колбаса с мягким ароматом дымка и пряностей.' },
    { id: 'tatarskaya', cat: 'semismoked', name: 'Колбаса п/к «Татарская»', meat: 'Говядина', pack: 'Батон ~0,5 кг', unit: 'кг', price: 4200, img: 'assets/img/semismoked.jpg', tags: [],
      desc: 'Классическая полукопчёная колбаса с плотной структурой и умеренной пикантностью.' },
    { id: 'kazakhskaya', cat: 'semismoked', name: 'Колбаса п/к «Казахская»', meat: 'Говядина, конина', pack: 'Подкова ~0,5 кг', unit: 'кг', price: 4600, img: 'assets/img/semismoked.jpg', tags: [],
      desc: 'Полукопчёная колбаса с кониной и восточными пряностями.' },
    { id: 'okhotnichi', cat: 'semismoked', name: 'Колбаски «Охотничьи»', meat: 'Говядина', pack: 'Весовые', unit: 'кг', price: 4500, img: 'assets/img/semismoked.jpg', tags: [],
      desc: 'Тонкие ароматные копчёные колбаски — удобная закуска в дорогу, на пикник и к столу.' },

    // Сервелаты и салями
    { id: 'servelat-finskiy', cat: 'smoked', name: 'Сервелат «Финский»', meat: 'Говядина', pack: 'Батон ~0,45 кг', unit: 'кг', price: 5400, img: 'assets/img/cervelat.jpg', tags: ['hit'],
      desc: 'Ароматный сервелат с мелким рисунком на срезе и благородным вкусом копчения. Для праздничной нарезки и бутербродов.' },
    { id: 'servelat-kievskiy', cat: 'smoked', name: 'Сервелат «Киевский»', meat: 'Говядина', pack: 'Батон ~0,45 кг', unit: 'кг', price: 5300, img: 'assets/img/cervelat.jpg', tags: [],
      desc: 'Плотный варёно-копчёный сервелат с гармоничным вкусом специй.' },
    { id: 'servelat-halal', cat: 'smoked', name: 'Сервелат «Халяль»', meat: 'Говядина', pack: 'Батон ~0,4 кг', unit: 'кг', price: 5600, img: 'assets/img/cervelat.jpg', tags: [],
      desc: 'Классический сервелат высшего качества, произведённый по стандарту халяль.' },
    { id: 'salyami-korolevskaya', cat: 'smoked', name: 'Салями «Королевская»', meat: 'Говядина', pack: 'Батон ~0,4 кг', unit: 'кг', price: 5900, img: 'assets/img/cervelat.jpg', tags: [],
      desc: 'Плотная пикантная салями с насыщенным букетом специй и выраженным ароматом копчения.' },
    { id: 'moskovskaya', cat: 'smoked', name: 'Колбаса «Московская»', meat: 'Говядина', pack: 'Батон ~0,4 кг', unit: 'кг', price: 5750, img: 'assets/img/cervelat.jpg', tags: [],
      desc: 'Классическая варёно-копчёная говяжья колбаса по традиционной рецептуре.' },

    // Из конины
    { id: 'kazy', cat: 'horse', name: 'Казы традиционное', meat: 'Конина', pack: 'Весовой', unit: 'кг', price: 9800, img: 'assets/img/kazy.jpg', tags: ['hit'],
      desc: 'Традиционный казахский деликатес из отборной конины с прослойкой жира. Для дастархана и праздничного стола.' },
    { id: 'servelat-konskiy', cat: 'horse', name: 'Сервелат конский', meat: 'Конина', pack: 'Батон ~0,45 кг', unit: 'кг', price: 6900, img: 'assets/img/kazy.jpg', tags: ['new'],
      desc: 'Деликатесный сервелат из конины с глубоким насыщенным вкусом и плотным срезом.' },
    { id: 'konskaya-pk', cat: 'horse', name: 'Колбаса конская полукопчёная', meat: 'Конина, говядина', pack: 'Батон ~0,5 кг', unit: 'кг', price: 6200, img: 'assets/img/kazy.jpg', tags: [],
      desc: 'Полукопчёная колбаса с кониной и натуральными специями.' },
    { id: 'sudzhuk', cat: 'horse', name: 'Суджук', meat: 'Конина, говядина', pack: 'Весовой', unit: 'кг', price: 8900, img: 'assets/img/kazy.jpg', tags: [],
      desc: 'Традиционная плотная колбаса со специями и насыщенным вкусом для тонкой нарезки.' },

    // Из птицы
    { id: 'indeyka-syr', cat: 'poultry', name: '«Индейка с сыром» пикантная', meat: 'Индейка, сыр', pack: 'В сетке · ~0,7 кг', unit: 'кг', price: 4350, img: 'assets/img/turkey.jpg', tags: ['hit', 'insta'],
      desc: 'Нежный пикантный рулет из филе индейки в формовочной сетке с крупными кусочками сливочного сыра. Один из самых узнаваемых продуктов @kolbasy_priuralya.' },
    { id: 'rulet-firmenniy', cat: 'poultry', name: 'Рулет из мяса птицы «Фирменный»', meat: 'Курица', pack: 'Батон ~0,6 кг', unit: 'кг', price: 3650, img: 'assets/img/turkey.jpg', tags: [],
      desc: 'Сочный рулет из отборного мяса птицы — для лёгких бутербродов и салатов.' },
    { id: 'okorochka', cat: 'poultry', name: 'Окорочка копчёные', meat: 'Курица', pack: 'Весовые', unit: 'кг', price: 2950, img: 'assets/img/smoked-chicken.jpg', tags: [],
      desc: 'Варёно-копчёные куриные окорочка с аппетитной золотистой корочкой. Готовы к употреблению.' },
    { id: 'grudka-k-pivu', cat: 'poultry', name: 'Грудка куриная копчёная', meat: 'Куриное филе', pack: 'Вакуумная упаковка', unit: 'кг', price: 4200, img: 'assets/img/smoked-chicken.jpg', tags: [],
      desc: 'Нежное копчёное куриное филе с лёгким ароматом дыма — удобно для салатов и закусок.' },

    // Мясные деликатесы
    { id: 'buzhenina', cat: 'deli', name: 'Буженина говяжья', meat: 'Говядина', pack: 'Весовая · вакуум', unit: 'кг', price: 7400, img: 'assets/img/deli.jpg', tags: ['hit'],
      desc: 'Запечённая говядина цельным куском со специями — украшение праздничной нарезки.' },
    { id: 'myasnoy-oreh', cat: 'deli', name: 'Мясной орех деликатесный', meat: 'Говядина', pack: 'Весовой · вакуум', unit: 'кг', price: 7200, img: 'assets/img/deli.jpg', tags: [],
      desc: 'Цельномышечный говяжий деликатес с нежной текстурой и тонким ароматом копчения.' },
    { id: 'kurdyuk', cat: 'deli', name: 'Курдюк копчёный', meat: 'Баранина', pack: 'Весовой · вакуум', unit: 'кг', price: 5200, img: 'assets/img/kurdyuk.jpg', tags: [],
      desc: 'Копчёный бараний курдюк с ароматом натурального дыма. Подают тонкой нарезкой.' },

    // Полуфабрикаты
    { id: 'pelmeni-uralskie', cat: 'semi', name: 'Пельмени «Уральские»', meat: 'Говядина', pack: 'Упаковка 1 кг', unit: 'шт', price: 3100, img: 'assets/img/pelmeni.jpg', tags: ['hit'],
      desc: 'Фирменные пельмени из тонкого теста с сочной говяжьей начинкой. Замороженные.' },
    { id: 'pelmeni-govyazhi', cat: 'semi', name: 'Пельмени «Говяжьи»', meat: 'Говядина', pack: 'Упаковка 1 кг', unit: 'шт', price: 3000, img: 'assets/img/pelmeni.jpg', tags: [],
      desc: 'Классические домашние пельмени с говядиной и луком. Также есть фасовка 460 г.' },
    { id: 'manty-bayram', cat: 'semi', name: 'Манты «Байрам»', meat: 'Говядина, баранина', pack: 'Упаковка 1 кг', unit: 'шт', price: 3350, img: 'assets/img/pelmeni.jpg', tags: [],
      desc: 'Крупные сочные манты с рубленым мясом и луком. Готовятся на пару 40 минут.' },
    { id: 'manty-uralskie', cat: 'semi', name: 'Манты «Уральские»', meat: 'Говядина', pack: 'Упаковка 1 кг', unit: 'шт', price: 3200, img: 'assets/img/pelmeni.jpg', tags: [],
      desc: 'Сытные манты из тонкого теста с говяжьим фаршем и специями.' },
    { id: 'vareniki-tvorog', cat: 'semi', name: 'Вареники «Творожные»', meat: 'Творог', pack: 'Упаковка 1 кг', unit: 'шт', price: 2400, img: 'assets/img/pelmeni.jpg', tags: [],
      desc: 'Нежные домашние вареники с творогом — быстрый и сытный завтрак.' },
    { id: 'vareniki-kartofel', cat: 'semi', name: 'Вареники «Картофельные»', meat: 'Картофель, лук', pack: 'Упаковка 1 кг', unit: 'шт', price: 1950, img: 'assets/img/pelmeni.jpg', tags: [],
      desc: 'Классические вареники с картофельным пюре и обжаренным луком.' },

    // Сыры, чечил и курт
    { id: 'syr-uralskiy', cat: 'cheese', name: 'Сыр колбасный копчёный «Уральский нежный»', meat: 'Молочный продукт', pack: 'Батон 500 г', unit: 'шт', price: 1550, img: 'assets/img/cheese.jpg', tags: ['new'],
      desc: 'Мягкий плавленый колбасный сыр с золотистой корочкой натурального копчения и сливочным вкусом.' },
    { id: 'chechil-kosichka', cat: 'cheese', name: 'Чечил копчёный «Косичка»', meat: 'Сыр', pack: 'Вакуум 100 г', unit: 'шт', price: 650, img: 'assets/img/cheese.jpg', tags: [],
      desc: 'Традиционный волокнистый копчёный сыр-косичка с умеренной солёностью.' },
    { id: 'kurt-klassicheskiy', cat: 'cheese', name: 'Курт классический', meat: 'Молочный продукт', pack: 'Вакуум 200 г', unit: 'шт', price: 850, img: 'assets/img/cheese.jpg', tags: [],
      desc: 'Традиционный казахский курт в удобной вакуумной упаковке.' }
  ]
};
