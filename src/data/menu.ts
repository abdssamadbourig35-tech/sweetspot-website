// =============================================================================
// SWEETSPOT MENU — Edit items, prices (MAD), photos, and descriptions right here
// =============================================================================

export interface MenuItem {
  id: string;
  name: string;
  price: number; // Price in MAD
  description: string;
  image: string;
  badge?: string;
}

export type MenuCatalog = Record<string, MenuItem[]>;

// Authentic SweetSpot photography stored locally in /public/assets/
const IMG = {
  marbleCookie: '/assets/aistudio/Screenshot_2026-12-25_00.50.45_b30864fc.png',
  chocoCookie: '/assets/aistudio/Screenshot_2026-12-25_00.50.55_02b0ebde.png',
  sanSebCaramel: '/src/assets/images/editorial_san_sebastian_1798162659400.jpg',
  sanSebPistachio: '/assets/aistudio/Screenshot_2026-12-25_00.50.25_e7b19793.png',
  sanSebTrio: '/assets/sweetspot/san-seb-trio.jpg',
  editorialMuffin: '/src/assets/images/editorial_muffin_1798162660758.jpg',
  editorialTiramisu: '/src/assets/images/editorial_tiramisu_1798162659495.jpg',
  editorialChocoCrush: '/src/assets/images/editorial_choco_crush_1798162660699.jpg',
  editorialPinkLatte: '/src/assets/images/editorial_pink_latte_1798162659600.jpg',
  editorialEspresso: '/src/assets/images/editorial_espresso_1798162661679.jpg',
  milkyNature: '/assets/aistudio/Screenshot_2026-12-25_00.51.08_59f540a5.png',
  milkyFraise: '/src/assets/images/editorial_milky_fraise_1798162888469.jpg',
  milkyMangue: '/src/assets/images/editorial_milky_mangue_1798162887971.jpg',
  mangoBowl: '/src/assets/images/editorial_milky_mangue_1798162887971.jpg',
  pastryCase: '/assets/aistudio/Screenshot_2026-12-25_00.49.07_b1e75d5d.png',
  pistachioCombo: '/assets/aistudio/Screenshot_2026-12-25_00.48.53_50c729d4.png',
  combosBox: '/src/assets/images/sweetspot_combo_box_1798161263307.jpg',
  burgerCookie: '/src/assets/images/editorial_burger_cookie_1798162889127.jpg',
  hotCookieBox: '/src/assets/images/editorial_brownie_1798162888047.jpg',
  sundaeSignature: '/src/assets/images/sweetspot_sundae_signature_1798161262018.jpg',
  crispyRice: '/assets/aistudio/Screenshot_2026-12-25_00.49.57_7889683a.png',
  crispyRiceDuo: '/src/assets/images/editorial_crispy_rice_choco_1798162888408.jpg',
  crispyRiceNight: '/assets/sweetspot/crispy-rice-night.jpg',
  crispyRiceLayers: '/assets/sweetspot/crispy-rice-layers.jpg',
  cappuccino: '/assets/aistudio/Screenshot_2026-12-25_00.50.14_1622e99e.png',
  pistachioLatte: '/assets/aistudio/Screenshot_2026-12-25_00.51.18_53642e27.png',
  hotChocolate: '/src/assets/images/sweetspot_hot_chocolate_1798161262428.jpg',
  coffeeCar: '/src/assets/images/editorial_spanish_latte_1798162890076.jpg',
  strawberryIced: '/assets/aistudio/Screenshot_2026-12-25_00.49.42_eefa5226.png',
  hotMatcha: '/assets/aistudio/Screenshot_2026-12-25_00.49.26_b6311dfb.png',
  matchaHotTrio: '/assets/sweetspot/matcha-hot-trio.jpg',
  icedMatcha: '/assets/aistudio/Screenshot_2026-12-25_00.49.32_bb09ba2f.png',
  matchaTime: '/src/assets/images/sweetspot_matcha_iced_trio_1798161261562.jpg',
  tantanFacade: '/assets/sweetspot/tantan-facade.jpg',
  frappes: '/src/assets/images/sweetspot_frappe_trio_1798161261680.jpg',
  milkyShakeYaourt: '/src/assets/images/sweetspot_yogurt_milkshake_1798161262060.jpg',
  interiorNeon: '/assets/sweetspot/interior-neon.jpg',
  baristaPeople: '/assets/sweetspot/barista-people.jpg',
  marinaMall: '/assets/aistudio/Screenshot_2026-12-25_00.52.44_c1daaeab.png',
};

