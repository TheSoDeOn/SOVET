type Product = {
  id: number;
  title: string;
  desc?: string;
  img?: string;
  price: number;
  options?: { title: string; additionalPrice: number }[];
};

type Products = Product[];

export const featuredProducts: Products = [
  {
    id: 1,
    title: "Сицилианская",
    desc: "Зажгите свои вкусовые рецепторы огненным сочетанием острого пепперони, халапеньо, измельченных красных перцев и растопленного моцареллы, доставляя удар с каждым укусом.",
    img: "/temporary/p1.png",
    price: 1024.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 100,
      },
      {
        title: "Большая",
        additionalPrice: 245,
      },
    ],
  },
  {
    id: 2,
    title: "Бэкон Делюкс",
    desc: "Наслаждайтесь дымным вкусом с обжаренной говяжьей котлетой, покрытой хрустящим беконом, растопленным чеддером, карамелизированным луком и щедрой порцией острого соуса BBQ.",
    img: "/temporary/p2.png",
    price: 529.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 4,
      },
      {
        title: "Большая",
        additionalPrice: 6,
      },
    ],
  },
  {
    id: 3,
    title: "Белла Наполи",
    desc: "Классическое итальянское наслаждение с тонким и хрустящим коржом, пикантным томатным соусом, свежей моцареллой и смесью ароматных трав, украшенное салатом, помидорами и ложкой острого майонеза.",
    img: "/temporary/p3.png",
    price: 824.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 4,
      },
      {
        title: "Большая",
        additionalPrice: 6,
      },
    ],
  },
  {
    id: 4,
    title: "Острая Арабьята",
    desc: "Зажгите свои вкусовые рецепторы с этой острой пастой, сочетающей пенне в остром томатном соусе с чесноком, красным перцем и свежим базиликом для максимального удовольствия от комфорта.",
    img: "/temporary/p4.png",
    price: 1026.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 4,
      },
      {
        title: "Большая",
        additionalPrice: 6,
      },
    ],
  },
  {
    id: 5,
    title: "Фиеста Халапеньо",
    desc: "Зажгите свои вкусовые рецепторы с огненным вкусом! Этот бургер включает в себя сочную говяжью котлету, острые халапеньо, сыр Пеппер Джек и пикантный чипотле-майонез, с классическими добавками в поджаренной булочке.",
    img: "/temporary/p5.png",
    price: 929.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 4,
      },
      {
        title: "Большая",
        additionalPrice: 6,
      },
    ],
  },
  {
    id: 6,
    title: "Магия Маргариты",
    desc: "Вечный фаворит с изюминкой: тонкий корж с сладкими помидорами, свежим базиликом, кремовой моцареллой и каплей оливкового масла, свежей руколой и бальзамическим глазурью.",
    img: "/temporary/p6.png",
    price: 1624.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 4,
      },
      {
        title: "Большая",
        additionalPrice: 6,
      },
    ],
  },
  {
    id: 7,
    title: "Лингвини с Чесноком и Пармезаном",
    desc: "Праздник для любителей чеснока, с лингвини, запеченным в кремовом соусе пармезан с чесноком, посыпанным рубленной петрушкой, болгарским перцем и черри-помидорами.",
    img: "/temporary/p7.png",
    price: 28.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 4,
      },
      {
        title: "Большая",
        additionalPrice: 6,
      },
    ],
  },
  {
    id: 8,
    title: "Средиземноморское Удовольствие",
    desc: "Отправьтесь в кулинарное путешествие с этим блюдом в средиземноморском стиле, с остром фета, оливками Каламата, вялеными помидорами и щепоткой орегано.",
    img: "/temporary/p8.png",
    price: 1032.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 4,
      },
      {
        title: "Большая",
        additionalPrice: 6,
      },
    ],
  },
  {
    id: 9,
    title: "Гавайская Териаки",
    desc: "Испытайте вкус тропиков с сочной говяжьей котлетой в глазури терияки, сверху с гриль-ананасом, хрустящим беконом и свежими салатными листьями, с классическими добавками в поджаренной булочке.",
    img: "/temporary/p9.png",
    price: 929.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 4,
      },
      {
        title: "Большая",
        additionalPrice: 6,
      },
    ],
  },
];

