import MainFoodSvg from './mainFood_svg';
import MenuItem from './MenuItem';
import PubClassics_svg from './PubClassics_svg';
import ShareSidesSvg from './ShareSides_svg';

const sides = [
  {
    name: 'Honey roasted carrots',
    ingredients: 'cumin, fennel, yoghurt & thyme',
    price: 11,
    extra: 'gf, v',
    picture: '/src/assets/images/roasted_carrots.jpg',
  },
  {
    name: 'Broccolini',
    ingredients: 'roasted almonds, olive oil & crème fraiche',
    price: 11,
    extra: 'gf, v',
    picture: '/src/assets/images/brocollini.jpg',
  },
  {
    name: 'Mussels',
    ingredients: 'white wine, fresh chilli, tomato, grilled sour dough',
    price: 15,
    extra: '',
    picture: '/src/assets/images/mussels.jpg',
  },
  {
    name: 'Salt & pepper king prawns',
    ingredients: 'King prawns w/ Asian salad.',
    price: 19,
    extra: '',
    picture: '/src/assets/images/salt_prawns.jpg',
  },
  {
    name: 'Antipasto platter',
    ingredients:
      'platter for 2 w/ eggplant, zucchini, capsicum, sweet potato, hummus,\
guacamole, Spanish prosciutto, salami, Kalamata olives & grilled Turkish',
    price: 22,
    extra: '($16 ve)',
    picture: '/src/assets/images/antipasto.jpg',
  },
  {
    name: 'Beer battered chips',
    ingredients: 'Beer battered fried chips with aioli $1, +gravy $2',
    price: 11,
    extra: 've',
    picture: '/src/assets/images/chips.jpg',
  },
  {
    name: 'Sweet potato fries',
    ingredients: 'Potato fries w/ aioli',
    price: 11,
    extra: 've',
    picture: '/src/assets/images/salt_prawns.jpg',
  },
  {
    name: 'Wedges',
    ingredients: 'Potato wedges w/ sour cream & sweet chilli',
    price: 12,
    extra: 'v',
    picture: '/src/assets/images/wedges.jpg',
  },
  {
    name: 'Arancini',
    ingredients: 'Arancini w/ parsley, sweet potato (4 pieces)',
    price: 11,
    extra: 've',
    picture: '/src/assets/images/arancini.jpg',
  },
];

const main_menu = [
  {
    name: 'Beef Wellington',
    ingredients: 'served w/ spinach, onion confit, red wine jus, mash',
    price: 30,
    extra: '',
    picture: '/src/assets/images/beef-wellington.jpg',
  },
  {
    name: 'Grilled eye fillet steak',
    ingredients: 'served w/ sauted spinach, pepper sauce, chips',
    price: 11,
    options: [
      {
        type: '180 gm',
        price: 28,
      },
      {
        type: '300 gm',
        price: 42,
      },
    ],
    extra: '',
    picture: '/src/assets/images/fillet_steak.jpg',
  },
  {
    name: 'Lamb curry',
    ingredients:
      'Slow cooked Nepalese lamb curry, jasmine rice, minted yogurt, pappadam',
    price: 22,
    extra: 'gf',
    picture: '/src/assets/images/lamb_curry.jpg',
  },
  {
    name: 'Thai chicken curry',
    ingredients:
      'Red thai chicken curry w/ kaffir lime leaves, capsicum, snow peas, jasmine rice',
    price: 19,
    extra: '',
    picture: '/src/assets/images/thai_chicken_curry.jpg',
  },
  {
    name: 'Crispy salmon',
    ingredients: 'Crispy skinned salmon, capers, lemon, olives & mash.',
    price: 25,
    extra: 'gf',
    picture: '/src/assets/images/crispy_salmon.jpg',
  },
  {
    name: 'Thai duck curry',
    ingredients:
      'Crispy Thai duck leg curry with cherry tomato, lychee, snowpeas, jasmine rice',
    price: 24,
    extra: '',
    picture: '/src/assets/images/thai_duck_curry.jpg',
  },
  {
    name: 'Prawn linguini',
    ingredients:
      'Prawns, linguini, fresh chilli, tomato, garlic, & fresh parsley',
    price: 23,
    extra: '',
    picture: '/src/assets/images/prawn_linguini.jpg',
  },
  {
    name: 'Thai beef salad',
    ingredients:
      'Thai style grilled eye fillet, cucumber, capsicum, mint & chilli dressing',
    price: 20,
    extra: 'gf',
    picture: '/src/assets/images/thai_beef_salad.jpg',
  },
  {
    name: 'Grilled chicken salad',
    ingredients:
      'Grilled chicken, tomato, onion, cucumber, mint, snow peas, peanuts, capsicum & soy dressing',
    price: 18,
    extra: '',
    picture: '/src/assets/images/grilled_chicken_salad.jpg',
  },
  {
    name: 'Chicken & leek pie',
    ingredients: 'Chicken, leek pot pie served w/ mash',
    price: 18,
    extra: '',
    picture: '/src/assets/images/chicken_leek_pie.jpg',
  },
  {
    name: 'Veggie lasagna',
    ingredients:
      'Vegetable lasagna made of eggplant, zucchini, capsicum w/ mixed leaf salad',
    price: 18,
    extra: 'v',
    picture: '/src/assets/images/veggie_lasagna.jpg',
  },
];

