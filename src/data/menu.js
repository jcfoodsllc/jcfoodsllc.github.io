// Real menu for Vivi × MD — Vivi Bubble Tea & MD Fried Chicken.
// No pricing here — each item shows a photo placeholder until photos land.
// Descriptor pills (non-dairy, caffeine-free, dairy-free, combo, etc.) are
// listed per item via `pills`.

export const mdMenu = [
  {
    group: 'Combo Meals',
    tag: 'combos',
    note: 'All combos include French fries + soda or iced tea.',
    items: [
      { name: '5 pc Wings Combo'},
      { name: '5 pc Chicken Combo'},
      { name: '3 pc Tenders Combo'},
      { name: 'MD Chicken Sandwich', pills: ['Highly Recommended']},
      { name: 'Original Angus Burger'},
    ],
  },
  {
    group: 'Korean Chicken',
    tag: 'choose your flavor',
    note: 'Flavors: Original Olive · Soy Garlic · Swicy · Spicy · Snow Cheese',
    items: [
      { name: 'Chicken Wings', desc: '10 pc or 20 pc' },
      { name: 'Drumsticks', desc: '5 pc or 10 pc' },
      { name: 'Nuggets', desc: '10 pc or 20 pc' },
      { name: 'Chicken Tenders', desc: '3, 6, or 10 pc — sauces included based on size: 1 / 2 / 3.' },
      { name: 'Chicken Wings Box', pills: ['family size'], desc: '16, 24, or 40 wings, served with fries or tots' },
      { name: 'Chicken Party Box', pills: ['variety box'], desc: '2 drumsticks · 6 wings · 6 nuggets · fries · tots. Choose any 3 sauces.' },
    ],
  },
  {
    group: 'Value Deals & New Favorites',
    tag: 'new',
    items: [
      {
        name: 'Golden Crispy Chicken Wrap',
        desc: 'Single or duo combo — duo: 2 wraps, small fries & Coke. Flavors: Original Mayo · Garlic · Soy · Swicy · Jalapeno Mayo.', pills: ['Highly Recommended'],
      },
      { name: 'Chicken Nugget Skewers', desc: 'Nuggets & rice cake. Single or 3 pc.', pills: ['Highly Recommended'] },
      { name: 'Chicken Katsu Curry Rice', desc: 'Golden crispy chicken cutlet, Japanese curry & steamed rice.', pills: ['Highly Recommended'] },
    ],
  },
  {
    group: 'Chicken Sandwiches',
    tag: 'by flavor',
    note: 'Combo option: add fries + Coke or iced tea.',
    items: [
      { name: 'Original' },
      { name: 'Soy Garlic' },
      { name: 'Sweet & Spicy' },
      { name: 'Spicy' },
      { name: 'Snow Cheese' },
    ],
  },
  {
    group: 'Angus Beef Burgers',
    tag: 'by flavor',
    note: 'Combo option: add fries + Coke or iced tea.',
    items: [
      { name: 'Original Angus' },
      { name: 'Golden Angus' },
      { name: 'Smoky Bacon Angus' },
      { name: 'Double Boss Angus' },
    ],
  },
  {
    group: 'K Salads / Rice Bowls',
    tag: 'with dressing',
    note: 'Choose your dressing: Ranch · Caesar · Honey Mustard — 1 dressing on the side.',
    items: [
      { name: 'Seoul Fire Wings Salad' },
      { name: 'Golden Seared Chicken Salad' },
      { name: 'Chicken Katsu Salad' },
      { name: 'Gangnam Garlic Soy Chicken Salad' },
    ],
  },
  {
    group: 'Snacks & Sides',
    tag: 'sides',
    items: [
      { name: 'Tteokbokki' },
      { name: 'Kimchi Fried Rice' },
      { name: "Samyang's Spicy Noodle" },
      { name: 'Chicken Pancake Roll' },
      { name: 'Shrimp Tempura Pancake Roll' },
      { name: 'Tater Tots' },
      { name: 'French Fries' },
      { name: 'Snow Cheese Fries' },
      { name: 'Popcorn Chicken', pills: ['Highly Recommended']},
      { name: 'Chips' },
      { name: 'Waffle Fries' },
    ],
  },
  {
    group: 'Drinks',
    tag: 'bottled & canned',
    items: [
      { name: 'Bottled Water' },
      { name: 'Red Bull' },
      { name: 'Coke' },
      { name: 'Diet Coke' },
      { name: 'Coke Zero' },
      { name: 'Sprite' },
      { name: 'Fanta Orange' },
    ],
  },
]

export const viviMenu = [
  {
    group: 'Special Signatures',
    tag: 'house favorites',
    items: [
      { name: 'Vivi Signature Fruit Tea', desc: 'Orange and apple.', pills: ['Highly Recommended'] },
      { name: 'Blue Galaxy', desc: 'Butterfly pea flower tea.' },
      { name: 'Passion Fruit QQ' },
      { name: '3Q Milk Tea', desc: 'Pudding, boba, and herbal jelly.', pills: ['Highly Recommended'] },
      { name: 'Coffee Jelly Bubble Milk Tea' },
      { name: 'Mango Sago', desc: 'Coconut and grapefruit.', pills: ['Highly Recommended'] },
      { name: 'Peach Aloe Fruit Tea' },
      { name: 'Flaming Brown Sugar Tapioca', pills: ['Milk or Milk Tea', 'Highly Recommended'] },
      { name: 'Oreo Crème Brûlée', pills: ['Milk or Milk Tea'] },
    ],
  },
  {
    group: 'Slush Series',
    tag: 'all caffeine-free',
    items: [
      { name: 'Passion Fruit Slush' },
      { name: 'Mango Slush'},
      { name: 'Strawberry Slush'},
      { name: 'Lychee Slush'},
      { name: 'Taro Slush'},
      { name: 'Oreo Cookie Slush'},
    ],
  },
  {
    group: 'Milk Tea',
    tag: 'all non-dairy',
    items: [
      { name: 'Vivi Bubble Milk Tea'},
      { name: 'Thai Milk Tea'},
      { name: 'Taro Milk Tea', pills: ['Highly Recommended'] },
    ],
  },
  {
    group: 'Flavored Tea',
    tag: 'all dairy-free',
    items: [
      { name: 'Passion Fruit Tea'},
      { name: 'Strawberry Tea'},
      { name: 'Mango Tea'},
      { name: 'Lychee Tea'},
      { name: 'Kumquat Lemon Tea', pills: ['Highly Recommended'] },
      { name: 'Jasmine Honey Tea'},
      { name: 'Passion Fruit Lemon Jade', pills: ['Highly Recommended'] },
      { name: 'Honey Lemon Jade'},
    ],
  },
  {
    group: 'Toppings',
    tag: 'add to any drink',
    items: [
      { name: 'Tapioca' },
      { name: 'Jelly' },
      { name: 'Aloe' },
      { name: 'Tea Jelly' },
      { name: 'Herbal Jelly' },
      { name: 'Coffee Jelly' },
      { name: 'Pudding' },
      { name: 'Agar Pearl' },
      { name: 'Mango Popping Boba' },
      { name: 'Strawberry Popping Boba' },
    ],
  },
]

export const promos = [
  'GRAND OPENING SOON',
  'BUY A SANDO, GET A $1 OFF ANY BOBA',
  'BROWN SUGAR BOBA WEEK — 25% OFF',
  'STUDENT MONDAYS — 10% OFF',
  'THE COMBO DEAL: FRIES + TEA, ONE PRICE',
  'FREE TOPPINGS ON YOUR BIRTHDAY',
]