export const MENU: MenuCatalog = {
  'Délices': [
    {
      id: 'cookie',
      name: 'Cookie',
      price: 25,
      description: 'Thick marbled cookie with melted dark chocolate chunks, baked golden and soft.',
      image: IMG.marbleCookie,
      badge: 'Bestseller',
    },
    {
      id: 'brownie',
      name: 'Brownie',
      price: 35,
      description: 'Rich, fudgy dark chocolate brownie with a delicate crackly crust.',
      image: IMG.hotCookieBox,
    },
    {
      id: 'sain-sebastien',
      name: 'Sain Sébastien',
      price: 45,
      description: 'Creamy burnt Basque cheesecake served with your choice of chocolate, caramel, or pistachio sauce.',
      image: IMG.sanSebCaramel,
      badge: 'Iconic',
    },
    {
      id: 'muffin',
      name: 'Muffin',
      price: 20,
      description: 'Soft bakery muffin available in vanilla, chocolate, red berries, or caramel.',
      image: IMG.editorialMuffin,
    },
    {
      id: 'cookies-scoop',
      name: 'Cookies scoop',
      price: 35,
      description: 'Warm molten cookie scoop drizzled generously with your favorite SweetSpot sauce.',
      image: IMG.chocoCookie,
    },
  ],
  'Signatures': [
    {
      id: 'choco-crush',
      name: 'Choco Crush',
      price: 55,
      description: 'Chocolate biscuit layered with silky ganache and crunchy milk chocolate pearls.',
      image: IMG.editorialChocoCrush,
    },
    {
      id: 'dubai-lover',
      name: 'Dubai Lover',
      price: 59,
      description: 'Rich chocolate biscuit topped with golden crispy pistachio kunafa and milk chocolate.',
      image: IMG.editorialChocoCrush,
      badge: 'Signature',
    },
    {
      id: 'tiramisu-sweet-spot',
      name: 'Tiramisu Sweet Spot',
      price: 45,
      description: 'Delicate coffee-soaked biscuits layered with airy mascarpone cream and cocoa crisp.',
      image: IMG.editorialTiramisu,
    },
    {
      id: 'dulce-delice',
      name: 'Dulce Délice',
      price: 59,
      description: 'Signature dessert layered with golden salted caramel sauce and caramelized biscuit crunch.',
      image: IMG.sanSebCaramel,
    },
    {
      id: 'pink-kiss',
      name: 'Pink Kiss',
      price: 49,
      description: 'Our signature berry creation folded with sweet cream and bright red fruit coulis.',
      image: IMG.milkyFraise,
    },
    {
      id: 'tropical',
      name: 'Tropical',
      price: 45,
      description: 'Silky cream dessert crowned with vibrant, sun-ripened exotic mango glaze.',
      image: IMG.mangoBowl,
    },
  ],
  'Crispy Rice': [
    {
      id: 'choco-glaze',
      name: 'Choco Glaze',
      price: 35,
      description: 'Creamy soft-serve ice cream layered with puffed crispy rice and glossy milk chocolate.',
      image: IMG.crispyRiceDuo,
    },
    {
      id: 'kunafa-pistache',
      name: 'Kunafa Pistache',
      price: 45,
      description: 'Velvety soft-serve stacked with crunchy pistachio kunafa, crispy rice, and milk chocolate.',
      image: IMG.crispyRice,
      badge: 'House Favorite',
    },
  ],
  'Burger Cookies': [
    {
      id: 'burger-cookies',
      name: 'Burger Cookies',
      price: 49,
      description: 'Two warm chewy cookies sandwiching creamy soft-serve with chocolate, caramel, or pistachio sauce.',
      image: IMG.burgerCookie,
    },
  ],
  'Sundae': [
    {
      id: 'sundae-caramel',
      name: 'Caramel',
      price: 18,
      description: 'Smooth vanilla soft-serve swirled with buttery house caramel sauce.',
      image: IMG.sundaeSignature,
    },
    {
      id: 'sundae-chocolat',
      name: 'Chocolat',
      price: 18,
      description: 'Creamy soft-serve generously draped in rich warm chocolate glaze.',
      image: IMG.sundaeSignature,
    },
    {
      id: 'sundae-fruits-rouges',
      name: 'Fruits Rouges',
      price: 18,
      description: 'Cool soft-serve topped with tangy sweet red berry coulis.',
      image: IMG.milkyFraise,
    },
    {
      id: 'sundae-pistache',
      name: 'Pistache',
      price: 18,
      description: 'Velvety soft-serve finished with silky roasted pistachio cream.',
      image: IMG.pistachioCombo,
    },
  ],
  'Sundae Signature': [
    {
      id: 'sundae-delice',
      name: 'Sundae délice',
      price: 25,
      description: 'Creamy soft-serve with golden caramel drizzle and crushed caramelized biscuit.',
      image: IMG.sundaeSignature,
    },
    {
      id: 'sundae-choco-crush',
      name: 'Sundae choco crush',
      price: 25,
      description: 'Swirled soft-serve stacked with dark chocolate sauce and crispy cocoa crunch.',
      image: IMG.sundaeSignature,
    },
    {
      id: 'sundae-pink-kiss',
      name: 'Sundae pink kiss',
      price: 25,
      description: 'Soft-serve layered with bright red fruit coulis and light meringue crumbles.',
      image: IMG.milkyFraise,
    },
    {
      id: 'sundae-dubai-lover',
      name: 'Sundae dubai lover',
      price: 25,
      description: 'Our viral soft-serve cup crowned with pistachio sauce and toasted kunafa crunch.',
      image: IMG.crispyRice,
      badge: 'Viral',
    },
  ],
  'Milky Cake': [
    {
      id: 'milky-cake-nature',
      name: 'Milky Cake Nature',
      price: 30,
      description: 'Ultra-tender sponge soaked in sweet vanilla milk and topped with whipped cream.',
      image: IMG.milkyNature,
    },
    {
      id: 'milky-cake-mangue',
      name: 'Milky Cake Mangue',
      price: 35,
      description: 'Pillow-soft milk cake finished with glossy, tropical mango coulis.',
      image: IMG.milkyMangue,
    },
    {
      id: 'milky-cake-fraise',
      name: 'Milky Cake Fraise',
      price: 35,
      description: 'Airy tres-leches style sponge draped in vibrant strawberry coulis.',
      image: IMG.milkyFraise,
    },
  ],
  'Combos': [
    {
      id: 'cookie-and-soft',
      name: 'Cookie & Soft',
      price: 35,
      description: 'One warm chocolate chunk cookie paired with swirled soft-serve and your choice of sauce.',
      image: IMG.combosBox,
      badge: 'Great Value',
    },
    {
      id: 'brownie-and-soft',
      name: 'Brownie & Soft',
      price: 40,
      description: 'Fudgy chocolate brownie beside velvety soft-serve topped with caramel or chocolate.',
      image: IMG.combosBox,
    },
    {
      id: 'cookie-scoop-and-soft',
      name: 'Cookie scoop & Soft',
      price: 45,
      description: 'Warm molten cookie scoop served with creamy soft-serve and pistachio or chocolate drizzle.',
      image: IMG.pistachioCombo,
    },
  ],
  'Classiques': [
    {
      id: 'espresso',
      name: 'Espresso',
      price: 15,
      description: 'Bold, aromatic single-shot espresso pulled fresh to order.',
      image: IMG.editorialEspresso,
    },
    {
      id: 'double-espresso',
      name: 'Double Espresso',
      price: 25,
      description: 'Rich double shot with velvety golden crema and deep roasted notes.',
      image: IMG.editorialEspresso,
    },
    {
      id: 'americano',
      name: 'Americano',
      price: 20,
      description: 'Smooth elongated espresso balanced with hot filtered water.',
      image: IMG.editorialEspresso,
    },
    {
      id: 'cappuccino',
      name: 'Cappuccino',
      price: 25,
      description: 'Espresso topped with dense, silky steamed milk foam.',
      image: IMG.cappuccino,
    },
    {
      id: 'flat-white',
      name: 'Flat White',
      price: 30,
      description: 'Double ristretto wrapped in smooth, glossy microfoam.',
      image: IMG.coffeeCar,
    },
    {
      id: 'latte',
      name: 'Latte',
      price: 25,
      description: 'Creamy hot milk poured gently over a mellow shot of espresso.',
      image: IMG.coffeeCar,
    },
    {
      id: 'mocha',
      name: 'Mocha',
      price: 35,
      description: 'Espresso meets dark melted chocolate and velvety steamed milk.',
      image: IMG.hotChocolate,
    },
    {
      id: 'spanish-latte',
      name: 'Spanish Latte',
      price: 35,
      description: 'Espresso sweetened smoothly with warm condensed milk and velvety foam.',
      image: IMG.coffeeCar,
      badge: 'Popular',
    },
  ],
  "Let's Chocolate": [
    {
      id: 'chocolat-chaud',
      name: 'Chocolat Chaud',
      price: 30,
      description: 'Classic comforting hot chocolate whisked until silky and warm.',
      image: IMG.hotChocolate,
    },
    {
      id: 'chocolat-fondu',
      name: 'Chocolat Fondu',
      price: 40,
      description: 'Indulgent melted dark chocolate cup made for true cocoa lovers.',
      image: IMG.hotChocolate,
    },
    {
      id: 'chocolat-chouchou',
      name: 'Chocolat Chouchou',
      price: 40,
      description: 'Velvety hot chocolate crowned with whipped cream and caramelized peanut syrup.',
      image: IMG.hotChocolate,
    },
    {
      id: 'chocolat-speculoos',
      name: 'Chocolat Spéculoos',
      price: 40,
      description: 'Warm chocolate topped with whipped cream and spiced Lotus biscuit syrup.',
      image: IMG.hotChocolate,
    },
    {
      id: 'chocolat-epices-ambres',
      name: 'Chocolat Épices Ambrés',
      price: 40,
      description: 'Spiced amber hot chocolate infused with cozy warm aromatics and chantilly.',
      image: IMG.hotChocolate,
    },
  ],
  'Lattés Signatures': [
    {
      id: 'latte-caramel-beurre-sale',
      name: 'Latte Caramel Beurre Salé',
      price: 40,
      description: 'Espresso and steamed milk swirled with rich salted butter caramel.',
      image: IMG.coffeeCar,
    },
    {
      id: 'pistache-latte',
      name: 'Pistache Latte',
      price: 40,
      description: 'Creamy espresso latte with silky pistachio sauce and crushed roasted pistachios.',
      image: IMG.pistachioLatte,
      badge: 'Signature',
    },
    {
      id: 'pink-latte-rose',
      name: 'Pink Latte & Rose',
      price: 45,
      description: 'Delicate blush pink latte subtly perfumed with floral dried rose petals.',
      image: IMG.editorialPinkLatte,
    },
  ],
  'Iced Coffee': [
    {
      id: 'iced-chocolat',
      name: 'Iced Chocolat',
      price: 30,
      description: 'Chilled milk poured over ice with luscious chocolate sauce.',
      image: IMG.frappes,
    },
    {
      id: 'iced-mocha',
      name: 'Iced Mocha',
      price: 40,
      description: 'Iced espresso blended with cold milk and rich dark cocoa.',
      image: IMG.frappes,
    },
    {
      id: 'iced-flavoured-latte',
      name: 'Iced Flavoured Latte',
      price: 40,
      description: 'Refreshing iced espresso latte with your choice of house syrup.',
      image: IMG.icedMatcha,
    },
    {
      id: 'iced-americano',
      name: 'Iced Americano',
      price: 20,
      description: 'Crisp espresso over crystal ice with a hint of cane syrup.',
      image: IMG.tantanFacade,
    },
  ],
  'Matcha Time': [
    {
      id: 'matcha-hot',
      name: 'Matcha (Hot)',
      price: 45,
      description: 'Whisked ceremonial green matcha topped with warm vanilla milk foam.',
      image: IMG.hotMatcha,
    },
    {
      id: 'spanish-matcha-hot',
      name: 'Spanish Matcha (Hot)',
      price: 55,
      description: 'Hot green matcha sweetened with velvety condensed milk.',
      image: IMG.hotMatcha,
    },
    {
      id: 'matcha-caramel-beurre-sale-hot',
      name: 'Matcha Caramel Beurre Salé (Hot)',
      price: 55,
      description: 'Warm matcha latte laced with a golden drizzle of salted butter caramel.',
      image: IMG.hotMatcha,
    },
    {
      id: 'ice-matcha-latte',
      name: 'Ice Matcha Latte',
      price: 45,
      description: 'Chilled layered matcha and cold milk served in our signature clear can.',
      image: IMG.icedMatcha,
      badge: 'Signature',
    },
    {
      id: 'ice-matcha-mangue',
      name: 'Ice Matcha Mangue',
      price: 55,
      description: 'Refreshing iced matcha layered over bright, exotic mango purée.',
      image: IMG.matchaTime,
    },
    {
      id: 'ice-blueberry-matcha',
      name: 'Ice Blueberry Matcha',
      price: 55,
      description: 'Vibrant iced matcha layered with cold milk and sweet blueberry purée.',
      image: IMG.matchaTime,
    },
    {
      id: 'ice-matcha-fruits-rouges',
      name: 'Ice Matcha Fruits Rouges',
      price: 55,
      description: 'Iced green matcha over silky milk and tangy red berry purée.',
      image: IMG.matchaTime,
    },
  ],
  'Frappés': [
    {
      id: 'frappe-caramel-latte',
      name: 'Frappé Caramel Latte',
      price: 40,
      description: 'Blended iced vanilla coffee crowned with whipped cream and golden caramel.',
      image: IMG.frappes,
    },
    {
      id: 'mocha-frappe',
      name: 'Mocha Frappé',
      price: 40,
      description: 'Frosty blended espresso with dark chocolate sauce and airy chantilly.',
      image: IMG.frappes,
    },
    {
      id: 'spanish-frappe',
      name: 'Spanish Frappé',
      price: 40,
      description: 'Creamy sweet blended vanilla coffee topped with velvety whipped cream.',
      image: IMG.frappes,
    },
  ],
  'Milk Shake Yaourt': [
    {
      id: 'yaourt-myrtilles',
      name: 'Yaourt Myrtilles',
      price: 55,
      description: 'Frosty yogurt shake layered with deep purple blueberry purée and chantilly.',
      image: IMG.milkyShakeYaourt,
    },
    {
      id: 'yaourt-fruit-passion',
      name: 'Yaourt Fruit de la Passion',
      price: 55,
      description: 'Tangy chilled yogurt blended with tropical passion fruit purée.',
      image: IMG.milkyShakeYaourt,
    },
    {
      id: 'yaourt-fruits-rouges',
      name: 'Yaourt Fruits Rouges',
      price: 55,
      description: 'Refreshing yogurt shake swirled with sweet-tart red berry purée.',
      image: IMG.milkyShakeYaourt,
    },
  ],
};

