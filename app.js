(() => {
  const STORAGE_KEYS = {
    recipes: 'mise_recipes_v4',
    pantry: 'mise_pantry_v4',
    settings: 'mise_settings_v4'
  };

  const ICONS = {
    home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>',
    book: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    pantry: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h12l1 4H5l1-4Z"/><path d="M5 6h14v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6Z"/><path d="M9 11h6"/></svg>',
    spark: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/></svg>',
    search: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    settings: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
    camera: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    paste: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>',
    upload: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    heart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    heartFill: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
    play: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    rotate: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    ext: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    sun: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>'
  };

  function cleanRecipeTitle(rawTitle, fallback = 'Imported Recipe') {
    const cleaned = String(rawTitle || '')
      .replace(/\(.*?\)/g, '')
      .replace(/\b(easy|best|authentic|homemade|quick|simple|style|recipe|pantry-friendly|high-concentration|full-spice|butter-bloomed|mom-style|charred|velvety|crispy|spicy|cheesy|creamy|loaded|fluffy|rich|ultimate)\b/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
    return cleaned || fallback;
  }

  function makeRecipe(data) {
    const snapshot = {
      title: data.title,
      cuisine: data.cuisine,
      category: data.category,
      prepMin: data.prepMin,
      cookMin: data.cookMin,
      servings: data.servings,
      description: data.description,
      ingredients: JSON.parse(JSON.stringify(data.ingredients)),
      steps: JSON.parse(JSON.stringify(data.steps))
    };
    return {
      ...data,
      isModified: false,
      lastEditSummary: '',
      createdAt: data.createdAt || Date.now(),
      original: snapshot
    };
  }

  const STARTER_RECIPES = [
    makeRecipe({
      id: 'rec-tandoori',
      title: 'Tandoori Chicken Thighs',
      cuisine: 'Indian',
      category: 'Dinner',
      prepMin: 20,
      cookMin: 22,
      servings: 3,
      favorite: true,
      sourceUrl: 'https://www.youtube.com/watch?v=example-tandoori',
      imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=1000&q=80',
      description: 'Smoky, deeply spiced boneless thighs in a single-bowl yogurt marinade, pan-seared and finished with a high-heat char.',
      ingredients: [
        { qty: 575, unit: 'g', item: 'boneless skinless chicken thighs', note: 'trimmed & scored' },
        { qty: 120, unit: 'g', item: 'thick Greek yogurt', note: 'plain, full-fat' },
        { qty: 1.5, unit: 'tbsp', item: 'Kashmiri red chili powder', note: 'for deep color' },
        { qty: 1.5, unit: 'tbsp', item: 'ginger paste', note: '' },
        { qty: 1.5, unit: 'tbsp', item: 'minced garlic', note: '' },
        { qty: 1.5, unit: 'tsp', item: 'toasted cumin seeds', note: 'coarsely crushed' },
        { qty: 1.5, unit: 'tsp', item: 'garam masala', note: '' },
        { qty: 2, unit: 'tbsp', item: 'mustard or neutral oil', note: 'plus 1 tbsp for pan' },
        { qty: 1.5, unit: 'tbsp', item: 'fresh lemon juice', note: '' },
        { qty: 1.25, unit: 'tsp', item: 'kosher salt', note: '' }
      ],
      steps: [
        { text: 'Pat chicken thighs dry and cut 2 shallow slashes across each piece so the marinade penetrates quickly.', timerMin: 0 },
        { text: 'Whisk yogurt, Kashmiri chili, ginger paste, minced garlic, crushed cumin, garam masala, oil, lemon juice, and salt into a thick, glossy paste. Coat chicken thoroughly and rest at least 30 minutes.', timerMin: 30 },
        { text: 'Heat a wide heavy sauté pan over medium-high until shimmering. Lay thighs smooth-side down in a single layer and sear undisturbed until deeply blistered.', timerMin: 6 },
        { text: 'Flip and cook until caramelized on the second side and internal temperature reaches 170°F (77°C), basting with any pan juices.', timerMin: 6 },
        { text: 'Rest 4 minutes off heat, squeeze fresh lime over the top, and serve warm with sliced red onion.', timerMin: 4 }
      ]
    }),
    makeRecipe({
      id: 'rec-rajma',
      title: 'Rajma Masala',
      cuisine: 'Indian',
      category: 'Comfort',
      prepMin: 15,
      cookMin: 35,
      servings: 4,
      favorite: true,
      sourceUrl: 'https://www.youtube.com/watch?v=example-rajma',
      imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80',
      description: 'Glossy, rich red kidney bean curry built on deeply caramelized onions, ripe tomatoes, and warm whole spices in a 3L pressure cooker.',
      ingredients: [
        { qty: 250, unit: 'g', item: 'dried red kidney beans (rajma)', note: 'soaked overnight' },
        { qty: 2, unit: 'tbsp', item: 'ghee', note: 'plus 1 tsp to finish' },
        { qty: 2, unit: 'whole', item: 'yellow onions', note: 'finely minced' },
        { qty: 3, unit: 'whole', item: 'ripe Roma tomatoes', note: 'pureed smooth' },
        { qty: 1.5, unit: 'tbsp', item: 'ginger-garlic paste', note: '' },
        { qty: 1, unit: 'tsp', item: 'whole cumin seeds', note: '' },
        { qty: 2, unit: 'tsp', item: 'Kashmiri red chili powder', note: '' },
        { qty: 2, unit: 'tsp', item: 'ground coriander', note: '' },
        { qty: 0.5, unit: 'tsp', item: 'turmeric powder', note: '' },
        { qty: 1, unit: 'tsp', item: 'garam masala', note: '' },
        { qty: 1.5, unit: 'tsp', item: 'salt', note: 'to taste' }
      ],
      steps: [
        { text: 'Heat ghee in a pressure cooker over medium heat. Bloom cumin seeds for 20 seconds, then add minced onions with a pinch of salt and sauté until deep golden brown.', timerMin: 10 },
        { text: 'Stir in ginger-garlic paste and cook 1 minute until raw aroma disappears. Pour in tomato puree, chili powder, coriander, and turmeric. Cook until the masala thickens and glossy ghee separates at the edges.', timerMin: 8 },
        { text: 'Add drained soaked rajma and 750 ml fresh water. Lock lid and pressure cook on high for 18 minutes, then let pressure release naturally.', timerMin: 18 },
        { text: 'Lightly mash 2 ladles of beans against the pot wall to thicken the gravy into a velvety glaze. Stir in garam masala and finishing ghee, then simmer uncovered 4 minutes.', timerMin: 4 }
      ]
    }),
    makeRecipe({
      id: 'rec-gnocchi',
      title: 'Brown Butter Gnocchi',
      cuisine: 'Italian',
      category: 'Weeknight',
      prepMin: 5,
      cookMin: 14,
      servings: 2,
      favorite: false,
      sourceUrl: 'https://www.youtube.com/watch?v=example-gnocchi',
      imageUrl: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=80',
      description: 'Pan-crisped potato gnocchi tossed in nutty toasted butter, fried sage leaves, lemon zest, and aged Parmigiano-Reggiano.',
      ingredients: [
        { qty: 400, unit: 'g', item: 'fresh potato gnocchi', note: '' },
        { qty: 45, unit: 'g', item: 'unsalted butter', note: 'cubed' },
        { qty: 12, unit: 'leaves', item: 'fresh sage', note: 'patted dry' },
        { qty: 2, unit: 'cloves', item: 'garlic', note: 'thinly sliced' },
        { qty: 40, unit: 'g', item: 'Parmigiano-Reggiano', note: 'finely grated' },
        { qty: 1, unit: 'tsp', item: 'lemon zest', note: 'plus a squeeze of juice' },
        { qty: 0.5, unit: 'tsp', item: 'cracked black pepper', note: '' }
      ],
      steps: [
        { text: 'Heat a wide skillet over medium-high with 1 tbsp butter. Add gnocchi straight from the package (no boiling) and sear undisturbed until golden-crisp on the bottom.', timerMin: 4 },
        { text: 'Reduce heat to medium, add remaining butter, sage leaves, and sliced garlic. Swirl constantly until butter foams, turns amber, and smells deeply nutty.', timerMin: 3 },
        { text: 'Remove from heat, add 3 tbsp splash of warm water to emulsify, then fold in Parmigiano, lemon zest, and black pepper. Serve immediately.', timerMin: 0 }
      ]
    }),
    makeRecipe({
      id: 'rec-salmon',
      title: 'Honey-Chili Salmon Bowl',
      cuisine: 'Asian Fusion',
      category: 'High Protein',
      prepMin: 10,
      cookMin: 12,
      servings: 2,
      favorite: false,
      sourceUrl: 'https://www.youtube.com/watch?v=example-salmon',
      imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=80',
      description: 'Caramelized salmon cubes over steamed jasmine rice with crisp cucumber, avocado, and a bright soy-chili glaze.',
      ingredients: [
        { qty: 400, unit: 'g', item: 'salmon fillet', note: 'skinless, 1-inch cubes' },
        { qty: 2, unit: 'tbsp', item: 'low-sodium soy sauce', note: '' },
        { qty: 1.5, unit: 'tbsp', item: 'honey', note: '' },
        { qty: 1, unit: 'tbsp', item: 'sriracha or chili crisp', note: '' },
        { qty: 1, unit: 'tbsp', item: 'rice vinegar', note: '' },
        { qty: 200, unit: 'g', item: 'steamed jasmine rice', note: 'warm' },
        { qty: 1, unit: 'whole', item: 'Persian cucumber', note: 'thinly sliced' }
      ],
      steps: [
        { text: 'Whisk soy sauce, honey, chili crisp, and rice vinegar in a small bowl.', timerMin: 0 },
        { text: 'Pat salmon cubes very dry, season lightly with salt, and sear in a hot lightly oiled skillet until golden crust forms on two sides.', timerMin: 5 },
        { text: 'Lower heat, pour glaze over salmon, and toss 60 seconds until sticky and glossy. Serve over warm rice with crisp cucumber.', timerMin: 1 }
      ]
    })
  ];

  const NOTEBOOK_RECIPES = [
    makeRecipe({
      id: 'nb-hyderabadi-chicken',
      title: 'Hyderabadi Chicken',
      cuisine: 'Indian',
      category: 'Dinner',
      prepMin: 20,
      cookMin: 40,
      servings: 4,
      favorite: true,
      sourceUrl: 'https://gemini.google.com/notebook/933e52a7-8386-41f6-b1b5-6f88554e5410',
      imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1000&q=80',
      description: 'Deeply spiced bone-in chicken thighs simmered on true LOW in a rich 30-cashew, 20-almond, and birista gravy with a ¾-cup water buffer to prevent scorching.',
      ingredients: [
        { qty: 959, unit: 'g', item: 'bone-in chicken thighs', note: 'patted dry, 2–3 deep slashes to bone' },
        { qty: 30, unit: 'whole', item: 'cashews', note: 'for nut paste' },
        { qty: 20, unit: 'whole', item: 'almonds', note: 'for nut paste' },
        { qty: 6, unit: 'tbsp', item: 'desiccated coconut', note: 'for nut paste' },
        { qty: 7, unit: 'tbsp', item: 'water', note: '6–8 tbsp for smooth nut paste' },
        { qty: 4, unit: 'whole', item: 'fried onions (birista)', note: 'crushed' },
        { qty: 2, unit: 'tbsp', item: 'ginger-garlic paste', note: '' },
        { qty: 4, unit: 'tbsp', item: 'curd / yogurt', note: '¼ cup' },
        { qty: 2, unit: 'whole', item: 'medium tomatoes', note: 'pureed smooth' },
        { qty: 4, unit: 'tbsp', item: 'Kashmiri chilli powder', note: '3.5–4 tbsp' },
        { qty: 2, unit: 'tbsp', item: 'garam masala', note: '' },
        { qty: 2, unit: 'tsp', item: 'coriander powder', note: '' },
        { qty: 2, unit: 'tsp', item: 'black pepper powder', note: '' },
        { qty: 1, unit: 'tsp', item: 'turmeric powder', note: '' },
        { qty: 3, unit: 'whole', item: 'green chillies', note: '3–4, slit' },
        { qty: 1, unit: 'whole', item: 'lime', note: 'juiced' },
        { qty: 1.5, unit: 'tbsp', item: 'dark soya sauce', note: '' },
        { qty: 2, unit: 'tbsp', item: 'red chilli sauce', note: '' },
        { qty: 2, unit: 'tbsp', item: 'green chilli sauce', note: '' },
        { qty: 1.75, unit: 'tsp', item: 'salt', note: '1.5–2 tsp, adjust to taste' },
        { qty: 0.25, unit: 'cup', item: 'chopped fresh mint and coriander', note: 'plus extra coriander to finish' },
        { qty: 2, unit: 'tsp', item: 'oil', note: 'for cooking base' },
        { qty: 2, unit: 'tbsp', item: 'ghee', note: '1.5–2 tbsp' },
        { qty: 2, unit: 'sprigs', item: 'curry leaves', note: 'optional' },
        { qty: 180, unit: 'ml', item: 'warm water', note: '¾ cup buffer for Phase 3' },
        { qty: 4.5, unit: 'tbsp', item: 'fresh cream', note: '4–5 tbsp to finish' }
      ],
      steps: [
        { text: 'Phase 1 (Nut Paste): Blend 30 cashews, 20 almonds, 6 tbsp desiccated coconut, and 6–8 tbsp water until it forms a completely smooth, thick white paste. Set aside.', timerMin: 0 },
        { text: 'Phase 2 (Marinate): Pat 959g bone-in chicken thighs dry and cut 2–3 deep slashes down toward the bone. Mix thoroughly with the nut paste, crushed birista, ginger-garlic paste, curd, tomato puree, all spices, slit green chillies, lime juice, soya/chilli sauces, salt, and mint-coriander. Cover and refrigerate at least 2 hours (or overnight).', timerMin: 120 },
        { text: 'Phase 3 (Cook Base with Water Buffer): Heat 2 tsp oil and 1.5–2 tbsp ghee in a wide thick-bottom pot over medium heat. Sizzle 2 sprigs curry leaves for 10 seconds. Add chicken, all marinade, and ¾ cup (180 ml) warm water. Sauté continuously 4–5 minutes on medium heat to integrate and bloom spices.', timerMin: 5 },
        { text: 'Cover tightly, drop burner to true LOW (lowest flame), and simmer gently for 30–35 minutes. Visual Cue: Uncover and scrape flat across the bottom every 3–4 minutes with a flat spatula so the dense nut paste never catches.', timerMin: 32 },
        { text: 'Phase 4 (Finish): Verify meat near the bone yields effortlessly. Raise heat to medium for 2–3 minutes stirring continuously until a thick sheen of ghee/oil bubbles and separates at the edges. Stir in 4–5 tbsp fresh cream and extra coriander, turn off heat, and rest covered 3 minutes.', timerMin: 3 }
      ]
    }),
    makeRecipe({
      id: 'nb-rajma-15x',
      title: 'Pressure Cooker Rajma',
      cuisine: 'Indian',
      category: 'Comfort',
      prepMin: 15,
      cookMin: 35,
      servings: 4,
      favorite: true,
      sourceUrl: 'https://gemini.google.com/notebook/933e52a7-8386-41f6-b1b5-6f88554e5410',
      imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80',
      description: 'High-concentration 3L pressure-cooker rajma with 1.5x scaled masalas, 2 tsp salt, zero kasuri methi, split ghee timing, and a 2+4 whistle cycle.',
      ingredients: [
        { qty: 1, unit: 'cup', item: 'dry red kidney beans (rajma)', note: 'quick-soaked 1.5–2 hrs, keep starchy water' },
        { qty: 1, unit: 'whole', item: 'large onion', note: 'finely chopped' },
        { qty: 1.5, unit: 'tbsp', item: 'ginger-garlic paste', note: '' },
        { qty: 3, unit: 'whole', item: 'medium tomatoes', note: '2–3, blended smooth without water' },
        { qty: 2, unit: 'tbsp', item: 'desi ghee (for masala base)', note: 'added with onions' },
        { qty: 1, unit: 'tbsp', item: 'desi ghee (finishing)', note: 'added right before sealing cooker' },
        { qty: 2, unit: 'tsp', item: 'salt', note: 'locked at 2 tsp' },
        { qty: 1.5, unit: 'tsp', item: 'Kashmiri red chili powder', note: '1.5x scaled' },
        { qty: 1.5, unit: 'tsp', item: 'coriander powder', note: '1.5x scaled' },
        { qty: 0.75, unit: 'tsp', item: 'turmeric powder', note: '1.5x scaled' },
        { qty: 1.5, unit: 'tsp', item: 'garam masala', note: '1.5x scaled' },
        { qty: 1.5, unit: 'tsp', item: 'chicken masala', note: '1.5x scaled' },
        { qty: 1, unit: 'pinch', item: 'hing (asafoetida)', note: 'tiny pinch' },
        { qty: 1, unit: 'tbsp', item: 'chopped fresh coriander', note: 'added right before sealing so it melts in' }
      ],
      steps: [
        { text: 'Soak & Prep: Rinse 1 cup dry rajma, bring to a 2-minute rolling boil with a pinch of salt, turn off heat, cover, and soak 1.5–2 hours (keep the starchy soaking liquid). Blend 2–3 medium tomatoes completely smooth without adding water.', timerMin: 90 },
        { text: 'Build Masala Base: Heat 2 tbsp desi ghee in your 3L pressure cooker over medium heat. Add a tiny pinch of hing, chopped onion, and 1.5 tbsp ginger-garlic paste. Sauté continuously until onions turn deep, rich golden-brown.', timerMin: 8 },
        { text: 'Cook Puree & Bloom Spices: Pour in tomato puree and cook down until moisture evaporates and ghee separates at the edges. Lower heat and stir in 2 tsp salt, 1.5 tsp Kashmiri chili, 1.5 tsp coriander, 0.75 tsp turmeric, 1.5 tsp garam masala, and 1.5 tsp chicken masala. Sauté 1 minute until glossy and aromatic.', timerMin: 6 },
        { text: 'Load Cooker: Dump soaked rajma along with its starchy soaking liquid into the cooker. Add fresh water until liquid sits exactly 1.5 inches above the beans (~2–2.5 cups total). Toss in chopped fresh coriander and the remaining 1 tbsp desi ghee right before sealing tightly.', timerMin: 0 },
        { text: 'Pressure Whistle Cycle: Cook on medium heat for 2 whistles, then immediately drop burner to medium-low for 4 more whistles (6 total whistles). Turn off heat and let pressure release naturally.', timerMin: 18 },
        { text: 'Thicken & Rest: Test a bean (should squish buttery-smooth). Mash 10–15% of beans against the pot wall with the back of a ladle, simmer uncovered 5 minutes, then turn off heat and rest 20 minutes loosely covered before serving over steamed basmati rice.', timerMin: 20 }
      ]
    }),
    makeRecipe({
      id: 'nb-cholay',
      title: 'Lahori Cholay',
      cuisine: 'Indian / Pakistani',
      category: 'Dinner',
      prepMin: 15,
      cookMin: 25,
      servings: 4,
      favorite: true,
      sourceUrl: 'https://gemini.google.com/notebook/933e52a7-8386-41f6-b1b5-6f88554e5410',
      imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80',
      description: 'Thick, clinging Lahori chickpea curry built on freshly ground whole-spice cholay masala, blended chickpea paste thickener, emulsified yogurt, and chicken powder.',
      ingredients: [
        { qty: 500, unit: 'g', item: 'boiled chickpeas', note: 'or 3 cans, plus ½ cup reserved to blend into paste' },
        { qty: 1, unit: 'whole', item: 'large onion', note: 'finely chopped' },
        { qty: 1.5, unit: 'tbsp', item: 'ginger-garlic paste', note: '' },
        { qty: 4, unit: 'tbsp', item: 'desi ghee or oil', note: '¼ cup' },
        { qty: 1.5, unit: 'tsp', item: 'salt', note: '' },
        { qty: 1, unit: 'tsp', item: 'turmeric powder', note: '' },
        { qty: 1.5, unit: 'tsp', item: 'Kashmiri red chili powder', note: '' },
        { qty: 4, unit: 'whole', item: 'green cardamoms', note: '3–4' },
        { qty: 1, unit: 'tbsp', item: 'cumin seeds', note: 'for Cholay Masala' },
        { qty: 1, unit: 'tbsp', item: 'coriander seeds', note: 'for Cholay Masala' },
        { qty: 1, unit: 'tbsp', item: 'black peppercorns', note: 'for Cholay Masala' },
        { qty: 1, unit: 'whole', item: 'black cardamom', note: 'for Cholay Masala' },
        { qty: 5, unit: 'whole', item: 'cloves', note: '5–6, for Cholay Masala' },
        { qty: 1, unit: 'whole', item: 'cinnamon stick', note: 'for Cholay Masala' },
        { qty: 1, unit: 'whole', item: 'star anise', note: 'for Cholay Masala' },
        { qty: 0.5, unit: 'cup', item: 'beaten yogurt', note: 'whisked smooth' },
        { qty: 1.5, unit: 'tsp', item: 'chicken powder', note: '' },
        { qty: 2, unit: 'whole', item: 'green chilies', note: 'chopped, with fresh coriander & lemon for garnish' }
      ],
      steps: [
        { text: 'Phase 1 (Grind Cholay Masala): Grind cumin seeds, coriander seeds, black peppercorns, black cardamom, cloves, cinnamon stick, and star anise in a dry spice grinder into a completely fine, aromatic dark brown powder. Set aside.', timerMin: 0 },
        { text: 'Phase 2 (Build Masala Base): Heat ¼ cup ghee/oil in a heavy pan over medium heat. Sauté the large chopped onion, then stir in 1.5 tbsp ginger-garlic paste and green cardamoms until deeply golden-brown and raw garlic smell vanishes.', timerMin: 8 },
        { text: 'Lower heat slightly, add 1.5 tsp salt, 1 tsp turmeric, 1.5 tsp Kashmiri red chili, and your ground Cholay masala. Immediately splash 1 tbsp water to prevent scorching and sauté 1 minute until glossy and oil shimmers at edges.', timerMin: 1 },
        { text: 'Phase 3 (Thicken): Blend ½ cup boiled chickpeas with a splash of water into a smooth paste. Pour into the pan and stir continuously for 2–3 minutes until it forms a thick, velvety paste base.', timerMin: 3 },
        { text: 'Phase 4 (Yogurt & Chickpeas): Add remaining whole chickpeas and mix. Drop heat to medium-low, then mix in ½ cup whisked yogurt and 1.5 tsp chicken powder thoroughly so dairy emulsifies without curdling.', timerMin: 2 },
        { text: 'Phase 5 (Simmer & Finish): Gradually add boiling water to reach a thick, slightly runny gravy. Cover and simmer on medium-low 10–15 minutes until oil bubbles and separates clearly at the edges. Garnish with green chilies, coriander, and fresh lemon juice.', timerMin: 12 }
      ]
    }),
    makeRecipe({
      id: 'nb-egg-ghee-roast',
      title: 'Egg Ghee Roast',
      cuisine: 'South Indian',
      category: 'High Protein',
      prepMin: 10,
      cookMin: 15,
      servings: 2,
      favorite: true,
      sourceUrl: 'https://gemini.google.com/notebook/933e52a7-8386-41f6-b1b5-6f88554e5410',
      imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=80',
      description: 'Protein-packed scramble of 3 whole eggs + 3 egg whites folded into a vibrant, glossy cashew-Kashmiri chilli-tomato ghee roast masala.',
      ingredients: [
        { qty: 3, unit: 'whole', item: 'whole eggs', note: 'whisked with egg whites & 0.5 tsp salt' },
        { qty: 3, unit: 'whole', item: 'egg whites', note: '' },
        { qty: 10, unit: 'whole', item: 'cashews', note: 'for paste' },
        { qty: 1, unit: 'tbsp', item: 'tomato paste', note: 'for paste' },
        { qty: 1, unit: 'tbsp', item: 'ginger-garlic paste', note: 'or 1 tsp garlic powder' },
        { qty: 50, unit: 'ml', item: 'water', note: 'for blending paste' },
        { qty: 1.5, unit: 'tsp', item: 'Kashmiri chilli powder', note: '' },
        { qty: 1.5, unit: 'tsp', item: 'ground coriander', note: '' },
        { qty: 1, unit: 'tsp', item: 'ground fennel', note: '' },
        { qty: 0.5, unit: 'tsp', item: 'ground cumin', note: '' },
        { qty: 0.5, unit: 'tsp', item: 'ground black pepper', note: '' },
        { qty: 0.25, unit: 'tsp', item: 'ground cinnamon', note: '' },
        { qty: 1, unit: 'pinch', item: 'ground cloves & ground fenugreek', note: 'tiny pinch each' },
        { qty: 1, unit: 'tsp', item: 'oil', note: 'for scrambling eggs' },
        { qty: 2, unit: 'tbsp', item: 'ghee', note: '1–2 tbsp for roast base' },
        { qty: 0.5, unit: 'tsp', item: 'cumin seeds', note: '' },
        { qty: 1, unit: 'whole', item: 'medium onion', note: 'finely chopped' },
        { qty: 1, unit: 'tsp', item: 'salt', note: '0.5 tsp for eggs + 0.5 tsp for onions' },
        { qty: 0.5, unit: 'handful', item: 'curry leaves', note: '' },
        { qty: 200, unit: 'ml', item: 'water', note: 'for simmering masala' },
        { qty: 1, unit: 'tbsp', item: 'fresh lemon juice', note: 'to finish' }
      ],
      steps: [
        { text: 'Phase 1 (Blend Paste): Combine 10 cashews, 1 tbsp tomato paste, 1 tbsp ginger-garlic paste (or 1 tsp garlic powder), 50 ml water, 1.5 tsp Kashmiri chilli, 1.5 tsp coriander, 1 tsp fennel, 0.5 tsp cumin, 0.5 tsp black pepper, 0.25 tsp cinnamon, and tiny pinches of cloves & fenugreek. Blend into a completely smooth, vibrant red paste.', timerMin: 0 },
        { text: 'Phase 2 (Scramble Eggs): Whisk 3 whole eggs, 3 egg whites, and 0.5 tsp salt. Heat 1 tsp oil over medium heat, scramble eggs to your liking, transfer to a plate, and wipe pan.', timerMin: 3 },
        { text: 'Phase 3 (Ghee Roast Base): Melt 1–2 tbsp ghee over medium heat. Add 0.5 tsp cumin seeds, 1 medium finely chopped onion, 0.5 tsp salt, and ½ handful curry leaves. Sauté continuously until onions turn deep, rich golden-brown.', timerMin: 6 },
        { text: 'Phase 4 (Simmer & Coat): Pour in the red paste and 200 ml water, mix thoroughly, cover, and simmer on medium-low until thickened and ghee bubbles and separates at the edges. Toss in scrambled eggs to coat fully, kill heat, and finish with fresh lemon juice.', timerMin: 7 }
      ]
    }),
    makeRecipe({
      id: 'nb-spicy-maggi',
      title: 'Maggi Masala',
      cuisine: 'Indian Street Food',
      category: 'Quick Meal',
      prepMin: 2,
      cookMin: 6,
      servings: 1,
      favorite: false,
      sourceUrl: 'https://gemini.google.com/notebook/933e52a7-8386-41f6-b1b5-6f88554e5410',
      imageUrl: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=1000&q=80',
      description: 'Full-strength spicy masala Maggi with red chilli, garam masala, chicken masala, and turmeric bloomed directly in hot butter before building the broth.',
      ingredients: [
        { qty: 1, unit: 'pack', item: 'Maggi noodles + tastemaker packet', note: '' },
        { qty: 1.25, unit: 'cup', item: 'water', note: '1 cup + ¼ cup' },
        { qty: 1, unit: 'knob', item: 'butter', note: 'plus optional half-knob to finish' },
        { qty: 0.5, unit: 'tsp', item: 'red chilli powder', note: 'full strength' },
        { qty: 0.5, unit: 'tsp', item: 'garam masala', note: 'full strength' },
        { qty: 0.5, unit: 'tsp', item: 'chicken masala', note: 'full strength' },
        { qty: 0.25, unit: 'tsp', item: 'turmeric powder', note: '' }
      ],
      steps: [
        { text: 'Bloom Spices: Melt 1 knob of butter in a pan over medium heat. Add 0.5 tsp each of red chilli powder, garam masala, and chicken masala plus 0.25 tsp turmeric. Let sizzle in the butter for 30 seconds to release their oils.', timerMin: 1 },
        { text: 'Build Broth: Pour in 1.25 cups water and empty the Maggi tastemaker packet into the pan, stirring well as it comes to a rolling boil.', timerMin: 2 },
        { text: 'Cook Noodles: Drop in the noodles and cook over medium heat until the broth reaches your preferred water consistency, stirring occasionally so starches coat the noodles.', timerMin: 3 }
      ]
    })
  ];

  const STARTER_PANTRY = [
    { id: 'p1', name: 'Boneless Chicken Thighs', category: 'Proteins', qty: '600g', inStock: true },
    { id: 'p2', name: 'Greek Yogurt (Plain)', category: 'Dairy & Fresh', qty: '1 tub', inStock: true },
    { id: 'p3', name: 'Kashmiri Red Chili Powder', category: 'Spices', qty: 'Full jar', inStock: true },
    { id: 'p4', name: 'Whole Cumin Seeds', category: 'Spices', qty: 'Full jar', inStock: true },
    { id: 'p5', name: 'Ginger Paste & Minced Garlic', category: 'Dairy & Fresh', qty: '2 jars', inStock: true },
    { id: 'p6', name: 'Aged Basmati Rice', category: 'Staples', qty: '2 kg', inStock: true },
    { id: 'p7', name: 'Dried Red Kidney Beans', category: 'Staples', qty: '500g', inStock: true },
    { id: 'p8', name: 'Ghee', category: 'Staples', qty: '1 jar', inStock: true }
  ];

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  // Application State (preserved seamlessly across fold/unfold resizes)
  const state = {
    recipes: loadJSON(STORAGE_KEYS.recipes, STARTER_RECIPES),
    pantry: loadJSON(STORAGE_KEYS.pantry, STARTER_PANTRY),
    settings: loadJSON(STORAGE_KEYS.settings, {
      theme: 'light',
      geminiApiKey: '',
      defaultUnits: 'metric'
    }),
    tab: 'home', // home | recipes | pantry | chef
    activeRecipeId: null,
    selectedListRecipeId: null,
    searchQuery: '',
    showSearch: false,
    categoryFilter: 'All',
    unitMode: 'metric', // metric | us
    servingOverrides: {}, // { [recipeId]: number }
    checkedIngs: {}, // { [recipeId]: { [idx]: boolean } }
    importInput: '',
    isImporting: false,
    assistantInput: '',
    assistantBusy: false,
    ephemeralReply: null, // { recipeId, text } — NEVER saved to localStorage
    chefInput: '',
    chefReply: '',
    chefBusy: false,
    cookingMode: false,
    cookStepIdx: 0,
    wakeLockActive: false,
    wakeLockSentinel: null,
    timers: [], // { id, label, remainingSec, running }
    modal: null, // null | 'settings' | 'paste' | 'original' | 'addPantry'
    toast: null,
    deferredInstallPrompt: null
  };

  // Auto-merge Gemini Notebook recipes into local storage (non-destructive)
  (() => {
    const existingIds = new Set(state.recipes.map((r) => r.id));
    const missing = NOTEBOOK_RECIPES.filter((r) => !existingIds.has(r.id));
    if (missing.length) {
      state.recipes = [...missing, ...state.recipes];
      saveJSON(STORAGE_KEYS.recipes, state.recipes);
    }
  })();

  if (!state.selectedListRecipeId && state.recipes.length) {
    state.selectedListRecipeId = state.recipes[0].id;
  }
  state.unitMode = state.settings.defaultUnits || 'metric';

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.settings.theme || 'light');
    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', state.settings.theme === 'dark' ? '#171915' : '#F6F3ED');
  }
  applyTheme();

  function isUnfolded() {
    return window.innerWidth >= 600 ||
      (window.matchMedia && window.matchMedia('(horizontal-viewport-segments: 2)').matches);
  }

  // Re-render ONLY when folding/unfolding crosses the layout breakpoint
  // (Ignores Android soft-keyboard height changes so inputs never lose focus)
  let lastUnfolded = isUnfolded();
  let resizeRaf = null;
  window.addEventListener('resize', () => {
    const nextUnfolded = isUnfolded();
    if (nextUnfolded === lastUnfolded) return;
    lastUnfolded = nextUnfolded;
    if (resizeRaf) cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => render());
  });

  // PWA Install Prompt capture
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    render();
  });

  // Timer Tick Loop + Web Audio Chime
  function playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + i * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.16 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.16);
        osc.stop(ctx.currentTime + i * 0.16 + 0.5);
      });
    } catch {}
  }

  setInterval(() => {
    let changed = false;
    state.timers.forEach((t) => {
      if (t.running && t.remainingSec > 0) {
        t.remainingSec -= 1;
        changed = true;
        if (t.remainingSec === 0) {
          t.running = false;
          playChime();
          showToast(`Timer done: ${t.label}`);
        }
      }
    });
    if (changed) renderTimersOnly();
  }, 1000);

  function startTimer(minutes, label) {
    const id = 't-' + Date.now();
    state.timers.push({ id, label: label || `${minutes}m timer`, remainingSec: Math.round(minutes * 60), running: true });
    showToast(`Started ${minutes} min timer`);
    render();
  }

  function formatSec(s) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? '0' : ''}${r}`;
  }

  function renderTimersOnly() {
    document.querySelectorAll('[data-timer-id]').forEach((el) => {
      const t = state.timers.find((x) => x.id === el.dataset.timerId);
      if (t) {
        const span = el.querySelector('.timer-clock');
        if (span) span.textContent = formatSec(t.remainingSec);
      }
    });
  }

  // Wake Lock
  async function toggleWakeLock() {
    try {
      if (state.wakeLockActive && state.wakeLockSentinel) {
        await state.wakeLockSentinel.release();
        state.wakeLockSentinel = null;
        state.wakeLockActive = false;
      } else if ('wakeLock' in navigator) {
        state.wakeLockSentinel = await navigator.wakeLock.request('screen');
        state.wakeLockActive = true;
        state.wakeLockSentinel.addEventListener('release', () => {
          state.wakeLockActive = false;
          render();
        });
      } else {
        showToast('Screen Awake is supported in Chrome on Android');
      }
    } catch {
      showToast('Could not enable Screen Awake');
    }
    render();
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message, actionLabel, onAction) {
    state.toast = { message, actionLabel, onAction };
    renderToast();
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      state.toast = null;
      renderToast();
    }, 4200);
  }

  function renderToast() {
    const root = document.getElementById('toast-root');
    if (!state.toast) {
      root.innerHTML = '';
      return;
    }
    root.innerHTML = `
      <div class="toast">
        <span>${escapeHtml(state.toast.message)}</span>
        ${state.toast.actionLabel ? `<button id="toast-action-btn">${escapeHtml(state.toast.actionLabel)}</button>` : ''}
      </div>
    `;
    if (state.toast.actionLabel) {
      document.getElementById('toast-action-btn').onclick = () => {
        const fn = state.toast.onAction;
        state.toast = null;
        renderToast();
        if (fn) fn();
      };
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&')
      .replace(/</g, '<')
      .replace(/>/g, '>')
      .replace(/"/g, '"');
  }

  // Unit & Quantity Scaling
  function formatQty(qty, unit, scale) {
    if (qty === null || qty === undefined || isNaN(qty)) return { qtyStr: '', unitStr: unit || '' };
    let val = qty * scale;
    let u = (unit || '').toLowerCase();

    if (state.unitMode === 'us') {
      if (u === 'g') {
        if (val >= 450) { val = val / 453.592; u = 'lb'; }
        else { val = val / 28.3495; u = 'oz'; }
      } else if (u === 'ml') {
        val = val / 236.588; u = 'cup';
      }
    }

    const rounded = val >= 10 ? Math.round(val) : Math.round(val * 4) / 4;
    const str = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/\.?0+$/, '');
    return { qtyStr: str, unitStr: u };
  }

  // Gemini API Helper (Gemini 4 Hydrogen)
  async function callGemini({ parts, jsonMode = false }) {
    const key = (state.settings.geminiApiKey || '').trim();
    if (!key) return null;
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=${encodeURIComponent(key)}`;
    const body = {
      contents: [{ role: 'user', parts }],
      generationConfig: jsonMode ? { responseMimeType: 'application/json' } : {}
    };

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Gemini API error (${res.status}): ${errText.slice(0, 140)}`);
    }
    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const text = rawText.replace(/^```json\s*|\s*```$/g, '').trim();
    return jsonMode ? JSON.parse(text) : text;
  }

  async function fetchDishPhoto(recipeTitle, cuisine = '') {
    const cleanTitle = cleanRecipeTitle(recipeTitle, '');
    const words = cleanTitle
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 2 && !['with', 'and', 'the', 'for', 'dish', 'bowl', 'fusion'].includes(w));

    const corePair = words.length >= 2 ? words.slice(-2).join(' ') : '';
    const lastWord = words.length ? words[words.length - 1] : '';

    const searchTerms = [
      cleanTitle,
      corePair,
      lastWord,
      `${corePair || cleanTitle} ${cuisine}`.trim(),
      cuisine
    ]
      .map((s) => (s || '').trim())
      .filter((s, idx, arr) => s && arr.indexOf(s) === idx);

    for (const term of searchTerms) {
      try {
        const apiUrl =
          `https://en.wikipedia.org/w/api.php?action=query&generator=search` +
          `&gsrsearch=${encodeURIComponent(term)}&gsrlimit=6` +
          `&prop=pageimages&pithumbsize=900&format=json&origin=*`;

        const res = await fetch(apiUrl);
        if (!res.ok) continue;
        const data = await res.json();
        const pages = Object.values(data?.query?.pages || {}).sort((a, b) => a.index - b.index);

        const matchWithImage = pages.find(
          (p) => p?.thumbnail?.source && !/logo|icon|flag|map|diagram|svg|coat_of_arms/i.test(p.thumbnail.source)
        );
        if (matchWithImage) {
          return matchWithImage.thumbnail.source;
        }
      } catch (e) {
        // Ignore network hiccup and try next search term
      }
    }

    const haystack = `${cleanTitle} ${cuisine}`.toLowerCase();

    const PHOTO_BANK = [
      {
        re: /\b(maggi|instant noodles|noodles|noodle|ramen|udon|soba|lo mein|chow mein|hakka|pad thai|pho|vermicelli|seviyan)\b/,
        url: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=1000&q=80'
      },
      {
        re: /\b(macaroni|pasta|spaghetti|penne|fettuccine|linguine|rigatoni|macaroni|alfredo|carbonara|bolognese|lasagna|gnocchi|ravioli)\b/,
        url: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=80'
      },
      {
        re: /\b(egg|eggs|egg roast|anda|bhurji|omelet|omelette|frittata|shakshuka|poached|scrambled|deviled)\b/,
        url: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=80'
      },
      {
        re: /\b(tandoori|tikka|seekh|kebab|kebabs|boti|malai tikka|reshmi|grill|grilled|charred)\b/,
        url: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=1000&q=80'
      },
      {
        re: /\b(butter chicken|murgh makhani|hyderabadi chicken|chicken curry|chicken masala|korma|chettinad|rogan josh|vindaloo|kadai|karahi|handi|dhaba|chicken)\b/,
        url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1000&q=80'
      },
      {
        re: /\b(rajma|kidney bean|kidney beans|chole|chana|cholay|chickpea|chickpeas|garbanzo|dal|daal|dhal|lentil|lentils|moong|masoor|toor|arhar|urad|lobia|black eyed peas|stew)\b/,
        url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80'
      },
      {
        re: /\b(biryani|briyani|pulao|pilaf|jeera rice|fried rice|khichdi|risotto|paella|rice)\b/,
        url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80'
      },
      {
        re: /\b(salmon|fish|tuna|cod|tilapia|shrimp|prawns|prawn|seafood|crab|scallops|mussels)\b/,
        url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=80'
      },
      {
        re: /\b(paneer|palak paneer|matar paneer|shahi paneer|saag|aloo gobi|aloo|potato|potatoes|baingan|eggplant|bhindi|okra|sabzi|subzi|curry|masala)\b/,
        url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80'
      },
      {
        re: /\b(naan|roti|chapati|paratha|parantha|kulcha|puri|poori|bhatura|dosa|idli|bread|flatbread|taco|burrito|wrap|sandwich)\b/,
        url: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1000&q=80'
      },
      {
        re: /\b(soup|broth|bisque|chowder|stew|chili|chilli)\b/,
        url: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1000&q=80'
      },
      {
        re: /\b(salad|bowl|poke|grain|quinoa|avocado|greens)\b/,
        url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80'
      },
      {
        re: /\b(cake|brownie|cookie|cookies|pie|tart|pudding|kheer|gulab jamun|halwa|ice cream|dessert|sweet|chocolate)\b/,
        url: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1000&q=80'
      }
    ];

    const matched = PHOTO_BANK.find((entry) => entry.re.test(haystack));
    if (matched) return matched.url;

    return 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80';
  }

  // Import Recipe (YouTube URL / Recipe Link / Raw Text / Scanned Photo)
  async function importRecipe({ rawInput, imageBase64, mimeType }) {
    if (!rawInput && !imageBase64) return;
    state.isImporting = true;
    render();

    const isYouTube = rawInput && /(youtube\.com|youtu\.be)/i.test(rawInput);
    const schemaHint = `Return strictly valid JSON matching:
{
  "title": "short clean dish name only (2-4 words, e.g., 'Maggi Masala', 'Butter Chicken', 'Paneer Tikka' — no hype words, cooking methods, or parentheticals)",
  "cuisine": "string",
  "category": "Dinner | Lunch | Breakfast | Comfort | High Protein | Dessert",
  "prepMin": number,
  "cookMin": number,
  "servings": number,
  "description": "1-2 concise warm editorial sentences",
  "ingredients": [{ "qty": number, "unit": "g|ml|tbsp|tsp|cup|whole|cloves|leaves|pinch", "item": "string", "note": "string" }],
  "steps": [{ "text": "clear step instruction", "timerMin": number }]
}
Translate to clear English if the source is in another language. Use metric weights (g, ml) where practical.`;

    try {
      let parsed = null;
      if (state.settings.geminiApiKey) {
        const parts = [];
        if (imageBase64) {
          parts.push({ inlineData: { mimeType: mimeType || 'image/jpeg', data: imageBase64 } });
          parts.push({ text: `Extract this recipe from the image cleanly. ${schemaHint}` });
        } else if (isYouTube) {
          parts.push({ fileData: { fileUri: rawInput.trim() } });
          parts.push({ text: `Extract and translate the complete recipe from this YouTube cooking video (check spoken instructions and any on-screen measurements). ${schemaHint}` });
        } else {
          parts.push({ text: `Extract and structure the complete recipe from the following link or text:\n\n${rawInput}\n\n${schemaHint}` });
        }
        parsed = await callGemini({ parts, jsonMode: true });
      } else {
        // Smart offline/demo fallback when no API key is configured yet
        parsed = fallbackParseRecipe(rawInput || 'Scanned Kitchen Recipe');
        showToast('Saved with local parser — add your free Gemini key in Settings for live video AI');
      }

      const title = cleanRecipeTitle(parsed.title, 'Imported Recipe');
      const cuisine = parsed.cuisine || 'Home Cooking';
      const dishImageUrl = await fetchDishPhoto(title, cuisine);

      const newRec = makeRecipe({
        id: 'rec-' + Date.now(),
        title,
        cuisine,
        category: parsed.category || 'Dinner',
        prepMin: Number(parsed.prepMin) || 15,
        cookMin: Number(parsed.cookMin) || 25,
        servings: Number(parsed.servings) || 2,
        favorite: false,
        sourceUrl: /^https?:\/\//i.test((rawInput || '').trim()) ? rawInput.trim() : '',
        imageUrl: dishImageUrl,
        description: parsed.description || 'Imported into your Mise kitchen library.',
        ingredients: Array.isArray(parsed.ingredients) && parsed.ingredients.length ? parsed.ingredients : [{ qty: 1, unit: 'whole', item: 'See source notes', note: '' }],
        steps: Array.isArray(parsed.steps) && parsed.steps.length ? parsed.steps : [{ text: 'Follow imported preparation instructions.', timerMin: 0 }]
      });

      state.recipes.unshift(newRec);
      saveJSON(STORAGE_KEYS.recipes, state.recipes);
      state.importInput = '';
      state.activeRecipeId = newRec.id;
      state.selectedListRecipeId = newRec.id;
      state.ephemeralReply = null;
      if (state.settings.geminiApiKey) showToast(`Imported "${newRec.title}"`);
    } catch (err) {
      showToast(err.message || 'Import failed — check your Gemini API key in Settings');
    } finally {
      state.isImporting = false;
      render();
    }
  }

  function fallbackParseRecipe(text) {
    const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
    const isUrl = /^https?:\/\//i.test(text.trim());
    if (isUrl) {
      return {
        title: text.includes('youtu') ? 'Video Recipe' : 'Web Recipe',
        cuisine: 'Home Kitchen',
        category: 'Dinner',
        prepMin: 15,
        cookMin: 20,
        servings: 2,
        description: 'Add your free Gemini API key in Settings to extract full ingredients, translations, and steps directly from YouTube videos and links.',
        ingredients: [
          { qty: 500, unit: 'g', item: 'main protein or vegetables', note: 'prepped' },
          { qty: 2, unit: 'tbsp', item: 'olive oil or ghee', note: '' },
          { qty: 2, unit: 'tsp', item: 'house spice blend', note: '' }
        ],
        steps: [
          { text: 'Add your Gemini API key in Settings (top-right gear) and re-import this link for full automatic video transcription and translation.', timerMin: 0 },
          { text: 'In the meantime, try modifying this recipe with the Mise Assistant below.', timerMin: 10 }
        ]
      };
    }
    const title = cleanRecipeTitle(lines[0]?.slice(0, 60), 'Pasted Recipe');
    const ingredients = [];
    const steps = [];
    lines.slice(1).forEach((line) => {
      const m = line.match(/^(\d+(?:\.\d+)?)\s*([a-zA-Z]+)?\s+(.+)$/);
      if (m && line.length < 75) {
        ingredients.push({ qty: parseFloat(m[1]), unit: m[2] || 'whole', item: m[3], note: '' });
      } else {
        steps.push({ text: line.replace(/^\d+[\.\)]\s*/, ''), timerMin: 0 });
      }
    });
    return {
      title,
      cuisine: 'Home Kitchen',
      category: 'Dinner',
      prepMin: 10,
      cookMin: 20,
      servings: 2,
      description: 'Imported from pasted recipe text.',
      ingredients: ingredients.length ? ingredients : [{ qty: 1, unit: 'batch', item: 'Ingredients from notes', note: '' }],
      steps: steps.length ? steps : [{ text: text, timerMin: 0 }]
    };
  }

  // In-Place AI Recipe Assistant (Direct Update + Save OR Ephemeral Q&A)
  async function runRecipeAssistant(recipeId, promptText) {
    const rec = state.recipes.find((r) => r.id === recipeId);
    if (!rec || !promptText.trim()) return;
    state.assistantBusy = true;
    state.assistantInput = '';
    render();

    try {
      let result = null;
      if (state.settings.geminiApiKey) {
        const prompt = `You are Mise, a refined personal culinary assistant.
Current recipe JSON:
${JSON.stringify({
  title: rec.title,
  servings: rec.servings,
  prepMin: rec.prepMin,
  cookMin: rec.cookMin,
  description: rec.description,
  ingredients: rec.ingredients,
  steps: rec.steps
})}

User request: "${promptText}"

Decide whether the user is asking a QUESTION (mode: "answer") or requesting a MODIFICATION to the recipe (mode: "update").
Return strictly valid JSON:
{
  "mode": "update" | "answer",
  "reply": "1-2 concise helpful sentences explaining the answer or summarizing what changed",
  "updatedRecipe": { // include ONLY if mode === "update"
    "title": "string",
    "servings": number,
    "prepMin": number,
    "cookMin": number,
    "description": "string",
    "ingredients": [{ "qty": number, "unit": "string", "item": "string", "note": "string" }],
    "steps": [{ "text": "string", "timerMin": number }]
  }
}`;
        result = await callGemini({ parts: [{ text: prompt }], jsonMode: true });
      } else {
        result = localAssistantFallback(rec, promptText);
      }

      if (result.mode === 'update' && result.updatedRecipe) {
        const prevSnapshot = JSON.parse(JSON.stringify(rec));
        Object.assign(rec, {
          title: cleanRecipeTitle(result.updatedRecipe.title, rec.title),
          servings: Number(result.updatedRecipe.servings) || rec.servings,
          prepMin: Number(result.updatedRecipe.prepMin) || rec.prepMin,
          cookMin: Number(result.updatedRecipe.cookMin) || rec.cookMin,
          description: result.updatedRecipe.description || rec.description,
          ingredients: result.updatedRecipe.ingredients || rec.ingredients,
          steps: result.updatedRecipe.steps || rec.steps,
          isModified: true,
          lastEditSummary: result.reply || promptText
        });
        delete state.servingOverrides[rec.id];
        state.ephemeralReply = null;
        saveJSON(STORAGE_KEYS.recipes, state.recipes);
        showToast('Recipe updated & saved', 'Undo', () => {
          const idx = state.recipes.findIndex((x) => x.id === rec.id);
          if (idx >= 0) {
            state.recipes[idx] = prevSnapshot;
            saveJSON(STORAGE_KEYS.recipes, state.recipes);
            render();
          }
        });
      } else {
        state.ephemeralReply = { recipeId: rec.id, text: result.reply || 'Done.' };
      }
    } catch (err) {
      showToast(err.message || 'Assistant error');
    } finally {
      state.assistantBusy = false;
      render();
    }
  }

  function localAssistantFallback(rec, text) {
    const q = text.toLowerCase();
    if (q.includes('?') || q.startsWith('how ') || q.startsWith('can i ') || q.startsWith('what ')) {
      return {
        mode: 'answer',
        reply: `For ${rec.title}, keep heat steady and season in layers. (Add your free Gemini API key in Settings for tailored live culinary answers.)`
      };
    }
    const updated = JSON.parse(JSON.stringify(rec));
    let summary = `Adapted for: "${text}"`;

    const gramMatch = q.match(/(\d+)\s*g/);
    if (gramMatch && updated.ingredients[0]?.qty) {
      const targetG = parseFloat(gramMatch[1]);
      const factor = targetG / updated.ingredients[0].qty;
      updated.ingredients = updated.ingredients.map((ing) => ({
        ...ing,
        qty: ing.qty ? Math.round(ing.qty * factor * 10) / 10 : ing.qty
      }));
      summary = `Scaled entire recipe proportionally to ${targetG}g ${updated.ingredients[0].item}.`;
    } else if (q.includes('2 people') || q.includes('for two')) {
      const factor = 2 / (updated.servings || 2);
      updated.servings = 2;
      updated.ingredients = updated.ingredients.map((ing) => ({
        ...ing,
        qty: ing.qty ? Math.round(ing.qty * factor * 10) / 10 : ing.qty
      }));
      summary = 'Scaled ingredient quantities for 2 servings.';
    } else if (q.includes('healthier') || q.includes('cream') || q.includes('protein')) {
      updated.ingredients.push({ qty: 60, unit: 'g', item: 'plain Greek yogurt (high-protein swap)', note: 'stirred in off heat' });
      summary = 'Lightened the recipe and boosted protein with a Greek yogurt swap.';
    } else if (q.includes('stovetop') || q.includes('no oven')) {
      updated.steps.push({ text: 'Stovetop adaptation: sear in a covered heavy skillet over medium heat until cooked through, then uncover for 2 minutes to caramelize.', timerMin: 4 });
      summary = 'Adapted method for a single stovetop skillet (no oven needed).';
    }
    return { mode: 'update', reply: summary, updatedRecipe: updated };
  }

  function revertToOriginal(recipeId) {
    const rec = state.recipes.find((r) => r.id === recipeId);
    if (!rec || !rec.original) return;
    const prev = JSON.parse(JSON.stringify(rec));
    Object.assign(rec, JSON.parse(JSON.stringify(rec.original)), {
      isModified: false,
      lastEditSummary: ''
    });
    delete state.servingOverrides[rec.id];
    saveJSON(STORAGE_KEYS.recipes, state.recipes);
    showToast('Reverted to original recipe', 'Undo', () => {
      const idx = state.recipes.findIndex((x) => x.id === recipeId);
      if (idx >= 0) {
        state.recipes[idx] = prev;
        saveJSON(STORAGE_KEYS.recipes, state.recipes);
        render();
      }
    });
    render();
  }

  // AI Chef Tab (Pantry-aware)
  async function runAiChef(promptText) {
    if (!promptText.trim()) return;
    state.chefBusy = true;
    state.chefInput = '';
    render();
    const inStock = state.pantry.filter((p) => p.inStock).map((p) => `${p.name} (${p.qty})`).join(', ');
    const titles = state.recipes.map((r) => r.title).join(', ');
    try {
      if (state.settings.geminiApiKey) {
        const res = await callGemini({
          parts: [{
            text: `You are Mise, a warm, practical culinary advisor.
User's pantry on hand: ${inStock || 'Not listed'}.
Saved recipes: ${titles}.
User asks: "${promptText}"
Give a concise, concrete, execution-ready answer (under 140 words) with exact proportions or swaps.`
          }],
          jsonMode: false
        });
        state.chefReply = res;
      } else {
        state.chefReply = `With ${inStock || 'your current pantry'}, you can make Tandoori Chicken Thighs or Rajma Masala right away. Add your free Gemini API key in Settings for live pantry-aware coaching.`;
      }
    } catch (err) {
      state.chefReply = err.message || 'Could not reach Gemini API.';
    } finally {
      state.chefBusy = false;
      render();
    }
  }

  // Handle Android Share Sheet (?url= / ?text=)
  function checkShareTarget() {
    const params = new URLSearchParams(window.location.search);
    const shared = params.get('url') || params.get('text') || '';
    if (shared) {
      window.history.replaceState({}, '', window.location.pathname);
      state.importInput = shared;
      importRecipe({ rawInput: shared });
    }
  }

  // ==================== RENDERERS ====================
  function renderNavItems() {
    const items = [
      { id: 'home', label: 'Home', icon: ICONS.home },
      { id: 'recipes', label: 'Recipes', icon: ICONS.book },
      { id: 'pantry', label: 'Pantry', icon: ICONS.pantry },
      { id: 'chef', label: 'AI Chef', icon: ICONS.spark }
    ];
    return items.map((it) => `
      <button class="nav-item ${state.tab === it.id && !state.activeRecipeId ? 'active' : (state.tab === it.id ? 'active' : '')}" data-nav="${it.id}">
        ${it.icon}
        <span>${it.label}</span>
      </button>
    `).join('');
  }

  function renderRecipeCard(rec) {
    const total = (rec.prepMin || 0) + (rec.cookMin || 0);
    return `
      <div class="recipe-card" data-open-recipe="${rec.id}" role="button" tabindex="0">
        <div class="recipe-card-img-wrap">
          <img class="recipe-card-img" src="${escapeHtml(rec.imageUrl)}" alt="${escapeHtml(rec.title)}" loading="lazy" />
          <div class="card-badges">
            <span class="badge">${escapeHtml(rec.cuisine)}</span>
            ${rec.isModified ? '<span class="badge badge-edited">Edited</span>' : ''}
          </div>
          <button class="fav-float ${rec.favorite ? 'is-fav' : ''}" data-toggle-fav="${rec.id}" aria-label="Favorite">
            ${rec.favorite ? ICONS.heartFill : ICONS.heart}
          </button>
        </div>
        <div class="recipe-card-body">
          <div class="recipe-meta-line num">
            <span>${total} min</span>
            <span>·</span>
            <span>${rec.servings} servings</span>
            <span>·</span>
            <span>${escapeHtml(rec.category)}</span>
          </div>
          <h3 class="recipe-card-title">${escapeHtml(rec.title)}</h3>
          <p class="recipe-card-desc">${escapeHtml(rec.description)}</p>
        </div>
      </div>
    `;
  }

  function renderHome() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = q
      ? state.recipes.filter((r) =>
          r.title.toLowerCase().includes(q) ||
          r.cuisine.toLowerCase().includes(q) ||
          r.ingredients.some((i) => i.item.toLowerCase().includes(q))
        )
      : state.recipes;

    const favorites = filtered.filter((r) => r.favorite);

    return `
      <div class="container">
        ${state.showSearch ? `
          <div class="search-bar" style="margin-top:16px">
            ${ICONS.search}
            <input id="global-search-input" type="search" placeholder="Search recipes, cuisines, or ingredients..." value="${escapeHtml(state.searchQuery)}" />
            ${state.searchQuery ? `<button class="btn-ghost" id="clear-search-btn">Clear</button>` : ''}
          </div>
        ` : ''}

        <section class="hero-section">
          <div class="hero-eyebrow">Your Kitchen Companion</div>
          <h1 class="hero-title">What are we cooking today?</h1>

          <div class="import-card">
            <form id="import-form" class="import-row">
              <input
                id="import-url-input"
                class="import-input"
                type="text"
                placeholder="Paste a video or recipe link..."
                value="${escapeHtml(state.importInput)}"
                ${state.isImporting ? 'disabled' : ''}
              />
              <button class="btn-primary" type="submit" ${state.isImporting ? 'disabled' : ''}>
                ${state.isImporting ? 'Reading...' : 'Import'}
              </button>
            </form>
            <div class="quick-actions">
              <button class="quick-action-btn" id="act-scan">${ICONS.camera}<span>Scan recipe</span></button>
              <button class="quick-action-btn" id="act-paste">${ICONS.paste}<span>Paste recipe</span></button>
              <button class="quick-action-btn" id="act-upload">${ICONS.upload}<span>Upload doc</span></button>
            </div>
            <input type="file" id="scan-file-input" accept="image/*" capture="environment" hidden />
            <input type="file" id="doc-file-input" accept=".txt,.md,.json" hidden />
          </div>
        </section>

        ${favorites.length ? `
          <section class="section">
            <div class="section-header">
              <h2 class="section-title">Favorites</h2>
              <span class="recipe-meta-line">${favorites.length} saved</span>
            </div>
            <div class="recipe-grid">${favorites.map(renderRecipeCard).join('')}</div>
          </section>
        ` : ''}

        <section class="section">
          <div class="section-header">
            <h2 class="section-title">${q ? 'Search Results' : 'Recently Added'}</h2>
            <span class="recipe-meta-line">${filtered.length} recipes</span>
          </div>
          <div class="recipe-grid">
            ${filtered.length ? filtered.map(renderRecipeCard).join('') : `<p style="color:var(--text-muted)">No matching recipes yet. Paste a link above to import one.</p>`}
          </div>
        </section>
      </div>
    `;
  }

  function renderRecipeDetail(rec, { embedded = false } = {}) {
    if (!rec) return `<div class="container"><p style="color:var(--text-muted);padding:32px 0;">Select a recipe to view details.</p></div>`;
    const activeServings = state.servingOverrides[rec.id] || rec.servings || 2;
    const scale = activeServings / (rec.servings || 2);
    const checkedMap = state.checkedIngs[rec.id] || {};
    const reply = state.ephemeralReply && state.ephemeralReply.recipeId === rec.id ? state.ephemeralReply.text : '';

    return `
      <div class="${embedded ? '' : 'container'}" style="${embedded ? '' : 'padding-top:16px;'}">
        ${!embedded ? `
          <div style="margin-bottom:12px;">
            <button class="btn-ghost" id="back-from-detail">${ICONS.back}<span>Back</span></button>
          </div>
        ` : ''}

        <div class="detail-hero">
          <img src="${escapeHtml(rec.imageUrl)}" alt="${escapeHtml(rec.title)}" />
        </div>

        <div class="detail-header">
          <div class="recipe-meta-line">
            <span>${escapeHtml(rec.cuisine)}</span>
            <span>·</span>
            <span>${escapeHtml(rec.category)}</span>
            ${rec.isModified ? `<span>·</span><span style="color:var(--warm-amber);font-weight:600;">Edited</span>` : ''}
          </div>
          <h1 class="detail-title">${escapeHtml(rec.title)}</h1>
          <p style="margin:0;color:var(--text-muted);max-width:68ch;">${escapeHtml(rec.description)}</p>

          <div class="detail-stats num">
            <div class="detail-stat">Prep <strong>${rec.prepMin}m</strong></div>
            <div class="detail-stat">Cook <strong>${rec.cookMin}m</strong></div>
            <div class="detail-stat">Servings <strong>${activeServings}</strong></div>
            ${rec.sourceUrl ? `<a href="${escapeHtml(rec.sourceUrl)}" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:none;display:inline-flex;align-items:center;gap:4px;font-weight:500;">Original source ${ICONS.ext}</a>` : ''}
          </div>

          <div class="detail-actions">
            <button class="btn-primary" data-start-cook="${rec.id}">${ICONS.play}<span>Start Cooking</span></button>
            <button class="btn-secondary" data-focus-assistant="${rec.id}">${ICONS.spark}<span>Customize with AI</span></button>
            <button class="btn-secondary" data-toggle-fav="${rec.id}">
              ${rec.favorite ? ICONS.heartFill : ICONS.heart}
              <span>${rec.favorite ? 'Saved' : 'Favorite'}</span>
            </button>
          </div>
        </div>

        ${rec.isModified ? `
          <div class="edited-banner">
            <div class="edited-banner-text">
              <strong>Custom version saved:</strong> ${escapeHtml(rec.lastEditSummary)}
            </div>
            <div style="display:flex;gap:8px;">
              <button class="btn-secondary" data-view-original="${rec.id}">View Original</button>
              <button class="btn-secondary" data-revert-original="${rec.id}">${ICONS.rotate}<span>Revert</span></button>
            </div>
          </div>
        ` : ''}

        ${state.timers.length ? `
          <div class="timer-strip">
            ${state.timers.map((t) => `
              <div class="active-timer-chip num" data-timer-id="${t.id}">
                ${ICONS.clock}
                <span>${escapeHtml(t.label)}</span>
                <span class="timer-clock">${formatSec(t.remainingSec)}</span>
                <button data-remove-timer="${t.id}" style="color:inherit;opacity:0.8;margin-left:2px;">×</button>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="detail-columns">
          <div class="panel">
            <div class="panel-header">
              <h2 class="panel-title">Ingredients</h2>
              <div class="scaler-controls">
                <div class="stepper num">
                  <button data-step-servings="${rec.id}" data-delta="-1" aria-label="Decrease servings">−</button>
                  <span>${activeServings}</span>
                  <button data-step-servings="${rec.id}" data-delta="1" aria-label="Increase servings">+</button>
                </div>
                <button class="unit-toggle" id="toggle-units-btn">${state.unitMode === 'metric' ? 'Metric' : 'US'}</button>
              </div>
            </div>
            <ul class="ing-list">
              ${rec.ingredients.map((ing, idx) => {
                const { qtyStr, unitStr } = formatQty(ing.qty, ing.unit, scale);
                const checked = !!checkedMap[idx];
                return `
                  <li class="ing-item ${checked ? 'checked' : ''}" data-toggle-ing="${rec.id}" data-ing-idx="${idx}">
                    <span class="ing-check">${checked ? ICONS.check : ''}</span>
                    <span class="ing-text">
                      ${qtyStr ? `<span class="ing-qty num">${escapeHtml(qtyStr)} ${escapeHtml(unitStr)}</span>` : ''}
                      ${escapeHtml(ing.item)}
                      ${ing.note ? `<span class="ing-note"> — ${escapeHtml(ing.note)}</span>` : ''}
                    </span>
                  </li>
                `;
              }).join('')}
            </ul>
          </div>

          <div>
            <div class="panel">
              <div class="panel-header">
                <h2 class="panel-title">Method</h2>
                <span class="recipe-meta-line num">${rec.steps.length} steps</span>
              </div>
              <div class="step-list">
                ${rec.steps.map((st, idx) => `
                  <div class="step-item">
                    <div class="step-num num">${idx + 1}</div>
                    <div>
                      <p class="step-body">${escapeHtml(st.text)}</p>
                      ${st.timerMin > 0 ? `
                        <button class="timer-pill num" data-add-timer="${st.timerMin}" data-timer-label="Step ${idx + 1}">
                          ${ICONS.clock}<span>Start ${st.timerMin} min timer</span>
                        </button>
                      ` : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="assistant-box">
              <h2 class="panel-title">Mise Assistant</h2>
              <p class="assistant-sub">Ask a question or request a change — edits update and save this recipe directly while keeping the original intact.</p>
              <div class="prompt-chips">
                <button class="prompt-chip" data-quick-prompt="${rec.id}" data-prompt="I only have 575g chicken thighs">575g chicken</button>
                <button class="prompt-chip" data-quick-prompt="${rec.id}" data-prompt="Make this recipe for two people">Scale for 2</button>
                <button class="prompt-chip" data-quick-prompt="${rec.id}" data-prompt="Make it higher protein and lighter">Higher protein</button>
                <button class="prompt-chip" data-quick-prompt="${rec.id}" data-prompt="No oven — adapt for stovetop">Stovetop only</button>
              </div>
              <form id="assistant-form" data-recipe-id="${rec.id}" class="assistant-input-row">
                <input
                  id="assistant-input"
                  type="text"
                  placeholder="e.g., Swap heavy cream for Greek yogurt..."
                  value="${escapeHtml(state.assistantInput)}"
                  ${state.assistantBusy ? 'disabled' : ''}
                />
                <button class="btn-primary" type="submit" ${state.assistantBusy ? 'disabled' : ''}>
                  ${state.assistantBusy ? 'Updating...' : 'Apply'}
                </button>
              </form>
              ${reply ? `
                <div class="ephemeral-reply">
                  <div>${escapeHtml(reply)}</div>
                  <button id="dismiss-reply" style="color:var(--text-muted);flex-shrink:0;">${ICONS.close}</button>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderRecipesTab() {
    const categories = ['All', ...new Set(state.recipes.map((r) => r.category).filter(Boolean))];
    const list = state.categoryFilter === 'All'
      ? state.recipes
      : state.recipes.filter((r) => r.category === state.categoryFilter);

    const unfolded = isUnfolded();
    const selectedRec = list.find((r) => r.id === state.selectedListRecipeId) || list[0];

    return `
      <div class="container" style="padding-top:20px;">
        <div class="section-header">
          <h1 class="hero-title" style="margin:0;font-size:30px;">Your Recipes</h1>
          <span class="recipe-meta-line">${list.length} saved locally</span>
        </div>

        <div class="chip-row">
          ${categories.map((c) => `
            <button class="chip ${state.categoryFilter === c ? 'active' : ''}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>
          `).join('')}
        </div>

        ${unfolded ? `
          <div class="recipes-master-detail">
            <div class="master-list-pane">
              ${list.map((r) => `
                <button class="recipe-list-row ${selectedRec && selectedRec.id === r.id ? 'selected' : ''}" data-select-master="${r.id}">
                  <img class="recipe-list-thumb" src="${escapeHtml(r.imageUrl)}" alt="${escapeHtml(r.title)}" />
                  <div style="min-width:0;">
                    <div class="recipe-meta-line">${escapeHtml(r.cuisine)} · ${(r.prepMin || 0) + (r.cookMin || 0)}m</div>
                    <div class="serif" style="font-size:17px;font-weight:500;line-height:1.25;">${escapeHtml(r.title)}</div>
                  </div>
                </button>
              `).join('')}
            </div>
            <div>
              ${renderRecipeDetail(selectedRec, { embedded: true })}
            </div>
          </div>
        ` : `
          <div class="recipe-grid">
            ${list.map(renderRecipeCard).join('')}
          </div>
        `}
      </div>
    `;
  }

  function renderPantryTab() {
    const groups = {};
    state.pantry.forEach((p) => {
      if (!groups[p.category]) groups[p.category] = [];
      groups[p.category].push(p);
    });

    return `
      <div class="container" style="padding-top:20px;">
        <div class="section-header">
          <div>
            <h1 class="hero-title" style="margin:0;font-size:30px;">Pantry</h1>
            <p style="margin:4px 0 0;color:var(--text-muted);font-size:14px;">Saved on device — AI Chef uses what's in stock.</p>
          </div>
          <button class="btn-primary" id="open-add-pantry">+ Add Item</button>
        </div>

        <div class="pantry-grid" style="margin-top:18px;">
          ${Object.entries(groups).map(([cat, items]) => `
            <div class="panel">
              <h2 class="panel-title" style="margin-bottom:10px;">${escapeHtml(cat)}</h2>
              ${items.map((item) => `
                <div class="pantry-item">
                  <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" data-toggle-pantry="${item.id}">
                    <span class="ing-check" style="${item.inStock ? 'background:var(--accent);border-color:var(--accent);color:#F6F3ED;' : ''}">
                      ${item.inStock ? ICONS.check : ''}
                    </span>
                    <div>
                      <div style="font-weight:500;${!item.inStock ? 'text-decoration:line-through;color:var(--text-subtle);' : ''}">${escapeHtml(item.name)}</div>
                      <div style="font-size:12.5px;color:var(--text-muted);">${escapeHtml(item.qty)}</div>
                    </div>
                  </div>
                  <button class="btn-ghost" data-del-pantry="${item.id}" aria-label="Remove">${ICONS.close}</button>
                </div>
              `).join('')}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderChefTab() {
    const inStockCount = state.pantry.filter((p) => p.inStock).length;
    return `
      <div class="container" style="padding-top:20px;max-width:760px;">
        <div class="hero-eyebrow">Pantry-Aware Culinary Advisor</div>
        <h1 class="hero-title" style="font-size:32px;">Ask Mise Chef</h1>
        <p style="color:var(--text-muted);margin:-10px 0 18px;">${inStockCount} pantry items in stock · Answers are ephemeral and never clutter your saved library.</p>

        <div class="panel">
          <div class="prompt-chips">
            <button class="prompt-chip" data-chef-prompt="What can I cook tonight with my current pantry?">Cook from my pantry</button>
            <button class="prompt-chip" data-chef-prompt="Give me a 20-minute high-protein dinner idea">20-min high protein</button>
            <button class="prompt-chip" data-chef-prompt="I'm missing heavy cream, what's the best substitute for Indian gravies?">Cream substitute</button>
          </div>
          <form id="chef-form" class="assistant-input-row">
            <input id="chef-input" type="text" placeholder="Ask about pairings, substitutions, or tonight's dinner..." value="${escapeHtml(state.chefInput)}" ${state.chefBusy ? 'disabled' : ''} />
            <button class="btn-primary" type="submit" ${state.chefBusy ? 'disabled' : ''}>${state.chefBusy ? 'Thinking...' : 'Ask'}</button>
          </form>
          ${state.chefReply ? `
            <div class="ephemeral-reply" style="margin-top:16px;white-space:pre-wrap;">
              <div>${escapeHtml(state.chefReply)}</div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  function renderCookingMode(rec) {
    const step = rec.steps[state.cookStepIdx] || rec.steps[0];
    const activeServings = state.servingOverrides[rec.id] || rec.servings || 2;
    const scale = activeServings / (rec.servings || 2);
    const checkedMap = state.checkedIngs[rec.id] || {};

    return `
      <div class="cook-mode">
        <div class="cook-topbar">
          <button class="btn-ghost" id="exit-cook-mode">${ICONS.close}<span>Exit</span></button>
          <div class="serif" style="font-size:18px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(rec.title)}</div>
          <button class="btn-secondary" id="toggle-wakelock" style="${state.wakeLockActive ? 'background:var(--accent-soft);color:var(--accent);' : ''}">
            ${ICONS.sun}<span>${state.wakeLockActive ? 'Awake On' : 'Keep Awake'}</span>
          </button>
        </div>

        <div class="cook-body">
          <div class="cook-step-card">
            <div>
              <div class="recipe-meta-line num" style="margin-bottom:12px;">
                <span>STEP ${state.cookStepIdx + 1} OF ${rec.steps.length}</span>
              </div>
              <p class="cook-step-text">${escapeHtml(step.text)}</p>
              ${step.timerMin > 0 ? `
                <button class="timer-pill num" style="margin-top:18px;padding:10px 14px;font-size:14px;" data-add-timer="${step.timerMin}" data-timer-label="Step ${state.cookStepIdx + 1}">
                  ${ICONS.clock}<span>Start ${step.timerMin} min timer</span>
                </button>
              ` : ''}
            </div>

            ${state.timers.length ? `
              <div class="timer-strip" style="margin:0;">
                ${state.timers.map((t) => `
                  <div class="active-timer-chip num" data-timer-id="${t.id}">
                    ${ICONS.clock}<span>${escapeHtml(t.label)}</span>
                    <span class="timer-clock">${formatSec(t.remainingSec)}</span>
                    <button data-remove-timer="${t.id}" style="color:inherit;opacity:0.8;">×</button>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <div class="panel">
            <div class="panel-header">
              <h3 class="panel-title">Ingredients (${activeServings})</h3>
            </div>
            <ul class="ing-list">
              ${rec.ingredients.map((ing, idx) => {
                const { qtyStr, unitStr } = formatQty(ing.qty, ing.unit, scale);
                const checked = !!checkedMap[idx];
                return `
                  <li class="ing-item ${checked ? 'checked' : ''}" data-toggle-ing="${rec.id}" data-ing-idx="${idx}">
                    <span class="ing-check">${checked ? ICONS.check : ''}</span>
                    <span class="ing-text">
                      ${qtyStr ? `<span class="ing-qty num">${escapeHtml(qtyStr)} ${escapeHtml(unitStr)}</span>` : ''}
                      ${escapeHtml(ing.item)}
                    </span>
                  </li>
                `;
              }).join('')}
            </ul>
          </div>
        </div>

        <div class="cook-controls">
          <button class="btn-secondary" id="cook-prev" ${state.cookStepIdx === 0 ? 'disabled style="opacity:0.4;"' : ''}>Previous</button>
          <span class="recipe-meta-line num">${state.cookStepIdx + 1} / ${rec.steps.length}</span>
          <button class="btn-primary" id="cook-next">
            ${state.cookStepIdx === rec.steps.length - 1 ? 'Finish' : 'Next Step'}
          </button>
        </div>
      </div>
    `;
  }

  function renderModal() {
    const root = document.getElementById('modal-root');
    if (!state.modal) {
      root.innerHTML = '';
      return;
    }

    if (state.modal === 'settings') {
      root.innerHTML = `
        <div class="modal-backdrop" id="modal-close-bg">
          <div class="modal-card">
            <div class="panel-header">
              <h2 class="panel-title">Settings <span style="font-family:var(--font-sans);font-size:12px;font-weight:500;color:var(--text-muted);margin-left:6px;">v3.0</span></h2>
              <button class="icon-btn" id="modal-close-btn">${ICONS.close}</button>
            </div>

            <div style="margin-bottom:16px;">
              <label class="field-label">Gemini API Key (stored only on this device)</label>
              <input id="set-api-key" class="text-input" type="password" placeholder="AIza..." value="${escapeHtml(state.settings.geminiApiKey || '')}" />
              <p style="font-size:12px;color:var(--text-muted);margin:6px 0 0;">Free key from aistudio.google.com enables live YouTube transcription, photo scanning, and AI recipe edits.</p>
            </div>

            <div style="margin-bottom:16px;">
              <label class="field-label">Appearance</label>
              <div style="display:flex;gap:8px;">
                <button class="chip ${state.settings.theme === 'light' ? 'active' : ''}" data-set-theme="light">Warm Ivory</button>
                <button class="chip ${state.settings.theme === 'dark' ? 'active' : ''}" data-set-theme="dark">Evening Dark</button>
              </div>
            </div>

            ${state.deferredInstallPrompt ? `
              <div style="margin-bottom:16px;">
                <button class="btn-primary" id="install-pwa-btn" style="width:100%;">Install Mise App on Phone</button>
              </div>
            ` : ''}

            <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:12px;border-top:1px solid var(--border);">
              <button class="btn-secondary" id="export-json-btn">Export Backup</button>
              <button class="btn-secondary" id="import-json-btn">Import Backup</button>
              <input type="file" id="import-json-file" accept=".json" hidden />
              <button class="btn-secondary" id="reset-demo-btn">Reset Starter Recipes</button>
              <button class="btn-primary" id="save-settings-btn" style="margin-left:auto;">Save</button>
            </div>
          </div>
        </div>
      `;
    } else if (state.modal === 'paste') {
      root.innerHTML = `
        <div class="modal-backdrop" id="modal-close-bg">
          <div class="modal-card">
            <div class="panel-header">
              <h2 class="panel-title">Paste Recipe Text</h2>
              <button class="icon-btn" id="modal-close-btn">${ICONS.close}</button>
            </div>
            <p style="font-size:13.5px;color:var(--text-muted);margin:0 0 12px;">Paste an Instagram caption, WhatsApp message, or messy kitchen note.</p>
            <textarea id="paste-recipe-area" class="textarea-input" placeholder="Title, ingredients, and steps..."></textarea>
            <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px;">
              <button class="btn-secondary" id="modal-cancel-btn">Cancel</button>
              <button class="btn-primary" id="paste-submit-btn">Import Recipe</button>
            </div>
          </div>
        </div>
      `;
    } else if (state.modal === 'addPantry') {
      root.innerHTML = `
        <div class="modal-backdrop" id="modal-close-bg">
          <div class="modal-card">
            <div class="panel-header">
              <h2 class="panel-title">Add Pantry Item</h2>
              <button class="icon-btn" id="modal-close-btn">${ICONS.close}</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div>
                <label class="field-label">Item Name</label>
                <input id="p-name" class="text-input" placeholder="e.g., Paneer, Heavy Cream, Garam Masala" />
              </div>
              <div>
                <label class="field-label">Quantity</label>
                <input id="p-qty" class="text-input" placeholder="e.g., 400g or 1 jar" />
              </div>
              <div>
                <label class="field-label">Category</label>
                <select id="p-cat" class="text-input">
                  <option>Proteins</option>
                  <option>Spices</option>
                  <option>Dairy & Fresh</option>
                  <option>Staples</option>
                </select>
              </div>
              <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;">
                <button class="btn-secondary" id="modal-cancel-btn">Cancel</button>
                <button class="btn-primary" id="p-save-btn">Add to Pantry</button>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (state.modal?.type === 'original') {
      const rec = state.recipes.find((r) => r.id === state.modal.recipeId);
      const orig = rec?.original;
      if (!orig) { root.innerHTML = ''; return; }
      root.innerHTML = `
        <div class="modal-backdrop" id="modal-close-bg">
          <div class="modal-card">
            <div class="panel-header">
              <h2 class="panel-title">Original Recipe</h2>
              <button class="icon-btn" id="modal-close-btn">${ICONS.close}</button>
            </div>
            <h3 class="serif" style="margin:0 0 8px;font-size:22px;">${escapeHtml(orig.title)}</h3>
            <p class="recipe-meta-line" style="margin-bottom:14px;">${orig.servings} servings · Prep ${orig.prepMin}m · Cook ${orig.cookMin}m</p>
            <strong style="font-size:13px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">Ingredients</strong>
            <ul style="padding-left:18px;margin:8px 0 16px;font-size:14px;">
              ${orig.ingredients.map((i) => `<li>${i.qty || ''} ${escapeHtml(i.unit || '')} ${escapeHtml(i.item)}</li>`).join('')}
            </ul>
            <strong style="font-size:13px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">Method</strong>
            <ol style="padding-left:18px;margin:8px 0 18px;font-size:14px;">
              ${orig.steps.map((s) => `<li style="margin-bottom:6px;">${escapeHtml(s.text)}</li>`).join('')}
            </ol>
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <button class="btn-secondary" id="modal-cancel-btn">Close</button>
              <button class="btn-primary" id="modal-revert-btn">Revert to Original</button>
            </div>
          </div>
        </div>
      `;
    }

    bindModalEvents();
  }

  function render() {
    const app = document.getElementById('app');
    const activeRec = state.activeRecipeId ? state.recipes.find((r) => r.id === state.activeRecipeId) : null;

    if (state.cookingMode && activeRec) {
      app.innerHTML = renderCookingMode(activeRec);
      bindEvents();
      renderModal();
      return;
    }

    let content = '';
    if (activeRec) {
      content = renderRecipeDetail(activeRec);
    } else if (state.tab === 'home') {
      content = renderHome();
    } else if (state.tab === 'recipes') {
      content = renderRecipesTab();
    } else if (state.tab === 'pantry') {
      content = renderPantryTab();
    } else if (state.tab === 'chef') {
      content = renderChefTab();
    }

    app.innerHTML = `
      <div class="app-shell">
        <aside class="side-rail" aria-label="Main navigation">
          <div class="wordmark" style="font-size:21px;margin-bottom:14px;">M<span class="wordmark-dot"></span></div>
          ${renderNavItems()}
        </aside>

        <div class="main-viewport">
          <header class="topbar">
            <div class="topbar-inner">
              <button class="wordmark" id="go-home-logo">Mise<span class="wordmark-dot"></span></button>
              <div class="topbar-actions">
                <button class="icon-btn" id="toggle-search-btn" aria-label="Search">${ICONS.search}</button>
                <button class="icon-btn" id="open-settings-btn" aria-label="Settings">${ICONS.settings}</button>
              </div>
            </div>
          </header>

          ${content}
        </div>

        <nav class="bottom-nav" aria-label="Bottom navigation">
          ${renderNavItems()}
        </nav>
      </div>
    `;

    bindEvents();
    renderModal();
  }

  function bindEvents() {
    // Nav
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.onclick = () => {
        state.tab = btn.dataset.nav;
        state.activeRecipeId = null;
        render();
        window.scrollTo(0, 0);
      };
    });

    const logo = document.getElementById('go-home-logo');
    if (logo) logo.onclick = () => { state.tab = 'home'; state.activeRecipeId = null; render(); };

    const searchBtn = document.getElementById('toggle-search-btn');
    if (searchBtn) searchBtn.onclick = () => {
      state.tab = 'home';
      state.activeRecipeId = null;
      state.showSearch = !state.showSearch;
      render();
      if (state.showSearch) document.getElementById('global-search-input')?.focus();
    };

    const settingsBtn = document.getElementById('open-settings-btn');
    if (settingsBtn) settingsBtn.onclick = () => { state.modal = 'settings'; renderModal(); };

    const searchInput = document.getElementById('global-search-input');
    if (searchInput) searchInput.oninput = (e) => {
      const pos = e.target.selectionStart;
      state.searchQuery = e.target.value;
      render();
      const next = document.getElementById('global-search-input');
      if (next) {
        next.focus();
        try { next.setSelectionRange(pos, pos); } catch {}
      }
    };

    const clearSearch = document.getElementById('clear-search-btn');
    if (clearSearch) clearSearch.onclick = () => { state.searchQuery = ''; render(); };

    // Import form
    const importForm = document.getElementById('import-form');
    const importInput = document.getElementById('import-url-input');
    if (importInput) importInput.oninput = (e) => { state.importInput = e.target.value; };
    if (importForm) importForm.onsubmit = (e) => {
      e.preventDefault();
      if (state.importInput.trim()) importRecipe({ rawInput: state.importInput.trim() });
    };

    // Quick actions
    const actScan = document.getElementById('act-scan');
    const scanInput = document.getElementById('scan-file-input');
    if (actScan && scanInput) {
      actScan.onclick = () => scanInput.click();
      scanInput.onchange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const base64 = String(reader.result).split(',')[1];
          importRecipe({ imageBase64: base64, mimeType: file.type });
        };
        reader.readAsDataURL(file);
      };
    }

    const actPaste = document.getElementById('act-paste');
    if (actPaste) actPaste.onclick = () => { state.modal = 'paste'; renderModal(); };

    const actUpload = document.getElementById('act-upload');
    const docInput = document.getElementById('doc-file-input');
    if (actUpload && docInput) {
      actUpload.onclick = () => docInput.click();
      docInput.onchange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => importRecipe({ rawInput: String(reader.result) });
        reader.readAsText(file);
      };
    }

    // Open Recipe Cards
    document.querySelectorAll('[data-open-recipe]').forEach((card) => {
      card.onclick = (e) => {
        if (e.target.closest('[data-toggle-fav]')) return;
        state.activeRecipeId = card.dataset.openRecipe;
        state.selectedListRecipeId = card.dataset.openRecipe;
        render();
        window.scrollTo(0, 0);
      };
    });

    // Master-detail selection (Unfolded Recipes tab)
    document.querySelectorAll('[data-select-master]').forEach((btn) => {
      btn.onclick = () => {
        state.selectedListRecipeId = btn.dataset.selectMaster;
        render();
      };
    });

    // Category chips
    document.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.onclick = () => { state.categoryFilter = btn.dataset.cat; render(); };
    });

    // Favorite toggle
    document.querySelectorAll('[data-toggle-fav]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const rec = state.recipes.find((r) => r.id === btn.dataset.toggleFav);
        if (rec) {
          rec.favorite = !rec.favorite;
          saveJSON(STORAGE_KEYS.recipes, state.recipes);
          render();
        }
      };
    });

    // Back from detail
    const backBtn = document.getElementById('back-from-detail');
    if (backBtn) backBtn.onclick = () => { state.activeRecipeId = null; render(); };

    // Servings stepper
    document.querySelectorAll('[data-step-servings]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.stepServings;
        const delta = parseInt(btn.dataset.delta, 10);
        const rec = state.recipes.find((r) => r.id === id);
        if (!rec) return;
        const curr = state.servingOverrides[id] || rec.servings || 2;
        state.servingOverrides[id] = Math.max(1, Math.min(24, curr + delta));
        render();
      };
    });

    const unitBtn = document.getElementById('toggle-units-btn');
    if (unitBtn) unitBtn.onclick = () => {
      state.unitMode = state.unitMode === 'metric' ? 'us' : 'metric';
      render();
    };

    // Ingredient checklist
    document.querySelectorAll('[data-toggle-ing]').forEach((el) => {
      el.onclick = () => {
        const id = el.dataset.toggleIng;
        const idx = el.dataset.ingIdx;
        if (!state.checkedIngs[id]) state.checkedIngs[id] = {};
        state.checkedIngs[id][idx] = !state.checkedIngs[id][idx];
        render();
      };
    });

    // Timers
    document.querySelectorAll('[data-add-timer]').forEach((btn) => {
      btn.onclick = () => startTimer(parseFloat(btn.dataset.addTimer), btn.dataset.timerLabel);
    });
    document.querySelectorAll('[data-remove-timer]').forEach((btn) => {
      btn.onclick = () => {
        state.timers = state.timers.filter((t) => t.id !== btn.dataset.removeTimer);
        render();
      };
    });

    // Cooking mode
    document.querySelectorAll('[data-start-cook]').forEach((btn) => {
      btn.onclick = () => {
        state.activeRecipeId = btn.dataset.startCook;
        state.cookStepIdx = 0;
        state.cookingMode = true;
        render();
      };
    });

    const exitCook = document.getElementById('exit-cook-mode');
    if (exitCook) exitCook.onclick = () => { state.cookingMode = false; render(); };

    const wakeBtn = document.getElementById('toggle-wakelock');
    if (wakeBtn) wakeBtn.onclick = toggleWakeLock;

    const cookPrev = document.getElementById('cook-prev');
    if (cookPrev) cookPrev.onclick = () => { if (state.cookStepIdx > 0) { state.cookStepIdx--; render(); } };

    const cookNext = document.getElementById('cook-next');
    if (cookNext) cookNext.onclick = () => {
      const rec = state.recipes.find((r) => r.id === state.activeRecipeId);
      if (!rec) return;
      if (state.cookStepIdx < rec.steps.length - 1) { state.cookStepIdx++; render(); }
      else { state.cookingMode = false; showToast('Bon appétit!'); render(); }
    };

    // Assistant focus & submit
    document.querySelectorAll('[data-focus-assistant]').forEach((btn) => {
      btn.onclick = () => {
        const inp = document.getElementById('assistant-input');
        inp?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        inp?.focus();
      };
    });

    const assistantInput = document.getElementById('assistant-input');
    if (assistantInput) assistantInput.oninput = (e) => { state.assistantInput = e.target.value; };

    const assistantForm = document.getElementById('assistant-form');
    if (assistantForm) assistantForm.onsubmit = (e) => {
      e.preventDefault();
      runRecipeAssistant(assistantForm.dataset.recipeId, state.assistantInput);
    };

    document.querySelectorAll('[data-quick-prompt]').forEach((btn) => {
      btn.onclick = () => runRecipeAssistant(btn.dataset.quickPrompt, btn.dataset.prompt);
    });

    const dismissReply = document.getElementById('dismiss-reply');
    if (dismissReply) dismissReply.onclick = () => { state.ephemeralReply = null; render(); };

    // View / Revert Original
    document.querySelectorAll('[data-view-original]').forEach((btn) => {
      btn.onclick = () => { state.modal = { type: 'original', recipeId: btn.dataset.viewOriginal }; renderModal(); };
    });
    document.querySelectorAll('[data-revert-original]').forEach((btn) => {
      btn.onclick = () => revertToOriginal(btn.dataset.revertOriginal);
    });

    // Pantry
    const addPantryBtn = document.getElementById('open-add-pantry');
    if (addPantryBtn) addPantryBtn.onclick = () => { state.modal = 'addPantry'; renderModal(); };

    document.querySelectorAll('[data-toggle-pantry]').forEach((el) => {
      el.onclick = () => {
        const item = state.pantry.find((p) => p.id === el.dataset.togglePantry);
        if (item) { item.inStock = !item.inStock; saveJSON(STORAGE_KEYS.pantry, state.pantry); render(); }
      };
    });
    document.querySelectorAll('[data-del-pantry]').forEach((btn) => {
      btn.onclick = () => {
        state.pantry = state.pantry.filter((p) => p.id !== btn.dataset.delPantry);
        saveJSON(STORAGE_KEYS.pantry, state.pantry);
        render();
      };
    });

    // AI Chef
    const chefInput = document.getElementById('chef-input');
    if (chefInput) chefInput.oninput = (e) => { state.chefInput = e.target.value; };
    const chefForm = document.getElementById('chef-form');
    if (chefForm) chefForm.onsubmit = (e) => { e.preventDefault(); runAiChef(state.chefInput); };
    document.querySelectorAll('[data-chef-prompt]').forEach((btn) => {
      btn.onclick = () => runAiChef(btn.dataset.chefPrompt);
    });
  }

  function bindModalEvents() {
    const close = () => { state.modal = null; renderModal(); };
    const bg = document.getElementById('modal-close-bg');
    if (bg) bg.onclick = (e) => { if (e.target === bg) close(); };
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.onclick = close;
    const cancelBtn = document.getElementById('modal-cancel-btn');
    if (cancelBtn) cancelBtn.onclick = close;

    // Settings
    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.onclick = () => {
        state.settings.theme = btn.dataset.setTheme;
        applyTheme();
        saveJSON(STORAGE_KEYS.settings, state.settings);
        renderModal();
      };
    });

    const saveSet = document.getElementById('save-settings-btn');
    if (saveSet) saveSet.onclick = () => {
      state.settings.geminiApiKey = document.getElementById('set-api-key').value.trim();
      saveJSON(STORAGE_KEYS.settings, state.settings);
      close();
      showToast('Settings saved locally');
    };

    const installBtn = document.getElementById('install-pwa-btn');
    if (installBtn && state.deferredInstallPrompt) {
      installBtn.onclick = async () => {
        state.deferredInstallPrompt.prompt();
        await state.deferredInstallPrompt.userChoice;
        state.deferredInstallPrompt = null;
        close();
      };
    }

    const exportBtn = document.getElementById('export-json-btn');
    if (exportBtn) exportBtn.onclick = () => {
      const blob = new Blob([JSON.stringify({ recipes: state.recipes, pantry: state.pantry }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'mise-backup.json';
      a.click();
    };

    const importBtn = document.getElementById('import-json-btn');
    const importFile = document.getElementById('import-json-file');
    if (importBtn && importFile) {
      importBtn.onclick = () => importFile.click();
      importFile.onchange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            const incoming = Array.isArray(parsed) ? parsed : (parsed.recipes || []);
            if (!incoming.length) { showToast('No recipes found in JSON'); return; }
            const existingIds = new Set(state.recipes.map((r) => r.id));
            let added = 0;
            incoming.forEach((r) => {
              const id = r.id || ('rec-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6));
              if (!existingIds.has(id)) {
                state.recipes.unshift(makeRecipe({ ...r, id }));
                existingIds.add(id);
                added++;
              }
            });
            saveJSON(STORAGE_KEYS.recipes, state.recipes);
            close();
            render();
            showToast(`Imported ${added} recipe${added === 1 ? '' : 's'}`);
          } catch {
            showToast('Invalid JSON backup file');
          }
        };
        reader.readAsText(file);
      };
    }

    const resetBtn = document.getElementById('reset-demo-btn');
    if (resetBtn) resetBtn.onclick = () => {
      state.recipes = [...NOTEBOOK_RECIPES, ...STARTER_RECIPES].map((r) => JSON.parse(JSON.stringify(r)));
      saveJSON(STORAGE_KEYS.recipes, state.recipes);
      close();
      render();
      showToast('Starter recipes restored');
    };

    // Paste modal
    const pasteSub = document.getElementById('paste-submit-btn');
    if (pasteSub) pasteSub.onclick = () => {
      const val = document.getElementById('paste-recipe-area').value.trim();
      close();
      if (val) importRecipe({ rawInput: val });
    };

    // Add Pantry modal
    const pSave = document.getElementById('p-save-btn');
    if (pSave) pSave.onclick = () => {
      const name = document.getElementById('p-name').value.trim();
      const qty = document.getElementById('p-qty').value.trim() || 'On hand';
      const category = document.getElementById('p-cat').value;
      if (!name) return;
      state.pantry.unshift({ id: 'p-' + Date.now(), name, qty, category, inStock: true });
      saveJSON(STORAGE_KEYS.pantry, state.pantry);
      close();
      render();
    };

    // Original modal revert
    const revBtn = document.getElementById('modal-revert-btn');
    if (revBtn && state.modal?.recipeId) {
      revBtn.onclick = () => {
        const id = state.modal.recipeId;
        close();
        revertToOriginal(id);
      };
    }
  }

  // Register Service Worker for WebAPK installability
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  render();
  checkShareTarget();
})();
