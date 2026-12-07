/* Aamrai Indian Kitchen & Bar: site data.
   MENU: the restaurant's own printed dine-in menu (2 pages, supplied Dec 2026).
   Tags as printed: V vegetarian, D dairy, DF dairy free, G gluten, GF gluten free, N nuts, NF nut free.
   top = "most liked" on their ordering app. HOURS: Google Business Profile. */

const MENU = [
  { c: "Appetizer · Veg", items: [
    ["Samosa", "Crispy pastry filled with spiced potato and green peas.", 7, "V"],
    ["Vada Pav", "Fried potato dumpling, buttered bun and chutney.", 7, "V"],
    ["Lasooni Gobi", "Crispy cauliflower with garlic, chili and tangy sauce.", 12, "V"],
    ["Crispy Okra", "Crispy okra with tangy dip.", 10, "V"],
    ["Onion Pakoda", "Crispy onion fritters in spiced batter.", 12, "V"],
    ["Lasooni Paneer", "Soft paneer with garlic and aromatic spices.", 15, "D GF"],
  ]},
  { c: "Appetizer · Non-Veg", items: [
    ["Ghee Roast (Goat/Lamb)", "Slow-cooked goat/lamb with coastal spices.", 24, "D"],
    ["Kerala Chicken Fry", "Spiced chicken fry with curry leaves.", 15, "G DF"],
    ["Dry Kerala Pepper Fish", "Crispy fish with black pepper and Kerala spices.", 18, "GF DF"],
    ["Karam Podi Chicken", "Chicken tossed in Andhra-style spice podi.", 15, "D"],
  ]},
  { c: "Tandoori · Veg", items: [
    ["Makhmali Paneer", "Soft paneer in a rich, creamy marinade.", 16, "D GF"],
    ["Paneer Anarkali", "Paneer stuffed with spiced filling and grilled.", 16, "D GF"],
    ["Paneer Afghani Tikka", "Paneer in a creamy, mild marinade, grilled.", 18, "D"],
    ["Paneer Hariyali Kebab", "Paneer in a fresh herb marinade, grilled.", 18, "D GF"],
  ]},
  { c: "Tandoori · Non-Veg", items: [
    ["Malai Kabab (Chicken)", "Tender chicken in a creamy yogurt marinade.", 18, "D GF"],
    ["Chicken Anarkali", "Chicken stuffed with spiced filling and chargrilled.", 18, "D GF"],
    ["Lamb Chop", "Tender lamb chops, lightly seasoned and grilled.", 27, "D GF"],
    ["Zingai Aatish", "Spicy shrimp with bold spices and smoky heat.", 18, "D GF"],
    ["Chicken Pahadi Tikka", "Tender chicken in a green herb marinade, chargrilled.", 18, "D GF"],
    ["Tandoori Platter", "Assorted tandoori kebabs and grilled specials.", 40, "D GF"],
  ]},
  { c: "Indo-Chinese · Veg", items: [
    ["Gobi Chilli", "Crispy cauliflower in a spicy, savory sauce.", 12, "D"],
    ["Veg Manchurian", "Crispy veg balls in a sweet and tangy sauce.", 12, "G"],
    ["Paneer Chilli", "Soft paneer with onions, peppers in a spicy Indo-Chinese sauce.", 14, "D G"],
    ["Veg Dragon Roll", "Sushi-style veg rolls with creamy drizzle and Asian spices.", 12, "D G"],
  ]},
  { c: "Indo-Chinese · Non-Veg", items: [
    ["Chicken Chilli", "Crispy chicken with onions and peppers in a spicy sauce.", 14, "D"],
    ["Chicken 65", "Spiced chicken with curry leaves and fried crisp.", 12, "D GF"],
    ["Chicken Lollipop", "Crispy chicken lollipops in a spicy, tangy sauce.", 14, "D GF"],
  ]},
  { c: "Soup", items: [
    ["Mutton Soup", "Rich, slow-cooked mutton soup with spices.", 12, "D GF"],
    ["Manchow Soup", "Indo-Chinese soup with veggies and crispy noodles.", 7, "GF DF"],
    ["Hot and Sour", "Tangy soup with mixed veggies, soy and chilli.", 7, "GF DF"],
    ["Clear Soup", "Light broth with fresh veggies and herbs.", 7, "V GF DF"],
  ]},
  { c: "Chaat Snack Corner", items: [
    ["Pani Puri", "Crispy puris filled with spiced water, tamarind and potatoes.", 7, "G V"],
    ["Palak Patta Chaat", "Crispy spinach leaves topped with yogurt, chutneys and spices.", 12, "D V"],
    ["Samosa Chaat", "Crispy samosa topped with chickpeas, yogurt, chutneys and spices.", 12, "D V"],
  ]},
  { c: "Paneer Special", items: [
    ["Velvet Paneer", "Silky paneer simmered in a luxurious smooth, spiced cream sauce.", 15, "D V NF"],
    ["Aamrai Paneer Butter Masala", "Soft paneer in a rich tomato-butter sauce with Indian spices and a touch of sweetness.", 16, "D V GF N"],
    ["Paneer Makhani", "Soft paneer simmered in a rich, creamy tomato-butter sauce with mild spices.", 15, "D V GF N"],
    ["Palak Paneer", "Soft paneer simmered in a creamy, spiced spinach sauce.", 14, "D V GF N"],
    ["Paneer Tikka Masala", "Grilled paneer in a spiced onion-tomato gravy.", 16, "D V GF"],
    ["Paneer Kolhapuri", "Paneer cooked in a bold, spicy Kolhapuri-style gravy with roasted spices.", 16, "D V GF"],
  ]},
  { c: "Authentic Indian · Veg", items: [
    ["Sev Tamatar Saag", "Tomatoes and greens slow-cooked with spiced sev.", 16, "D V GF"],
    ["Bhatinda Jeera Aloo", "Warm potatoes tossed with earthy cumin and aromatic spices.", 12, "V GF"],
    ["Anar Bhendi Masala", "Okra cooked with onions, tomatoes and a hint of pomegranate.", 12, "V GF"],
    ["Dal Makhani", "Slow-cooked black lentils and kidney beans simmered with butter and cream.", 14, "D GF"],
    ["Dal Tadka", "Comforting lentil curry made with tur dal and fragrant tempered spices.", 12, "V GF"],
    ["Malai Kofta", "Soft paneer and potato dumplings in a creamy tomato-cashew gravy.", 15, "D V N"],
    ["Veg Kolhapuri", "Mixed vegetables in a vibrant, fiery Kolhapuri masala.", 12, "V GF"],
    ["Chana Masala", "Chickpeas cooked in a spiced onion-tomato gravy.", 14, "V GF"],
  ]},
  { c: "Authentic Indian · Non-Veg", items: [
    ["Chicken Kolhapuri", "Bold Maharashtrian curry with roasted spices in a rich, smoky gravy.", 14, "DF"],
    ["Aamrai Butter Chicken Masala", "Tender chicken in a creamy tomato-butter sauce with aromatic spices.", 16, "D GF N", 1],
    ["Saffron Korma", "Tender chicken simmered in a creamy sauce with almonds and aromatic herbs.", 16, "D GF N", 1],
    ["Chicken Vindaloo", "Spicy, hot and tangy Goa curry with Portuguese influence.", 16, "DF GF"],
    ["Chicken Saag", "Tender chicken simmered in a rich, spiced spinach sauce.", 15, "D GF"],
    ["Chicken Gongura", "Tender chicken simmered with tangy gongura leaves and aromatic spices.", 16, "DF"],
    ["Malvani Fish Curry", "Coastal-style fish curry simmered in a coconut-based, spiced gravy.", 16, "D GF"],
    ["Awadhi Goat", "Slow-cooked goat in a rich, aromatic Awadhi-style gravy.", 20, "D GF"],
    ["Chicken Tikka Masala", "Grilled chicken in a spiced, creamy tomato gravy.", 16, "D GF"],
    ["Egg Curry", "Boiled eggs in a flavorful spiced onion-tomato gravy.", 16, "D GF"],
  ]},
  { c: "Biryani Special", items: [
    ["Paneer Biryani", "Fragrant basmati rice layered with paneer, slow-cooked under dum to lock in spices.", 14, "D V N"],
    ["Veg Dum Biryani", "Seasonal vegetables and basmati rice slow-cooked in a sealed pot for aromatic flavor.", 14, "D V N"],
    ["Chicken Dum Biryani", "Tender chicken and basmati rice sealed and slow-cooked for rich, spiced perfection.", 16, "D GF", 1],
    ["Goat Biryani", "Succulent goat layered with basmati rice, dum-cooked slowly for deep, bold flavor.", 21, "D GF"],
    ["Vijayawada Boneless Dum Biryani", "Boneless chicken cooked in a signature spicy Vijayawada style and layered with fragrant basmati rice.", 16, "D GF"],
  ]},
  { c: "Bread Specials", items: [
    ["Plain Naan", "", 5, "G D V"],
    ["Garlic Naan", "", 7, "G D V"],
    ["Roti (Plain / Butter)", "", 4, "G V"],
    ["Cheese Naan", "", 8, "G D V"],
    ["Mint Paratha", "", 7, "DF V"],
    ["Rosemary Naan", "", 7, "D V"],
    ["Amritsari Kulcha", "", 7, "G D"],
    ["Peshawari Naan", "", 8, ""],
  ]},
  { c: "Dessert", items: [
    ["Gulab Jamun", "Soft milk solids dumplings in saffron-sugar syrup.", 10, "D"],
    ["Ras Malai", "Soft cottage cheese patties in a delicate, saffron-infused milk.", 10, "D GF N"],
    ["Rice Pudding (Kheer)", "Slow-cooked rice in sweetened milk, flavored with cardamom and nuts.", 10, "D GF N"],
  ]},
].map((s) => ({ c: s.c, items: s.items.map(([n, d, p, t, top]) => ({ n, d, p, t: t ? t.split(" ") : [], top: !!top })) }));

