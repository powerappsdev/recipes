// Add a recipe by copying an object in this list. Each ID must be unique.
const RECIPES = [
  {
    id: "sweet-potato-casserole",
    title: "Sweet Potato Casserole",
    category: "Side dishes",
    note: "A family holiday dinner favorite.",
    details: ["350°F oven", "1½-quart baking dish", "30–35 min baking"],
    ingredients: [
      "3 pounds sweet potatoes",
      "½ cup butter or margarine",
      "½ cup firmly packed brown sugar",
      "¼ cup sugar",
      "2 teaspoons vanilla extract",
      "½ teaspoon ground cinnamon",
      "½ teaspoon ground nutmeg (optional)",
      "Marshmallows"
    ],
    directions: [
      "Scrub the sweet potatoes and cook, covered, in boiling water for 40–50 minutes, or until fork-tender.",
      "Drain and rinse under cold water to stop the cooking process; drain on paper towels.",
      "Peel when cool enough to handle and mash with the butter. Beat in the brown sugar, sugar, vanilla, cinnamon, and nutmeg (if using) with an electric mixer or by hand.",
      "Spread in a shallow, greased 1½-quart baking dish. Bake in a preheated 350°F oven for 20 minutes.",
      "Cover with marshmallows; bake 10–15 additional minutes, or until the marshmallows are melted and lightly browned."
    ]
  },
  {
    id: "green-bean-casserole",
    title: "French's Green Bean Casserole",
    category: "Side dishes",
    note: "The classic holiday side dish, from the French's Crispy Fried Onions package.",
    details: ["5 min prep", "35 min cooking", "350°F oven", "1½-quart baking dish"],
    ingredients: [
      "1 can (10½ oz.) Campbell's Condensed Cream of Mushroom Soup",
      "¾ cup milk",
      "⅛ teaspoon McCormick Pure Ground Black Pepper",
      "4 cups cooked cut green beans (fresh, frozen, or canned)",
      "1⅓ cups French's Crispy Fried Onions, divided"
    ],
    directions: [
      "Combine the soup, milk, and black pepper in a 1½-quart baking dish. Stir in the green beans and ⅔ cup of the crispy fried onions.",
      "Bake at 350°F for 30 minutes, or until hot. Stir.",
      "Sprinkle the remaining ⅔ cup of crispy fried onions over the casserole. Bake for another 5 minutes, or until the onions are golden brown."
    ]
  },
  {
    id: "mac-and-jeezy",
    title: "Mac and Jeezy",
    category: "Side dishes",
    note: "Baked macaroni and cheese with cottage cheese, sharp cheddar, and sour cream.",
    details: ["4 servings", "350°F oven (180°C)", "2-quart baking dish", "45 min baking"],
    ingredients: [
      "8 oz. elbow macaroni (1 package)",
      "2 cups cream-style or small-curd cottage cheese",
      "2 cups shredded sharp cheddar cheese, plus extra for topping",
      "8 oz. sour cream (1 carton)",
      "1 egg, lightly beaten",
      "1 teaspoon salt",
      "1 tablespoon coconut oil",
      "Paprika, to garnish"
    ],
    directions: [
      "Cook the macaroni until al dente, following the package instructions. Drain and rinse with cold water.",
      "Preheat the oven to 350°F (180°C).",
      "Mix the cottage cheese, cheddar, sour cream, egg, and salt in a bowl. Fold in the macaroni.",
      "Grease a 2-quart (2-liter) casserole dish with the coconut oil.",
      "Transfer the mixture to the casserole dish and add a topping of extra cheddar and paprika.",
      "Bake for 45 minutes."
    ]
  },
  {
    id: "lucy-buffetts-oyster-dressing",
    title: "Lucy Buffett’s Oyster Dressing",
    category: "Side dishes",
    note: "Cornbread and toasted bread dressing with Gulf oysters, fresh herbs, and a touch of hot sauce.",
    details: ["8–10 servings", "1 hour 15 minutes", "350°F oven", "9 × 13-inch baking dish"],
    ingredients: [
      "12 tablespoons (1½ sticks) unsalted butter, divided, plus more for baking dish",
      "1 (8-inch-square) baked and cooled cornbread, preferably on the sweet side",
      "15 slices white or wheat bread, toasted and cooled",
      "½ large white onion, finely chopped",
      "2 celery ribs, finely chopped",
      "½ large green bell pepper, finely chopped",
      "½ cup chicken broth, plus more as needed",
      "2 dozen freshly shucked or jarred oysters, preferably Gulf oysters, drained and coarsely chopped (reserve the oyster liquor)",
      "¼ cup freshly squeezed lemon juice",
      "1 tablespoon hot sauce, preferably Crystal",
      "¼ cup fresh flat-leaf parsley, finely chopped",
      "1 tablespoon fresh sage, finely chopped, or 1 teaspoon ground sage",
      "1½ teaspoons truffle salt or sea salt",
      "½ teaspoon ground white pepper"
    ],
    directions: [
      "Preheat the oven to 350°F. Butter a 9 × 13-inch baking dish.",
      "Crumble the cornbread into a large bowl. Tear the toasted white or wheat bread into very small pieces and toss with the cornbread.",
      "Melt 8 tablespoons of butter in a large sauté pan over medium heat. Add the onion, celery, and bell pepper; sauté for 3 minutes, stirring occasionally. Cover and cook, stirring occasionally, until the vegetables are almost translucent, 5–6 minutes. Uncover, add the broth, and scrape up any browned bits from the pan while cooking for 2–3 minutes. Cook for 1 more minute, remove from heat, and stir into the bread mixture.",
      "In a medium bowl, combine the oysters, lemon juice, hot sauce, parsley, sage, salt, and white pepper. Stir well into the bread mixture. If the dressing seems too dry, add a little reserved oyster liquor and up to ½ cup more chicken broth; the mixture should be very moist.",
      "Pour the dressing into the buttered baking dish. Cut the remaining 4 tablespoons of butter into small pieces and scatter them over the dressing. Bake for 40–45 minutes, until the top and sides are browned."
    ]
  }
];
