// Страва тижня, галерея, добавки, алергени та англійський переклад.
// Фото: ідентифікатор images.unsplash.com або повна адреса власного фото.
Object.assign(STYLES.pizza, { mode: "table",
  feature: { title: "Піца тижня", dish: "Томати й базилік", text: "Стиглі томати, багато моцарели й свіжий базилік одразу після печі." },
  gallery: ["1776763255189-3c8237aec808", "1621494548002-bfc916172ead", "1786209677036-1580ca1b280d"] });
Object.assign(STYLES.bistro, { mode: "table",
  feature: { title: "Страва тижня", dish: "Стейк із картоплею фрі", text: "Соковита яловичина з розмарином і гора золотистої картоплі." },
  gallery: ["1667388969250-1c7220bf3f37", "1572715376701-98568319fd0b", "1786209677036-1580ca1b280d"] });
Object.assign(STYLES.coffee, { mode: "pickup", cup: ["Капучино", "Флет-вайт", "Айс-матча"],
  feature: { title: "Сніданок тижня", dish: "Тости з авокадо", text: "Два тости з авокадо та яйцем. Найкраще смакують із капучино." },
  gallery: ["1770739538932-433941c1267e", "1609050471053-8636409f9f5b", "1514066558159-fc8c737ef259"] });
Object.assign(STYLES.asia, { mode: "table",
  feature: { title: "Рамен тижня", dish: "Гострий рамен", text: "Пряний бульйон, яйце та свіжі овочі. Зігріває з першої ложки." },
  gallery: ["1783447036642-90a65ff85a0f", "1592837613828-4b65deb44f15", "1661505300192-f2eef03a3876"] });
Object.assign(STYLES.vegan, { mode: "table",
  feature: { title: "Боул тижня", dish: "Овочевий боул", text: "Авокадо, нут і сезонні овочі. Ситно й повністю рослинно." },
  gallery: ["1551632436-cbf8dd35adfa", "1551218808-94e220e084d2", "1613274554329-70f997f5789f"] });

window.OPTIONS = {
  milk: [{ name: "Звичайне молоко", add: 0 }, { name: "Вівсяне молоко", add: 20 }, { name: "Кокосове молоко", add: 25 }],
  crust: [{ name: "Класичний бортик", add: 0 }, { name: "Сирний бортик", add: 60 }]
};
window.DISH_INFO = {
  "Маргарита": { has: "глютен, молоко", options: "crust" }, "Салямі": { has: "глютен, молоко", options: "crust" },
  "Томати й базилік": { has: "глютен, молоко", options: "crust" }, "Спагеті з томатами": { has: "глютен" },
  "Фарфале з песто": { has: "глютен, молоко, горіхи" }, "Тірамісу": { has: "глютен, молоко, яйця" },
  "Капучино": { has: "молоко", options: "milk" }, "Флет-вайт": { has: "молоко", options: "milk" },
  "Тост з яйцем": { has: "глютен, яйця" }, "Яйця пашот": { has: "глютен, яйця" }, "Тости з авокадо": { has: "глютен, яйця" },
  "Шніцель із картоплею": { has: "глютен, яйця" }, "Борщ": { has: "глютен" }, "Чизкейк": { has: "глютен, молоко, яйця" },
  "Круасан": { has: "глютен, молоко, яйця" }, "Рамен зі свининою": { has: "глютен, яйця, соя" },
  "Гострий рамен": { has: "глютен, яйця, соя" }, "Рамен із норі": { has: "глютен, яйця, соя" },
  "Бао зі свининою": { has: "глютен, соя" }, "Парові булочки": { has: "глютен" }, "Смажені гьодза": { has: "глютен, соя" },
  "Зелений салат": { has: "горіхи" }, "Хумус": { has: "кунжут" }, "Смузі-боул": { has: "горіхи" }
};

