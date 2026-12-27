// Усі дані закладу змінюються тут. index.html чіпати не потрібно.
// Персональне демо: index.html?name=Назва&city=Місто&style=pizza
// style: pizza, bistro, coffee, asia, vegan
window.SITE = {
  demo: true,              // false після оплати: прибирає позначку «Демо»
  name: "Клітинка",
  city: "Київ",
  style: "coffee",
  address: "вул. Прикладна, 1",
  phone: "",               // наприклад "+380 00 000 00 00"
  instagram: "",           // нік без @
  telegram: "",            // нік без @; порожньо = заявка лише показується на екрані
  open: 9,
  close: 21,
  lastBookingBefore: 1,    // остання бронь за стільки годин до закриття
  closedDays: [],          // 0 = неділя, 1 = понеділок ... 6 = субота
  maxGuests: 8,
  // col, row: місце на схемі 6 x 4; w: ширина в клітинках
  tables: [
    { n: 1, seats: 2, col: 1, row: 1, w: 1 },
    { n: 2, seats: 2, col: 2, row: 1, w: 1 },
    { n: 3, seats: 4, col: 4, row: 1, w: 1 },
    { n: 4, seats: 4, col: 6, row: 1, w: 1 },
    { n: 5, seats: 8, col: 1, row: 3, w: 2 },
    { n: 6, seats: 4, col: 4, row: 3, w: 1 },
    { n: 7, seats: 2, col: 5, row: 3, w: 1 },
    { n: 8, seats: 2, col: 6, row: 3, w: 1 }
  ]
};

