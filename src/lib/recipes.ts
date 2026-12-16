export interface Recipe {
  name: string;
  category: string; // "Quick" | "Regional Classics" | "Vegetarian Crowds"
  time: string;
  timeMinutes: number;
  difficulty: "Easy" | "Medium" | "Advanced";
  image: string;
  desc: string;
  ingredients: { name: string; baseQty: number; unit: string }[];
  steps: string[];
}

export const recipesData: Recipe[] = [
  {
    name: "Classic Punjabi Butter Chicken",
    category: "Regional Classics",
    time: "45 min",
    timeMinutes: 45,
    difficulty: "Medium",
    image: "/images/dish-butter-chicken.png",
    desc: "Creamy, velvet-smooth tomato-based curry with tender tandoori chicken — a Punjab masterpiece.",
    ingredients: [
      { name: "Chicken Thighs (g)", baseQty: 500, unit: "g" },
      { name: "Kashmiri Chili Powder (tbsp)", baseQty: 1.5, unit: "tbsp" },
      { name: "Garam Masala Blend (tbsp)", baseQty: 1.2, unit: "tbsp" },
      { name: "Heavy Cream (ml)", baseQty: 100, unit: "ml" },
      { name: "Kasuri Methi / Fenugreek (tbsp)", baseQty: 1, unit: "tbsp" },
      { name: "Butter (g)", baseQty: 50, unit: "g" },
    ],
    steps: [
      "Marinate chicken in Greek yoghurt, Kashmiri chili, ginger-garlic paste, and lemon juice for 4 hours.",
      "Sear chicken pieces on high heat until lightly charred, then set aside.",
      "Simmer canned tomatoes, cashews, and butter, then blend into a silky sauce.",
      "Add chicken back into the gravy with cream, honey, and crushed Kasuri Methi.",
    ],
  },
  {
    name: "Hyderabadi Dum Biryani",
    category: "Regional Classics",
    time: "90 min",
    timeMinutes: 90,
    difficulty: "Advanced",
    image: "/images/dish-biryani.png",
    desc: "Fragrant, long-grain basmati rice layered with spiced marinated meat and Kashmiri Saffron, slow-cooked under seal.",
    ingredients: [
      { name: "Basmati Rice (g)", baseQty: 400, unit: "g" },
      { name: "Lamb or Chicken (g)", baseQty: 500, unit: "g" },
      { name: "Shahi Biryani Masala (tbsp)", baseQty: 2.5, unit: "tbsp" },
      { name: "Saffron Threads (pinch)", baseQty: 1, unit: "pinch" },
      { name: "Fried Onions (cups)", baseQty: 1.5, unit: "cups" },
      { name: "Ghee (tbsp)", baseQty: 3, unit: "tbsp" },
    ],
    steps: [
      "Parboil Basmati rice with whole green cardamom, cloves, and bay leaves until 70% cooked.",
      "Marinate meat in thick curd, biryani masala, green chilies, and mint leaves.",
      "Layer the marinated meat at the bottom of a heavy pot, then cover with parboiled rice.",
      "Drizzle saffron-infused milk and ghee, seal the lid with wheat dough, and slow-cook (Dum) for 40 minutes.",
    ],
  },
  {
    name: "Smoky Tandoori Paneer Tikka",
    category: "Vegetarian Crowds",
    time: "25 min",
    timeMinutes: 25,
    difficulty: "Easy",
    image: "/images/dish-paneer-tikka.png",
    desc: "Grilled, smoky cottage cheese chunks marinated in spiced Greek yoghurt, bell peppers, and onion petals.",
    ingredients: [
      { name: "Paneer / Cottage Cheese (g)", baseQty: 400, unit: "g" },
      { name: "Greek Yoghurt (ml)", baseQty: 150, unit: "ml" },
      { name: "Tikkan Masala Rub (tbsp)", baseQty: 2, unit: "tbsp" },
      { name: "Chaat Masala (tsp)", baseQty: 1, unit: "tsp" },
      { name: "Mustard Oil (tbsp)", baseQty: 1.5, unit: "tbsp" },
      { name: "Bell Peppers & Onions (g)", baseQty: 200, unit: "g" },
    ],
    steps: [
      "Whisk Greek yoghurt with mustard oil, tandoori masala, salt, and ginger-garlic paste.",
      "Toss cubed paneer, peppers, and onions in the marinade; chill for 45 minutes.",
      "Skew and grill at 220°C (425°F) for 15 minutes until edges are charred.",
      "Sprinkle Chaat Masala and fresh coriander; serve immediately with mint chutney.",
    ],
  },
  {
    name: "Kerala Black Pepper Prawn Roast",
    category: "Quick",
    time: "25 min",
    timeMinutes: 25,
    difficulty: "Easy",
    image: "/images/products/pepper.svg", // Ingredient illustration until recipe photography is available
    desc: "A hot, dry curry of wild prawns tossed with cracked black pepper, curry leaves, and toasted coconut flakes.",
    ingredients: [
      { name: "Prawns, cleaned (g)", baseQty: 400, unit: "g" },
      { name: "Crushed Black Pepper (tsp)", baseQty: 2, unit: "tsp" },
      { name: "Mustard Seeds (tsp)", baseQty: 1, unit: "tsp" },
      { name: "Fennel Seeds (tsp)", baseQty: 0.5, unit: "tsp" },
      { name: "Fresh Curry Leaves (pcs)", baseQty: 15, unit: "pcs" },
      { name: "Coconut Slices (tbsp)", baseQty: 2, unit: "tbsp" },
    ],
    steps: [
      "Temperate mustard seeds, fennel seeds, and curry leaves in hot coconut oil.",
      "Add sliced shallots and ginger-garlic paste; saute until caramel brown.",
      "Toss prawns with turmeric and chili powder; saute for 4 minutes.",
      "Finish with freshly cracked black pepper and toasted coconut flakes.",
    ],
  },
  {
    name: "Cardamom Ginger Coffee", category: "Quick", time: "15 min", timeMinutes: 15, difficulty: "Easy",
    image: "/images/products/ginger-coffee.svg",
    desc: "A warming coffee with ginger, fragrant cardamom and a little jaggery. Adjust the cups to suit your table.",
    ingredients: [
      { name: "Water", baseQty: 800, unit: "ml" },
      { name: "Ground coffee", baseQty: 4, unit: "tsp" },
      { name: "Fresh ginger, crushed", baseQty: 20, unit: "g" },
      { name: "Cardamom pods, lightly crushed", baseQty: 4, unit: "pods" },
      { name: "Jaggery, or to taste", baseQty: 40, unit: "g" },
    ],
    steps: ["Bring the water, crushed ginger and cardamom to a gentle simmer in a saucepan.", "Simmer for 5 minutes to infuse the spices. Stir in the ground coffee and take off the heat.", "Steep for 3 minutes, then strain through a fine coffee filter into a heatproof jug.", "Stir in the jaggery to taste and divide between cups. Serve warm."],
  },
];