window.EN = {
  "пн-пт": "Mon-Fri", "сб-нд": "Sat-Sun",
  "Проведіть по каві: її можна помішати": "Swipe across the coffee to stir it",
  "Піцерія": "Pizzeria", "Бістро": "Bistro", "Кав’ярня": "Coffee shop", "Азійська кухня": "Asian kitchen", "Рослинна кухня": "Plant-based kitchen",
  "Піца з дров’яної печі, паста й десерти. Оберіть страви та столик ще вдома.": "Wood-fired pizza, pasta and desserts. Pick your dishes and table before you leave home.",
  "Щедрі сніданки, стейки й вечері з друзями. Оберіть страви та столик ще вдома.": "Generous breakfasts, steaks and dinners with friends. Pick your dishes and table before you leave home.",
  "Кава, свіжа випічка й сніданки. Оберіть улюблене, поки йдете до нас.": "Coffee, fresh pastries and breakfast. Choose your favourite on the way here.",
  "Рамен, бао й гьодза. Оберіть страви та столик ще вдома.": "Ramen, bao and gyoza. Pick your dishes and table before you leave home.",
  "Боули, хумус і смузі без продуктів тваринного походження.": "Bowls, hummus and smoothies, all free from animal products.",
  "Піца": "Pizza", "Паста": "Pasta", "Десерти та напої": "Desserts and drinks", "Сніданки": "Breakfast", "Основні страви": "Mains", "Напої": "Drinks",
  "Випічка та десерти": "Pastries and desserts", "Рамен": "Ramen", "Бао та гьодза": "Bao and gyoza", "Боули та закуски": "Bowls and starters", "Солодке та напої": "Sweets and drinks",
  "Маргарита": "Margherita", "Томати, моцарела, базилік": "Tomato, mozzarella, basil", "Салямі": "Salami", "Гостра салямі, моцарела, томатний соус": "Spicy salami, mozzarella, tomato sauce",
  "Томати й базилік": "Tomato and basil", "Свіжі томати, моцарела, оливкова олія": "Fresh tomatoes, mozzarella, olive oil", "Спагеті з томатами": "Spaghetti with tomatoes", "Томатний соус, базилік": "Tomato sauce, basil",
  "Фарфале з песто": "Farfalle with pesto", "Песто, чері, зелень": "Pesto, cherry tomatoes, greens", "Тірамісу": "Tiramisu", "Маскарпоне, еспресо, какао": "Mascarpone, espresso, cocoa",
  "Домашній лимонад": "Homemade lemonade", "Лимон, вода, лід": "Lemon, water, ice", "Капучино": "Cappuccino", "Еспресо, молоко": "Espresso, milk",
  "Тост з яйцем": "Egg toast", "Авокадо, яйце, перець чилі": "Avocado, egg, chilli", "Яйця пашот": "Poached eggs", "Тости, авокадо, зелень": "Toast, avocado, greens",
  "Шніцель із картоплею": "Schnitzel with potatoes", "Хрустка паніровка, соус": "Crispy breading, sauce", "Стейк із картоплею фрі": "Steak and fries", "Яловичина, розмарин": "Beef, rosemary",
  "Борщ": "Borscht", "Буряк, зелень, хліб": "Beetroot, herbs, bread", "Чизкейк": "Cheesecake", "Вершковий сир, ягоди": "Cream cheese, berries", "Вершковий сир, лохина": "Cream cheese, blueberry",
  "Флет-вайт": "Flat white", "Подвійний еспресо, молоко": "Double espresso, milk", "Айс-матча": "Iced matcha", "Матча, молоко, лід": "Matcha, milk, ice", "Матча, вівсяне молоко, лід": "Matcha, oat milk, ice",
  "Тости з авокадо": "Avocado toast", "Авокадо, яйце, в’ялені томати": "Avocado, egg, sun-dried tomatoes", "Круасан": "Croissant", "Листкове тісто на маслі": "All-butter puff pastry",
  "Рамен зі свининою": "Pork ramen", "Свинина, яйце, зелена цибуля": "Pork, egg, spring onion", "Гострий рамен": "Spicy ramen", "Яйце, овочі, пряний бульйон": "Egg, vegetables, spicy broth",
  "Рамен із норі": "Ramen with nori", "Насичений бульйон, норі, зелень": "Rich broth, nori, greens", "Бао зі свининою": "Pork bao", "Парова булочка, свинина, салат": "Steamed bun, pork, lettuce",
  "Парові булочки": "Steamed buns", "Готуємо на парі": "Steamed to order", "Смажені гьодза": "Pan-fried gyoza", "Хрустка скоринка, соус": "Crispy base, sauce", "Лимонад із лаймом": "Lime lemonade", "Лайм, вода, лід": "Lime, water, ice",
  "Овочевий боул": "Veggie bowl", "Авокадо, нут, чері, зелень": "Avocado, chickpeas, cherry tomatoes, greens", "Зелений салат": "Green salad", "Сезонні овочі, горіхи, зелень": "Seasonal vegetables, nuts, greens",
  "Хумус": "Hummus", "Нут, тахіні, оливкова олія": "Chickpeas, tahini, olive oil", "Смузі-боул": "Smoothie bowl", "Ягоди, банан, гранола": "Berries, banana, granola",
  "Піца тижня": "Pizza of the week", "Страва тижня": "Dish of the week", "Сніданок тижня": "Breakfast of the week", "Рамен тижня": "Ramen of the week", "Боул тижня": "Bowl of the week",
  "Стиглі томати, багато моцарели й свіжий базилік одразу після печі.": "Ripe tomatoes, plenty of mozzarella and fresh basil straight out of the oven.",
  "Соковита яловичина з розмарином і гора золотистої картоплі.": "Juicy beef with rosemary and a pile of golden fries.",
  "Два тости з авокадо та яйцем. Найкраще смакують із капучино.": "Two slices of toast with avocado and egg. Best with a cappuccino.",
  "Пряний бульйон, яйце та свіжі овочі. Зігріває з першої ложки.": "Spicy broth, egg and fresh vegetables. Warms you from the first spoonful.",
  "Авокадо, нут і сезонні овочі. Ситно й повністю рослинно.": "Avocado, chickpeas and seasonal vegetables. Filling and fully plant-based.",
  "Звичайне молоко": "Regular milk", "Вівсяне молоко": "Oat milk", "Кокосове молоко": "Coconut milk", "Класичний бортик": "Classic crust", "Сирний бортик": "Cheese crust",
  "глютен": "gluten", "молоко": "milk", "яйця": "eggs", "горіхи": "nuts", "соя": "soy", "кунжут": "sesame",
  "Київ": "Kyiv", "грн": "UAH", "г": "g", "мл": "ml", "на": "for",
  "Забронювати столик": "Book a table", "Замовити з собою": "Order takeaway", "Меню": "Menu", "Замовлення": "Order",
  "Зараз відчинено до": "Open now until", "Зараз зачинено. Відчиняємо о": "Closed now. We open at",
  "Додати": "Add", "Прибрати": "Remove", "Додати за": "Add for", "Містить:": "Contains:", "Оберіть варіант": "Choose an option", "Закрити": "Close",
  "Атмосфера": "Atmosphere", "Столик у залі": "Table", "З собою": "Takeaway", "Кількість гостей": "Guests", "День": "Day", "Час": "Time", "Столик": "Table", "Вікна": "Windows", "Вхід": "Entrance",
  "Ваше ім’я": "Your name", "Телефон": "Phone", "Надіслати заявку": "Send request", "Моє замовлення": "My order", "Разом": "Total", "Оформити": "Continue",
  "Покажіть цей екран офіціанту або оформіть заявку.": "Show this screen to your waiter or send a request.", "Додамо до заявки страви на": "Dishes included in your request:",
  "Оберіть страви в меню, щоб замовити з собою.": "Choose dishes from the menu to order takeaway.",
  "Оберіть час": "Choose a time", "Оберіть столик на схемі": "Choose a table on the plan", "Вкажіть ім’я": "Enter your name", "Перевірте номер телефону, наприклад 067 123 45 67": "Check the phone number, for example 067 123 45 67", "Спочатку додайте страви з меню": "Add dishes from the menu first",
  "Залишився один крок: надішліть повідомлення в Telegram": "One step left: send the message in Telegram", "Якщо Telegram не відкрився, скопіюйте текст вище. Ми підтвердимо заявку у відповідь.": "If Telegram did not open, copy the text above. We will confirm your request in reply.",
  "Таке повідомлення отримає адміністратор у Telegram": "The manager will receive this message in Telegram", "Це демо, тому заявку нікому не надіслано.": "This is a demo, so nothing was sent.",
  "Контакти": "Contacts", "Працюємо з": "Open", "до": "to", "Фото: Unsplash": "Photos: Unsplash", "Показати на карті": "Show on map",
  "Демо-версія: страви, ціни та фото наведені для прикладу": "Demo: dishes, prices and photos are examples"
};