export const MENU_CATEGORIES = Object.keys(MENU);

export const SWEETSPOT_MEDIA = IMG;

export interface HighlightStory {
  id: string;
  label: string;
  subtitle: string;
  coverImage: string;
  slides: {
    image: string;
    caption: string;
    detail: string;
  }[];
}

export const HIGHLIGHTS: HighlightStory[] = [
  {
    id: 'our-people',
    label: 'Our people',
    subtitle: 'Smiles & craft daily',
    coverImage: IMG.baristaPeople,
    slides: [
      {
        image: IMG.baristaPeople,
        caption: 'Life is sweeter here.',
        detail: 'Our Casablanca baristas craft every sundae, cookie box, and whisked matcha with pure energy.',
      },
      {
        image: IMG.interiorNeon,
        caption: 'Warm burgundy glow.',
        detail: 'Stop by our cozy corner on Boulevard Tantan for late-night cheesecake and coffee until 01:00.',
      },
      {
        image: IMG.marinaMall,
        caption: 'Now at Marina Mall.',
        detail: 'A second wave of SweetSpot indulgence right in the heart of Casablanca Marina Mall.',
      },
    ],
  },
  {
    id: 'our-menu',
    label: 'Our menu',
    subtitle: 'Icons & viral treats',
    coverImage: IMG.sanSebPistachio,
    slides: [
      {
        image: IMG.sanSebTrio,
        caption: 'Burnt San Sébastien.',
        detail: 'Ultra-creamy Basque cheesecake poured tableside with warm caramel, chocolate, or pistachio sauce.',
      },
      {
        image: IMG.crispyRiceLayers,
        caption: 'Inside Crispy Rice.',
        detail: 'Milk chocolate glaze, crunchy cocoa rice pearls, creamy soft-serve, and toasted pistachio kunafa.',
      },
      {
        image: IMG.matchaTime,
        caption: 'Matcha, canned cold.',
        detail: 'Ceremonial green matcha layered over silky milk with mango, blueberry, or red berry purée.',
      },
    ],
  },
];