const pub_classics = [
  {
    name: 'Chicken Schnitzel',
    ingredients: 'served w/ chips & gravy',
    price: 21.9,
    extra: '',
    picture: '/src/assets/images/chicken_schnitzel.jpg',
  },
  {
    name: 'Chicken Parmagiana',
    ingredients: 'w/ tomato, eggplant, mozarella, chips or mash',
    price: 23.9,
    extra: '',
    picture: '/src/assets/images/chicken_parmagiana.jpg',
  },
  {
    name: 'Steak Sandwich',
    ingredients:
      'fillet eye steak sandwich, onion relish, tomato, chips & aioli',
    price: 22.5,
    extra: '',
    picture: '/src/assets/images/steak_sandwich.jpg',
  },
  {
    name: 'Turkish Sandwich',
    ingredients:
      'Roasted veggie sandwich with hummus, eggplant, capsicum, sweet potato',
    price: 15,
    extra: 've',
    options: [
      { type: 'Standard', price: 15 },
      { type: 'w/ chips', price: 3.5 },
    ],
    picture: '/src/assets/images/turkish_sandwich.jpg',
  },
  {
    name: 'Beacham Burger',
    ingredients:
      '200gm of beef patty, tomato, cheese, lettuce, onion relish, chips',
    price: 17.9,
    extra: '',
    picture: '/src/assets/images/beacham_burger.jpg',
  },
  {
    name: 'Southern Fried chicken burger',
    ingredients: '2 chicken breast fillets, guacamole, tomato, chips',
    price: 17.9,
    extra: '',
    picture: '/src/assets/images/southern_fried_burger.jpg',
  },
  {
    name: 'Fish & chips',
    ingredients: 'Beer battered ling fillets, chips & salad',
    price: 24.5,
    extra: '',
    picture: '/src/assets/images/fish_chips.jpg',
  },
];
export function Share_Sides() {
  return (
    <section id="share-sides">
      <h1 className="font-bold text-4xl text-center underline my-2 inline mr-2">
        Share/Sides
      </h1>
      <ShareSidesSvg />
      <div className="menu-grid">
        {sides.map((item, index) => {
          return <MenuItem key={index} {...item} />;
          return (
            <MenuItem
              key={index}
              name={item.name}
              ingredients={item.ingredients}
              price={item.price}
              extra={item.extra}
              picture={item.picture}
            />
          );
        })}
      </div>
    </section>
  );
}

export function Main_Menu() {
  return (
    <section id="main-menu">
      <h1 className="font-bold text-4xl text-center underline my-2 inline mr-2">
        Main Menu
      </h1>
      <MainFoodSvg />
      <div className="menu-grid">
        {main_menu.map((item, index) => {
          return <MenuItem key={index} {...item} />;
        })}
      </div>
    </section>
  );
}

export function Pub_Classics() {
  return (
    <section id="pub-classics">
      <h1 className="font-bold text-4xl text-center underline my-2 mr-6 inline">
        Pub Classics
      </h1>
      <PubClassics_svg />
      <div className="menu-grid">
        {pub_classics.map((item, index) => {
          return <MenuItem key={index} {...item} />;
        })}
      </div>
    </section>
  );
}
