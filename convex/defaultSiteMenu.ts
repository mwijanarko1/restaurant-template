/**
 * Default nested menu for `menu.applyDefaultSeed`. Keep in sync with
 * `DEFAULT_SITE_MENU` in `src/lib/cafe-menu.ts`.
 */
export const defaultSiteMenuRow = {
  key: "default" as const,
  disclaimer:
    "Sample allergen note. Replace this with the venue's current allergen, dietary, and kitchen cross-contact guidance before launch.",
  footerTagline: "Restaurant Template · Replace with venue name and area",
  foodMenuImageUrl: "/menus/template-food-menu.svg",
  drinksMenuImageUrl: "/menus/template-drinks-menu.svg",
  categories: [
    {
      id: "breakfast",
      label: "Lunch plates",
      subtitle: "A sample category you can rename for brunch, lunch, or specials",
      variant: "priced" as const,
      items: [
        {
          name: "Herb butter flatbread",
          price: "£8.50",
          description: "Charred flatbread, whipped labneh, dill oil, and sea salt",
        },
        {
          name: "Market soup & toast",
          price: "£7.00",
          description: "Rotating vegetable soup with sourdough and cultured butter",
        },
        {
          name: "Lemon chicken grain bowl",
          price: "£13.50",
          description: "Roast chicken, brown rice, pickled shallots, herbs, and tahini",
        },
        {
          name: "Roasted squash salad",
          price: "£11.50",
          description: "Maple squash, bitter leaves, pumpkin seeds, and soft cheese",
        },
      ],
    },
    {
      id: "mains",
      label: "Main courses",
      variant: "priced" as const,
      items: [
        {
          name: "Charred lemon chicken",
          price: "£17.50",
          description: "Half chicken, rosemary potatoes, grilled greens, and pan jus",
        },
        {
          name: "Braised short rib",
          price: "£19.50",
          description: "Slow braised beef, celeriac mash, roast shallots, and red wine glaze",
        },
        {
          name: "Wild mushroom tagliatelle",
          price: "£16.00",
          description: "Fresh pasta, brown butter, garlic, parsley, and pecorino",
        },
        {
          name: "Harissa cauliflower steak",
          price: "£15.50",
          description: "Roasted cauliflower, chickpeas, yoghurt, herbs, and toasted seeds",
        },
        {
          name: "Market fish special",
          price: "£18.50",
          description: "Seasonal fish, fennel, citrus, and olive oil potatoes",
        },
        {
          name: "House burger & fries",
          price: "£16.50",
          description: "Beef patty, house sauce, pickles, cheddar, and hand-cut chips",
        },
      ],
    },
    {
      id: "nasi-padang",
      label: "House signatures",
      variant: "priced" as const,
      items: [
        {
          name: "Chef's tasting plate",
          price: "£24.00",
          description: "Three sample dishes, seasonal garnish, and a side chosen by the kitchen",
        },
        {
          name: "Weekend roast feast",
          price: "£27.00",
          description: "Roast meat, potatoes, greens, gravy, and a rotating pudding add-on",
        },
        {
          name: "Market fish supper",
          price: "£23.00",
          description: "Daily fish, warm salad, lemon butter, and a glass-ready presentation",
        },
      ],
    },
    {
      id: "packed-lunch",
      label: "Early evening set",
      subtitle: "Useful for pre-theatre menus, weekday offers, or seasonal set menus",
      variant: "priced" as const,
      items: [
        { name: "Two courses", price: "£24.00" },
        { name: "Three courses", price: "£30.00" },
        { name: "Add a house spritz", price: "£7.50" },
      ],
    },
    {
      id: "dessert",
      label: "Desserts",
      variant: "priced" as const,
      items: [
        {
          name: "Olive oil cake",
          price: "£7.50",
          description: "Citrus syrup, creme fraiche, and toasted pistachio",
        },
        {
          name: "Dark chocolate tart",
          price: "£8.00",
          description: "Salted caramel, cocoa crumb, and whipped cream",
        },
        {
          name: "Poached pear",
          price: "£7.00",
          description: "Vanilla mascarpone, walnut crumb, and winter syrup",
        },
        {
          name: "Affogato",
          price: "£6.50",
          description: "Vanilla ice cream and a short espresso pour",
        },
      ],
    },
    {
      id: "sides",
      label: "Small plates",
      variant: "priced" as const,
      items: [
        {
          name: "Citrus olives",
          price: "£4.50",
          description: "Warm marinated olives with orange peel and thyme",
        },
        {
          name: "Crispy rosemary potatoes",
          price: "£5.50",
          description: "Roast new potatoes with garlic salt and aioli",
        },
        {
          name: "Burrata with tomatoes",
          price: "£9.50",
          description: "Tomato dressing, basil, black pepper, and toasted seeds",
        },
        {
          name: "Grilled greens",
          price: "£5.50",
          description: "Seasonal greens with lemon and brown butter crumbs",
        },
        {
          name: "House focaccia",
          price: "£4.50",
          description: "Warm focaccia with olive oil and whipped butter",
        },
        {
          name: "Fried polenta",
          price: "£7.50",
          description: "Crisp polenta chips with parmesan and herb mayo",
        },
        {
          name: "Seasonal crudo",
          price: "£11.00",
          description: "Thin sliced fish, cucumber, chilli oil, and herbs",
        },
        {
          name: "Roast carrots & whipped feta",
          price: "£7.00",
          description: "Sweet carrots, whipped feta, hazelnut crumb, and dill",
        },
      ],
    },
    {
      id: "drinks",
      label: "Drinks",
      variant: "drinks" as const,
      groups: [
        {
          title: "Coffee & tea",
          items: [
            { name: "Espresso", hot: "£2.70", iced: null },
            { name: "Americano", hot: "£3.00", iced: "£3.20" },
            { name: "Flat white", hot: "£3.40", iced: null },
            { name: "Latte", hot: "£3.50", iced: "£3.80" },
            { name: "Loose leaf tea", hot: "£3.20", iced: null },
          ],
        },
        {
          title: "House coolers",
          items: [
            { name: "Citrus tonic", hot: null, iced: "£4.50" },
            { name: "Berry soda", hot: null, iced: "£4.80" },
            { name: "Ginger lemonade", hot: null, iced: "£4.50" },
          ],
        },
        {
          title: "Zero-proof serves",
          items: [
            { name: "Garden spritz", hot: null, iced: "£6.50" },
            { name: "Spiced apple fizz", hot: null, iced: "£6.00" },
            { name: "Pink grapefruit highball", hot: null, iced: "£6.50" },
          ],
        },
      ],
    },
  ],
};