export const INSTAGRAM_TILES = [
  {
    id: 'ig-1',
    image: IMG.sanSebCaramel,
    alt: 'SweetSpot San Sébastien cheesecake with pouring salted caramel on a blush pink plate',
    caption: 'Warm caramel pour on San Sébastien',
  },
  {
    id: 'ig-2',
    image: IMG.editorialPinkLatte,
    alt: 'Velvety blush pink rose latte with dried rose petals on a burgundy table',
    caption: 'Pink Latte & Rose in soft light',
  },
  {
    id: 'ig-3',
    image: IMG.editorialChocoCrush,
    alt: 'Layered chocolate kunafa cake with glossy ganache on a blush pink pedestal',
    caption: 'Dubai Lover kunafa crunch',
  },
  {
    id: 'ig-4',
    image: IMG.editorialTiramisu,
    alt: 'Artisan tiramisu slice with dark chocolate pearls and blush pink spoon',
    caption: 'Tiramisu Sweet Spot layers',
  },
  {
    id: 'ig-5',
    image: IMG.editorialEspresso,
    alt: 'Rich single-origin espresso with tiger-striped crema on burgundy linen',
    caption: 'Your daily espresso pull',
  },
  {
    id: 'ig-6',
    image: IMG.combosBox,
    alt: 'Open deep burgundy combo box with cookie, brownie, and drizzled soft-serve',
    caption: 'Pick your combo box',
  },
];

export const LOCATIONS = [
  {
    id: 'boulevard-tantan',
    name: 'Boulevard Tantan',
    tag: 'Flagship Café',
    address: '3 Av. Mohamed Sijilmassi (near Blvd Tantan), Casablanca 20250',
    hours: 'Daily · 12:00 – 01:00',
    phone: '07 28 37 79 61',
    image: IMG.tantanFacade,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sweetspot+3+Av+Mohamed+Sijilmassi+Casablanca+20250',
    note: 'Dine-in & takeaway · Late-night dessert lounge',
  },
  {
    id: 'marina',
    name: 'Marina Mall',
    tag: 'Seaside Kiosk',
    address: 'Marina Mall Casablanca, Bd des Almohades, Casablanca 20000',
    hours: 'Daily · 10:00 – 22:00 (Hours placeholder)',
    phone: '07 28 37 79 61',
    image: IMG.marinaMall,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Marina+Mall+Casablanca+SweetSpot',
    note: 'Grab & go · Coffee, matcha & signature sundaes',
  },
];