export const pizzas: Products = [
  {
    id: 1,
    title: "Сицилианская",
    desc: "Зажгите свои вкусовые рецепторы огненным сочетанием острого пепперони, халапеньо, измельченных красных перцев и растопленного моцареллы, доставляя удар с каждым укусом.",
    img: "/temporary/p1.png",
    price: 1024.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 4,
      },
      {
        title: "Большая",
        additionalPrice: 6,
      },
    ],
  },
  {
    id: 2,
    title: "Средиземноморское Удовольствие",
    desc: "Отправьтесь в кулинарное путешествие с этим блюдом в средиземноморском стиле, с остром фета, оливками Каламата, вялеными помидорами и щепоткой орегано.",
    img: "/temporary/p8.png",
    price: 1032.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 4,
      },
      {
        title: "Большая",
        additionalPrice: 6,
      },
    ],
  },
  {
    id: 3,
    title: "Белла Наполи",
    desc: "Классическое итальянское наслаждение с тонким и хрустящим коржом, пикантным томатным соусом, свежей моцареллой и смесью ароматных трав, украшенное салатом, помидорами и ложкой острого майонеза.",
    img: "/temporary/p3.png",
    price: 1126.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 4,
      },
      {
        title: "Большая",
        additionalPrice: 6,
      },
    ],
  },
  {
    id: 4,
    title: "Песто Примавера",
    desc: "Классическое итальянское наслаждение с тонким и хрустящим коржом, пикантным томатным соусом, свежей моцареллой и смесью ароматных трав, украшенное салатом, помидорами и ложкой острого майонеза.",
    img: "/temporary/p10.png",
    price: 1128.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 4,
      },
      {
        title: "Большая",
        additionalPrice: 6,
      },
    ],
  },
  {
    id: 5,
    title: "Овощной Супрем",
    desc: "Классическое итальянское наслаждение с тонким и хрустящим коржом, пикантным томатным соусом, свежей моцареллой и смесью ароматных трав, украшенное салатом, помидорами и ложкой острого майонеза.",
    img: "/temporary/p11.png",
    price: 1024.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 4,
      },
      {
        title: "Большая",
        additionalPrice: 6,
      },
    ],
  },
  {
    id: 6,
    title: "Фантазия из Четырех Сыров",
    desc: "Испытайте истинную сырную радость с расплавленным смеси моцареллы, чеддера, проволоне и пармезана, создавая богатый и насыщенный опыт пиццы.",
    img: "/temporary/p12.png",
    price: 922.9,
    options: [
      {
        title: "Маленькая",
        additionalPrice: 0,
      },
      {
        title: "Средняя",
        additionalPrice: 4,
      },
      {
        title: "Большая",
        additionalPrice: 6,
      },
    ],
  },
];

export const singleProduct: Product = {
  id: 1,
  title: "Сицилианская",
  desc: "Зажгите свои вкусовые рецепторы огненным сочетанием острого пепперони, халапеньо, измельченных красных перцев и растопленного моцареллы, доставляя удар с каждым укусом.",
  img: "/temporary/p1.png",
  price: 1024.9,
  options: [
    {
      title: "Маленькая",
      additionalPrice: 0,
    },
    {
      title: "Средняя",
      additionalPrice: 4,
    },
    {
      title: "Большая",
      additionalPrice: 6,
    },
  ],
};


type Menu = {
  id: number;
  slug: string;
  title: string;
  desc?: string;
  img?: string;
  color: string;
}[];

export const menu: Menu = [
  {
    id: 1,
    slug: "pastas",
    title: "Итальянская Паста",
    desc: "Наслаждайтесь вкусом совершенства с нашим чудесным меню итальянской ручной пасты.",
    img: "/temporary/m1.png",
    color: "white",
  },
  {
    id: 2,
    slug: "burgers",
    title: "Сочные Бургеры",
    desc: "Бургерное блаженство: сочные котлеты, смелые вкусы и гурманские добавки.",
    img: "/temporary/m2.png",
    color: "black",
  },
  {
    id: 3,
    slug: "pizzas",
    title: "Сырные Пиццы",
    desc: "Пицца Парадайз: невосприимчивые ломтики, аппетитные добавки и сырная совершенство.",
    img: "/temporary/m3.png",
    color: "white",
  },
];