const TAGS = { V: "Vegetarian", D: "Dairy", DF: "Dairy free", G: "Gluten", GF: "Gluten free", N: "Nuts", NF: "Nut free" };

// Every dish has a photo at img/menu/<slug>.jpg. Stock (Pexels, free licence) except Vada Pav and Veg Dragon Roll, which are the kitchen's own.
const dishImg = (n) => "img/menu/" + n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".jpg";

// BAR: the restaurant's printed beverage menu (2 pages, supplied Dec 2026). Each drink: [name, what's in it, description, price as printed].
// Wines are priced by the glass | bottle.
const BAR = [
  { c: "Signature House Cocktails", note: "Rooted in India. Crafted for today.", img: "img/bar/cocktails.jpg", items: [
    ["Aamrai", "Kentucky Bourbon, Raw-Mango Shrub, Ginger Beer", "A golden tropical twist on a Kentucky Mule celebrating the shade of the mango tree; tart green mango meets rich smoky bourbon.", "$15"],
    ["Kokum Sour", "Gin, Botanical Elderflower, Tart Kokum, Faba", "Deep crimson coastal fruit creates a striking, velvety sour balanced beautifully with elegant wild elderflower.", "$15"],
    ["Tambada", "Gin, Passionfruit, Sparkling Coconut Water", "A light, crisp, and exceptionally hydrating Tom Collins update topped with sweet golden passionfruit layers.", "$15"],
    ["Elaichi", "Bourbon, Cardamom, Fresh-Squeezed Lemon", "A masterclass sour balancing bold whiskey against hand-pressed citrus and a fragrant aromatic touch of crushed cardamom pods.", "$13"],
    ["Gulaab", "Bourbon, Slow-Cooked Gulkand, Cardamom, Bitters", "An aromatic rose Old-Fashioned infused with luxurious sweet rose petal preserves and a warming hint of cracked cardamom.", "$13"],
    ["Amrud", "Tequila Reposado, Pink Guava, Chili, Tajín Rim", "Vibrant pink tropical guava pairs with a seductive whisper of fresh chili heat, finished with a zesty Tajín rim.", "$13"],
    ["Rasbhari", "Vodka, Wild Raspberry, Distilled Rose Water", "A brilliant crimson iced tea blending sun-ripened berries, cold tea notes, and a floral mist of fresh rose water.", "$15"],
  ]},
  { c: "Zero-Proof Delights", note: "Refreshing traditions. Reimagined.", img: "img/bar/zero-proof.jpg", items: [
    ["Aam-Panna", "Green Mango, Lemongrass, Lime, Ginger Beer", "", "$9"],
    ["Raspberry-Rose Iced Tea", "Raspberry Rose Syrup, Fresh Lemon, Cold-Brewed Iced Tea", "", "$9"],
    ["Passionfruit Lemonade", "Passionfruit, Coconut Water, Fresh Lemon, Club Soda", "", "$9"],
  ]},
  { c: "Traditions & Sodas", note: "Timeless flavors. Always in season.", img: "img/bar/traditions.jpg", items: [
    ["Traditional Lassi", "Mango, Sweet or Salted", "Creamy chilled yogurt blended to perfection.", "$4.99"],
    ["Spiced Buttermilk (Chaas)", "", "Cooling house-whipped churned yogurt seasoned with roasted cumin and fresh herbs.", "$4.99"],
    ["Authentic Masala Chai", "", "Robust black tea slowly simmered with fresh ginger, crushed green cardamom, and whole milk.", "$3.99"],
    ["House Iced Tea & Lemonade", "", "Freshly brewed golden iced tea or fresh hand-squeezed citrus refreshment.", "$2.99"],
    ["Fountain Sodas", "Coca-Cola, Diet Coke, Sprite, Dr Pepper", "", "$2.99"],
  ]},
  { c: "Red Wines", note: "Glass | Bottle", img: "img/bar/red-wine.jpg", items: [
    ["Louis M. Martini Cabernet Sauvignon", "", "A classic full-bodied red layered with rich notes of black cherry and warm vanilla.", "$11 | $29"],
    ["Kim Crawford Pinot Noir", "", "A soft, approachable red with ripe cherry and plum tones; pairs effortlessly with spiced dishes.", "$9 | $27"],
    ["Conundrum Red Blend", "", "A rich, smooth California blend showcasing an inviting aroma of dark berries, ripe plum, and subtle cocoa.", "$13 | $42"],
    ["Deloach Cabernet Sauvignon", "", "Smooth and full-bodied with notes of ripe blackberry and subtle toasted oak, finishing with velvety tannins.", "$11 | $38"],
    ["Meiomi Pinot Noir", "", "A fruit-forward red with balanced acidity, ideally suited for pairing with Indian cuisine.", "$9 | $25"],
  ]},
  { c: "White & Sparkling Wines", note: "Glass | Bottle", img: "img/bar/white-wine.jpg", items: [
    ["Kim Crawford Sauvignon Blanc", "", "Crisp, vibrant, and aromatic with bright citrus and herb notes.", "$9 | $21"],
    ["Kendall-Jackson Vintner's Reserve Chardonnay", "", "Rich and creamy white wine marked by hints of tropical fruit and soft vanilla oak.", "$11 | $29"],
    ["Bogle Riesling", "", "Off-dry profile with vivid acidity and juicy stone fruit; crafted to complement fiery and spiced flavors.", "$9 | $24"],
    ["La Marca Prosecco", "Sparkling", "Lively, effervescent Italian sparkling wine offering notes of crisp green apple, white peach, and fresh citrus.", "$10.50"],
  ]},
  { c: "Beers", note: "Domestic, imported and Indian", img: "img/bar/beer.jpg", items: [
    ["Domestic & Imported", "Corona Extra, Modelo Especial, Budweiser, Miller Lite, Michelob Ultra", "", "$5.99"],
    ["Taj Mahal", "Indian specialty beer, large", "", "$6.99 / $13.00"],
    ["Kingfisher", "Indian specialty beer, large", "", "$6.99 / $13.00"],
  ]},
];

const HOURS = { 0: [["11:00", "15:00"], ["17:00", "21:00"]], 1: [["11:30", "21:00"]], 2: [["11:30", "21:00"]], 3: [["11:30", "21:00"]],
  4: [["11:30", "21:00"]], 5: [["11:30", "21:30"]], 6: [["11:30", "21:30"]] };