// photo: ідентифікатор фото на images.unsplash.com або повна адреса власного фото
window.STYLES = {
  pizza: {
    kind: "Піцерія", tagline: "Піца з дров’яної печі, паста й десерти. Оберіть страви та столик ще вдома.",
    font: "Rubik:wght@800", family: "Rubik", hero: "1622880833523-7cf1c0bd4296",
    colors: { bg: "#ffffff", tint: "#ffece6", card: "#ffffff", ink: "#2a1411", soft: "#6d504b", line: "#ecd0c8", accent: "#c92a14", on: "#ffffff" },
    menu: [
      { title: "Піца", items: [
        { name: "Маргарита", text: "Томати, моцарела, базилік", weight: "430 г", price: 235, photo: "1574071318508-1cdbab80d002" },
        { name: "Салямі", text: "Гостра салямі, моцарела, томатний соус", weight: "470 г", price: 295, photo: "1788272983172-dab082ca5936" },
        { name: "Томати й базилік", text: "Свіжі томати, моцарела, оливкова олія", weight: "450 г", price: 265, photo: "1598023696416-0193a0bcd302" }
      ]},
      { title: "Паста", items: [
        { name: "Спагеті з томатами", text: "Томатний соус, базилік", weight: "320 г", price: 225, photo: "1516100882582-96c3a05fe590" },
        { name: "Фарфале з песто", text: "Песто, чері, зелень", weight: "310 г", price: 245, photo: "1473093295043-cdd812d0e601" }
      ]},
      { title: "Десерти та напої", items: [
        { name: "Тірамісу", text: "Маскарпоне, еспресо, какао", weight: "150 г", price: 165, photo: "1571877227200-a0d98ea607e9" },
        { name: "Домашній лимонад", text: "Лимон, вода, лід", weight: "400 мл", price: 95, photo: "1623084921164-4a8c5c37a912" },
        { name: "Капучино", text: "Еспресо, молоко", weight: "200 мл", price: 75, photo: "1593443320739-77f74939d0da" }
      ]}
    ]
  },
  bistro: {
    kind: "Бістро", tagline: "Щедрі сніданки, стейки й вечері з друзями. Оберіть страви та столик ще вдома.",
    font: "Oranienbaum", family: "Oranienbaum", hero: "1546964124-0cce460f38ef",
    colors: { bg: "#ffffff", tint: "#f5e8ed", card: "#ffffff", ink: "#2b0d18", soft: "#6b4c57", line: "#e3ccd5", accent: "#7d1636", on: "#ffffff" },
    menu: [
      { title: "Сніданки", items: [
        { name: "Тост з яйцем", text: "Авокадо, яйце, перець чилі", weight: "240 г", price: 195, photo: "1525351484163-7529414344d8" },
        { name: "Яйця пашот", text: "Тости, авокадо, зелень", weight: "280 г", price: 225, photo: "1613769049987-b31b641f25b1" }
      ]},
      { title: "Основні страви", items: [
        { name: "Шніцель із картоплею", text: "Хрустка паніровка, соус", weight: "380 г", price: 295, photo: "1599921841143-819065a55cc6" },
        { name: "Стейк із картоплею фрі", text: "Яловичина, розмарин", weight: "350 г", price: 520, photo: "1600891964092-4316c288032e" },
        { name: "Борщ", text: "Буряк, зелень, хліб", weight: "350 г", price: 175, photo: "1780814303735-686588637714" }
      ]},
      { title: "Десерти та напої", items: [
        { name: "Чизкейк", text: "Вершковий сир, ягоди", weight: "140 г", price: 165, photo: "1524351199678-941a58a3df50" },
        { name: "Домашній лимонад", text: "Лимон, вода, лід", weight: "400 мл", price: 95, photo: "1623084921164-4a8c5c37a912" },
        { name: "Капучино", text: "Еспресо, молоко", weight: "200 мл", price: 75, photo: "1593443320739-77f74939d0da" }
      ]}
    ]
  },
  coffee: {
    kind: "Кав’ярня", tagline: "Кава, свіжа випічка й сніданки. Оберіть улюблене, поки йдете до нас.",
    font: "Montserrat+Alternates:wght@800", family: "Montserrat Alternates", hero: "1507133750040-4a8f57021571",
    colors: { bg: "#ffffff", tint: "#e8edfb", card: "#ffffff", ink: "#111c44", soft: "#4d5880", line: "#ccd5ee", accent: "#2443bd", on: "#ffffff" },
    menu: [
      { title: "Напої", items: [
        { name: "Капучино", text: "Еспресо, молоко", weight: "200 мл", price: 75, photo: "1593443320739-77f74939d0da" },
        { name: "Флет-вайт", text: "Подвійний еспресо, молоко", weight: "180 мл", price: 90, photo: "1760175445000-0e01e193d1cd" },
        { name: "Айс-матча", text: "Матча, молоко, лід", weight: "300 мл", price: 125, photo: "1749280447307-31a68eb38673" }
      ]},
      { title: "Сніданки", items: [
        { name: "Тост з яйцем", text: "Авокадо, яйце, перець чилі", weight: "240 г", price: 195, photo: "1525351484163-7529414344d8" },
        { name: "Тости з авокадо", text: "Авокадо, яйце, в’ялені томати", weight: "230 г", price: 185, photo: "1770306925042-05987831cb6e" }
      ]},
      { title: "Випічка та десерти", items: [
        { name: "Круасан", text: "Листкове тісто на маслі", weight: "80 г", price: 85, photo: "1681218079567-35aef7c8e7e4" },
        { name: "Чизкейк", text: "Вершковий сир, лохина", weight: "140 г", price: 165, photo: "1774988867972-98caecc776d8" },
        { name: "Тірамісу", text: "Маскарпоне, еспресо, какао", weight: "150 г", price: 165, photo: "1766232333746-b0a2697d6d0d" }
      ]}
    ]
  },
  asia: {
    kind: "Азійська кухня", tagline: "Рамен, бао й гьодза. Оберіть страви та столик ще вдома.",
    font: "Unbounded:wght@800", family: "Unbounded", hero: "1779453873118-0321c47aa1fd",
    colors: { bg: "#0d2a2f", tint: "#12363c", card: "#184249", ink: "#f0f8f6", soft: "#b3cccb", line: "#2c5a61", accent: "#ff7a5c", on: "#2a0c04" },
    menu: [
      { title: "Рамен", items: [
        { name: "Рамен зі свининою", text: "Свинина, яйце, зелена цибуля", weight: "520 г", price: 285, photo: "1779453873118-0321c47aa1fd" },
        { name: "Гострий рамен", text: "Яйце, овочі, пряний бульйон", weight: "500 г", price: 275, photo: "1569718212165-3a8278d5f624" },
        { name: "Рамен із норі", text: "Насичений бульйон, норі, зелень", weight: "510 г", price: 295, photo: "1591325418441-ff678baf78ef" }
      ]},
      { title: "Бао та гьодза", items: [
        { name: "Бао зі свининою", text: "Парова булочка, свинина, салат", weight: "160 г", price: 175, photo: "1709203792324-7b3cb7daa458" },
        { name: "Парові булочки", text: "Готуємо на парі", weight: "180 г", price: 155, photo: "1602143249253-9805c88841ac" },
        { name: "Смажені гьодза", text: "Хрустка скоринка, соус", weight: "190 г", price: 195, photo: "1738681336104-608b4e7dc3b0" }
      ]},
      { title: "Напої", items: [
        { name: "Айс-матча", text: "Матча, молоко, лід", weight: "300 мл", price: 125, photo: "1749280447307-31a68eb38673" },
        { name: "Лимонад із лаймом", text: "Лайм, вода, лід", weight: "400 мл", price: 105, photo: "1651993737174-6890c1daef5b" }
      ]}
    ]
  },
  vegan: {
    kind: "Рослинна кухня", tagline: "Боули, хумус і смузі без продуктів тваринного походження.",
    font: "Yeseva+One", family: "Yeseva One", hero: "1512621776951-a57141f2eefd",
    colors: { bg: "#ffffff", tint: "#e5f1e4", card: "#ffffff", ink: "#102c1c", soft: "#466151", line: "#c6dcc7", accent: "#1d6a3c", on: "#ffffff" },
    menu: [
      { title: "Боули та закуски", items: [
        { name: "Овочевий боул", text: "Авокадо, нут, чері, зелень", weight: "350 г", price: 245, photo: "1512621776951-a57141f2eefd" },
        { name: "Зелений салат", text: "Сезонні овочі, горіхи, зелень", weight: "300 г", price: 225, photo: "1547496502-affa22d38842" },
        { name: "Хумус", text: "Нут, тахіні, оливкова олія", weight: "250 г", price: 165, photo: "1697126248475-a537cc5cce28" }
      ]},
      { title: "Солодке та напої", items: [
        { name: "Смузі-боул", text: "Ягоди, банан, гранола", weight: "320 г", price: 215, photo: "1627308594190-a057cd4bfac8" },
        { name: "Айс-матча", text: "Матча, вівсяне молоко, лід", weight: "300 мл", price: 135, photo: "1775846933630-3c1531299e5a" },
        { name: "Домашній лимонад", text: "Лимон, вода, лід", weight: "400 мл", price: 95, photo: "1623084921164-4a8c5c37a912" }
      ]}
    ]
  }
};
