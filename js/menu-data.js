const MENU_DATA = [
    {
        id: "hot-bev",
        name: "Hot Beverages",
        items: [
            { id: "hb1", name: "Black Tea", price: 30, desc: "Classic black tea", available: true },
            { id: "hb2", name: "Milk Tea", price: 40, desc: "Assam tea with milk", available: true },
            { id: "hb3", name: "Mint Tea", price: 45, desc: "Refreshing mint infusion", available: true },
            { id: "hb4", name: "Masala Chai", price: 50, desc: "Spiced Indian tea", available: true },
            { id: "hb5", name: "Green Tea", price: 60, desc: "Healthy green tea", available: true },
            { id: "hb6", name: "Lemon, Cinnamon & Honey", price: 65, desc: "Soothing healthy mix", available: true },
            { id: "hb7", name: "Lemon Grass Ginger", price: 70, desc: "Zesty and warm", available: true },
            { id: "hb8", name: "Black Coffee (Nescafe)", price: 50, desc: "Instant coffee", available: true },
            { id: "hb9", name: "Espresso (Real Coffee)", price: 80, desc: "Strong shot", available: true },
            { id: "hb10", name: "Americano", price: 100, desc: "Espresso with hot water", available: true },
            { id: "hb11", name: "Latte", price: 100, desc: "Smooth steamed milk", available: true },
            { id: "hb12", name: "Cafe Mocha", price: 120, desc: "Chocolate coffee", available: true },
            { id: "hb13", name: "Cappuccino", price: 100, desc: "Foamy espresso", available: true },
            { id: "hb14", name: "Hot Chocolate", price: 120, desc: "Rich cocoa", available: true }
        ]
    },
    {
        id: "cold-juice",
        name: "Cold Pressed Juices",
        items: [
            { id: "cj1", name: "Pure Vitamin C", price: 170, desc: "Fresh orange juice", available: true },
            { id: "cj2", name: "Supersonic C", price: 180, desc: "Orange, mango, papaya", available: true },
            { id: "cj3", name: "The Cooling C", price: 170, desc: "Cucumber, apple, carrot", available: true },
            { id: "cj4", name: "Beetroot Beauty", price: 180, desc: "Beetroot, orange, apple, ginger", available: true },
            { id: "cj5", name: "Lemon Express", price: 130, desc: "Lemon, mint, honey & ice", available: true }
        ]
    },
    {
        id: "cold-bev",
        name: "Cold Beverages",
        items: [
            { id: "cb1", name: "Ice Coffee", price: 110, desc: "Coffee shot on the rocks", available: true },
            { id: "cb2", name: "Ice Coffee Latte", price: 160, desc: "Blended ice with milk & coffee shot", available: true },
            { id: "cb3", name: "Affogato Coffee", price: 170, desc: "Scoops of ice cream & coffee shot", available: true },
            { id: "cb4", name: "Cold Coffee", price: 180, desc: "Coffee & ice cream", available: true },
            { id: "cb5", name: "Coffee Delight", price: 190, desc: "Coffee, coconut milk & vanilla ice cream", available: true }
        ]
    },
    {
        id: "smoothies",
        name: "Smoothies",
        items: [
            { id: "s1", name: "Cruiser", price: 180, desc: "Banana, vanilla ice cream & honey", available: true },
            { id: "s2", name: "Tablelander", price: 190, desc: "Strawberries, pineapple, vanilla ice cream", available: true },
            { id: "s3", name: "Pina", price: 190, desc: "Pineapple, coconut milk & vanilla ice cream", available: true },
            { id: "s4", name: "Sweet Surrender", price: 180, desc: "Mango, banana & vanilla ice cream", available: true },
            { id: "s5", name: "Chocolate Bananarama", price: 180, desc: "Chocolate, banana & vanilla ice cream", available: true }
        ]
    },
    {
        id: "breakfast",
        name: "Breakfast",
        items: [
            { id: "b1", name: "Eggs to Order", price: 140, desc: "Poached / Scrambled / Fried / Omelette", available: true, addons: [{name: "Add Avocado", price: 70}] },
            { id: "b2", name: "Potato Roasty", price: 270, desc: "Served with poached eggs, grilled tomatoes", available: true, addons: [{name: "Add Avocado", price: 70}] },
            { id: "b3", name: "Porridge (Normal Milk)", price: 130, desc: "Served with apple or banana, brown sugar & honey", available: true },
            { id: "b4", name: "Porridge (Soya/Coconut)", price: 190, desc: "Served with apple or banana, brown sugar & honey", available: true },
            { id: "b5", name: "French Toast", price: 190, desc: "Cinnamon, maple syrup & ice cream", available: true },
            { id: "b6", name: "Fruits Muesli with Home-made Yoghurt", price: 270, desc: "Healthy start", available: true },
            { id: "b7", name: "Fruit Salad", price: 220, desc: "Seasonal fruits", available: true },
            { id: "b8", name: "Stuffed Paratha (Aloo)", price: 120, desc: "Potato stuffed bread", available: true },
            { id: "b9", name: "Stuffed Paratha (Gobhi)", price: 120, desc: "Cauliflower stuffed bread", available: true },
            { id: "b10", name: "Stuffed Paratha (Paneer)", price: 140, desc: "Cottage cheese stuffed bread", available: true }
        ]
    },
    {
        id: "brekkie-specials",
        name: "Raku’s Place Brekkie Specials",
        items: [
            { id: "sp1", name: "Scrambled Eggs with Spinach, Feta & Avocado", price: 300, desc: "Served with sourdough", available: true },
            { id: "sp2", name: "Cheesy Scrambled Eggs", price: 250, desc: "Served with sourdough", available: true },
            { id: "sp3", name: "Baked Beans, Chicken Sausages, Eggs & Avocado", price: 350, desc: "Served with sourdough", available: true },
            { id: "sp4", name: "Pesto Scrambled Eggs with Spinach & Avocado", price: 300, desc: "Served with sourdough", available: true },
            { id: "sp5", name: "Pesto Scrambled Eggs with Spinach and Feta", price: 300, desc: "Served with sourdough", available: true },
            { id: "sp6", name: "Tomato, Cheese & Avocado Omelette", price: 300, desc: "Served with sourdough", available: true },
            { id: "sp7", name: "Breakfast Beans on Toast with Poached Eggs", price: 280, desc: "Served with sourdough", available: true },
            { id: "sp8", name: "Poached Eggs on Guacamole", price: 300, desc: "Served with sourdough", available: true },
            { id: "sp9", name: "Poached Eggs with Coriander-lime Sauce and Avocado", price: 300, desc: "Served with sourdough", available: true },
            { id: "sp10", name: "Poached Eggs with Grilled Tomatoes, Mushroom, Veg & Guac", price: 350, desc: "Loaded breakfast", available: true }
        ]
    },
    {
        id: "sandwiches",
        name: "Sandwiches (with fries)",
        items: [
            { id: "san1", name: "Avocado Sandwich", price: 300, desc: "Fresh avocado spread", available: true },
            { id: "san2", name: "Omelette Sandwich", price: 220, desc: "Classic omelette", available: true },
            { id: "san3", name: "Veg Cheese Sandwich", price: 250, desc: "Grilled veggies and cheese", available: true },
            { id: "san4", name: "Cheese Tomato Olive Avocado Sandwich", price: 300, desc: "Loaded sandwich", available: true },
            { id: "san5", name: "Chicken Avocado Sandwich", price: 350, desc: "Grilled chicken", available: true },
            { id: "san6", name: "Against the Stream (Tuna)", price: 300, desc: "Tuna, onion, tomato", available: true }
        ]
    },
    {
        id: "toast",
        name: "Toast & Bruschetta",
        items: [
            { id: "to1", name: "Cheese & Tomato Toast", price: 150, desc: "Classic combo", available: true },
            { id: "to2", name: "Cheese Tomato Olive Toast", price: 170, desc: "With olives", available: true },
            { id: "to3", name: "Avocado Toast", price: 190, desc: "With tomato, cucumber", available: true },
            { id: "to4", name: "Avocado Bruschetta", price: 220, desc: "With tomatoes and feta cheese", available: true },
            { id: "to5", name: "Mushroom & Spinach Bruschetta", price: 200, desc: "With feta cheese", available: true },
            { id: "to6", name: "Tomato Bruschetta", price: 150, desc: "Classic Italian", available: true },
            { id: "to7", name: "Toast with Hummus, Tomato & Boiled Eggs", price: 220, desc: "Healthy toast", available: true },
            { id: "to8", name: "Avocado Smash with Boiled Eggs", price: 250, desc: "Fresh avocado mash", available: true }
        ]
    },
    {
        id: "salad",
        name: "Salad",
        items: [
            { id: "sal1", name: "Avocado Salad", price: 350, desc: "Fresh avocado mix", available: true },
            { id: "sal2", name: "Vegan Pasta Salad", price: 320, desc: "Cold pasta salad", available: true },
            { id: "sal3", name: "Greek Salad", price: 370, desc: "Feta, olives, cucumber", available: true },
            { id: "sal4", name: "Israeli Salad", price: 200, desc: "Chopped veggies", available: true },
            { id: "sal5", name: "Quinoa Salad", price: 370, desc: "Healthy quinoa bowl", available: true },
            { id: "sal6", name: "Warm Tofu & Broccoli Salad", price: 350, desc: "Warm healthy bowl", available: true },
            { id: "sal7", name: "Veggie Salad", price: 300, desc: "Seasonal vegetables", available: true }
        ]
    },
    {
        id: "soup",
        name: "Soup (with toast)",
        items: [
            { id: "so1", name: "Lentil Soup", price: 150, desc: "Healthy lentils", available: true },
            { id: "so2", name: "Pumpkin Soup", price: 150, desc: "Creamy pumpkin", available: true },
            { id: "so3", name: "Broccoli Soup", price: 150, desc: "Fresh broccoli", available: true },
            { id: "so4", name: "Tomato Soup", price: 150, desc: "Classic tomato", available: true },
            { id: "so5", name: "Spinach Mushroom Soup", price: 160, desc: "Healthy greens", available: true },
            { id: "so6", name: "Chicken Noodle Soup", price: 170, desc: "Comfort food", available: true },
            { id: "so7", name: "Chicken Hot ’n’ Sour Soup", price: 170, desc: "Spicy and tangy", available: true },
            { id: "so8", name: "Cream of Chicken Soup", price: 180, desc: "Rich chicken", available: true },
            { id: "so9", name: "Chicken Manchow Soup", price: 180, desc: "Indo-Chinese style", available: true }
        ]
    },
    {
        id: "starters",
        name: "Starters",
        items: [
            { id: "st1", name: "Vegetable Pakora", price: 200, desc: "Crispy fritters", available: true },
            { id: "st2", name: "Paneer Pakora", price: 250, desc: "Crispy paneer", available: true },
            { id: "st3", name: "Paneer Chilly", price: 280, desc: "Spicy paneer", available: true },
            { id: "st4", name: "Tofu Chilly", price: 260, desc: "Spicy tofu", available: true },
            { id: "st5", name: "Peanut Masala", price: 150, desc: "Spiced peanuts", available: true },
            { id: "st6", name: "French Fries", price: 180, desc: "Classic fries", available: true },
            { id: "st7", name: "Masala Fries", price: 200, desc: "Spiced fries", available: true },
            { id: "st8", name: "Crispy Chilly Potato", price: 250, desc: "Spicy potatoes", available: true },
            { id: "st9", name: "Chicken Pakora", price: 280, desc: "Crispy chicken", available: true },
            { id: "st10", name: "Chilly Chicken", price: 300, desc: "Spicy chicken", available: true },
            { id: "st11", name: "Garlic Chicken", price: 300, desc: "Flavorful garlic", available: true },
            { id: "st12", name: "Lemon Chicken", price: 300, desc: "Zesty lemon", available: true }
        ]
    },
    {
        id: "indian-veg",
        name: "Indian Veg",
        items: [
            { id: "iv1", name: "Malai Kofta", price: 300, desc: "Cheese dumplings in gravy", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "iv2", name: "Paneer Butter Masala", price: 300, desc: "Rich tomato gravy", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "iv3", name: "Dal Makhani", price: 250, desc: "Black lentils slow cooked", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "iv4", name: "Dal Fry", price: 240, desc: "Yellow lentils", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "iv5", name: "Palak Paneer", price: 300, desc: "Spinach gravy", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "iv6", name: "Mix Vegetables", price: 270, desc: "Seasonal mix", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "iv7", name: "Kadhai Paneer", price: 300, desc: "Bell peppers and paneer", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] }
        ]
    },
    {
        id: "indian-nonveg",
        name: "Indian Non-Veg",
        items: [
            { id: "inv1", name: "Butter Chicken (Portion)", price: 350, desc: "Classic creamy chicken", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv2", name: "Butter Chicken (Half)", price: 400, desc: "Serves 2-3", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv3", name: "Butter Chicken (Full)", price: 700, desc: "Serves 4-5", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv4", name: "Chicken Tikka Masala (Portion)", price: 350, desc: "Spicy tomato gravy", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv5", name: "Chicken Tikka Masala (Half)", price: 400, desc: "Serves 2-3", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv6", name: "Chicken Tikka Masala (Full)", price: 700, desc: "Serves 4-5", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv7", name: "Chicken Curry (Portion)", price: 350, desc: "Home style", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv8", name: "Chicken Curry (Half)", price: 400, desc: "Serves 2-3", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv9", name: "Chicken Curry (Full)", price: 700, desc: "Serves 4-5", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv10", name: "Chicken Korma (Portion)", price: 350, desc: "Mild creamy", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv11", name: "Chicken Korma (Half)", price: 400, desc: "Serves 2-3", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv12", name: "Chicken Korma (Full)", price: 700, desc: "Serves 4-5", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv13", name: "Kadhai Chicken (Portion)", price: 350, desc: "Peppers & onions", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv14", name: "Kadhai Chicken (Half)", price: 400, desc: "Serves 2-3", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv15", name: "Kadhai Chicken (Full)", price: 700, desc: "Serves 4-5", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv16", name: "Roasted Lamb Curry (Portion)", price: 350, desc: "Rich lamb", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv17", name: "Roasted Lamb Curry (Half)", price: 450, desc: "Serves 2-3", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] },
            { id: "inv18", name: "Roasted Lamb Curry (Full)", price: 750, desc: "Serves 4-5", available: true, addons: [{name: "Plain Rice", price: 100}, {name: "Jeera Rice", price: 160}] }
        ]
    },
    {
        id: "biryani",
        name: "Biryani",
        items: [
            { id: "bir1", name: "Vegetable Biryani", price: 250, desc: "Aromatic rice with veggies", available: true, addons: [{name: "Raita", price: 100}] },
            { id: "bir2", name: "Egg Biryani", price: 280, desc: "With boiled eggs", available: true, addons: [{name: "Raita", price: 100}] },
            { id: "bir3", name: "Chicken Biryani", price: 300, desc: "With chicken pieces", available: true, addons: [{name: "Raita", price: 100}] },
            { id: "bir4", name: "Lamb Biryani", price: 350, desc: "With tender lamb", available: true, addons: [{name: "Raita", price: 100}] }
        ]
    },
    {
        id: "noodles",
        name: "Noodles & Fried Rice",
        items: [
            { id: "no1", name: "Egg Noodles", price: 280, desc: "Stir fried noodles", available: true },
            { id: "no2", name: "Egg Fried Rice", price: 280, desc: "Classic fried rice", available: true },
            { id: "no3", name: "Chicken Noodles", price: 300, desc: "With chicken", available: true },
            { id: "no4", name: "Chicken Fried Rice", price: 300, desc: "With chicken", available: true },
            { id: "no5", name: "Lamb Noodles", price: 330, desc: "With lamb", available: true },
            { id: "no6", name: "Lamb Fried Rice", price: 330, desc: "With lamb", available: true },
            { id: "no7", name: "Veg Noodles", price: 250, desc: "Vegetarian", available: true },
            { id: "no8", name: "Veg Fried Rice", price: 250, desc: "Vegetarian", available: true }
        ]
    },
    {
        id: "sizzlers",
        name: "Sizzlers (with rice or fries)",
        items: [
            { id: "sz1", name: "Lamb Sizzler", price: 450, desc: "With rice or fries", available: true },
            { id: "sz2", name: "Chicken Sizzler", price: 400, desc: "With rice or fries", available: true },
            { id: "sz3", name: "Vegetable Sizzler", price: 300, desc: "With rice or fries", available: true },
            { id: "sz4", name: "Tofu Sizzler", price: 350, desc: "With rice or fries", available: true },
            { id: "sz5", name: "Paneer Mushroom Sizzler", price: 400, desc: "With rice or fries", available: true }
        ]
    },
    {
        id: "steaks",
        name: "Steaks",
        items: [
            { id: "stk1", name: "Chicken Steak", price: 400, desc: "Ginger sauce, veggies, fries & rice", available: true },
            { id: "stk2", name: "Lamb Steak", price: 450, desc: "Served with avocado salad", available: true },
            { id: "stk3", name: "Tofu Steak", price: 350, desc: "Creamy mushroom sauce & veggies", available: true }
        ]
    },
    {
        id: "enchiladas",
        name: "Enchiladas (served with rice & salad)",
        items: [
            { id: "en1", name: "Chicken Enchilada", price: 350, desc: "Spiced chicken roll", available: true },
            { id: "en2", name: "Lamb Enchilada", price: 370, desc: "Spiced lamb roll", available: true },
            { id: "en3", name: "Vegetable Enchilada", price: 300, desc: "Veggie roll", available: true }
        ]
    },
    {
        id: "italian",
        name: "Italian (Lasagne, Spaghetti, Penne)",
        items: [
            { id: "it1", name: "Carbonara", price: 350, desc: "Chicken, creamy mushroom sauce", available: true },
            { id: "it2", name: "Bolognese", price: 370, desc: "Lamb, fresh tomato sauce, cheese", available: true },
            { id: "it3", name: "Spinach, Mushroom Sauce and Cheese", price: 320, desc: "Veggie classic", available: true },
            { id: "it4", name: "Pomodora", price: 300, desc: "Fresh tomato sauce, cheese, garlic", available: true },
            { id: "it5", name: "Chicken Pasta in Pesto Sauce", price: 350, desc: "Fresh pesto", available: true },
            { id: "it6", name: "Veg Pasta in Pesto Sauce", price: 320, desc: "Fresh pesto", available: true },
            { id: "it7", name: "Creamy Chicken Pasta", price: 350, desc: "Rich cream sauce", available: true },
            { id: "it8", name: "Creamy Lamb Pasta", price: 380, desc: "Rich cream sauce with lamb", available: true }
        ]
    },
    {
        id: "pizza",
        name: "Pizza",
        items: [
            { id: "pz1", name: "Margherita", price: 300, desc: "Cheese and tomato", available: true, addons: [{name: "Extra Cheese", price: 70}, {name: "Mushroom", price: 70}, {name: "Olive", price: 70}, {name: "Paneer", price: 70}, {name: "Chicken", price: 80}] },
            { id: "pz2", name: "Chicken and Mushroom", price: 430, desc: "Topped with chicken and mushrooms", available: true, addons: [{name: "Extra Cheese", price: 70}] },
            { id: "pz3", name: "Onion and Capsicum", price: 400, desc: "Classic veggies", available: true, addons: [{name: "Extra Cheese", price: 70}, {name: "Mushroom", price: 70}, {name: "Olive", price: 70}, {name: "Paneer", price: 70}] },
            { id: "pz4", name: "Olive Pizza", price: 400, desc: "Olives", available: true, addons: [{name: "Extra Cheese", price: 70}, {name: "Mushroom", price: 70}, {name: "Paneer", price: 70}] },
            { id: "pz5", name: "Vegetable Pizza", price: 400, desc: "Garden fresh", available: true, addons: [{name: "Extra Cheese", price: 70}, {name: "Chicken", price: 80}] },
            { id: "pz6", name: "Tuna Olive", price: 430, desc: "Tuna fish with olives", available: true, addons: [{name: "Extra Cheese", price: 70}, {name: "Mushroom", price: 70}] }
        ]
    },
    {
        id: "burgers",
        name: "Burgers (served with fries)",
        items: [
            { id: "bu1", name: "Chicken Burger", price: 370, desc: "Cheese, egg, tomato & cucumber", available: true },
            { id: "bu2", name: "Lamb Burger", price: 400, desc: "Cheese, egg, tomato, cucumber", available: true },
            { id: "bu3", name: "Potato Cheese Burger", price: 350, desc: "Vegetarian patty", available: true },
            { id: "bu4", name: "Grilled Tofu Burger", price: 350, desc: "Tomato, cucumber, capsicum", available: true },
            { id: "bu5", name: "Vegetable Burger", price: 350, desc: "Veggies, potato, mushroom", available: true }
        ]
    },
    {
        id: "israeli",
        name: "Israeli Specials",
        items: [
            { id: "is1", name: "Shakshuka", price: 370, desc: "Poached eggs in tomato sauce", available: true },
            { id: "is2", name: "Falafel Platter", price: 380, desc: "Falafel with dips", available: true },
            { id: "is3", name: "Hummus with Pita Bread", price: 250, desc: "Classic dip", available: true },
            { id: "is4", name: "Labane with Pita Bread", price: 250, desc: "Creamy cheese dip", available: true },
            { id: "is5", name: "Raku’s Place Special Platter", price: 470, desc: "Chef's selection", available: true },
            { id: "is6", name: "Chicken Schnitzel", price: 400, desc: "Fried chicken cutlet", available: true },
            { id: "is7", name: "Sabic Laffa", price: 300, desc: "Wrapped delicacy", available: true },
            { id: "is8", name: "Sabic Plate", price: 350, desc: "Sabic platter", available: true }
        ]
    },
    {
        id: "vegan",
        name: "Vegan Specials (served with rice)",
        items: [
            { id: "vg1", name: "Mixed Veggies with Tofu", price: 300, desc: "Stir fry", available: true },
            { id: "vg2", name: "Tofu Chilly (Dry)", price: 280, desc: "Spicy tofu", available: true },
            { id: "vg3", name: "Tofu Chilly (Gravy)", price: 280, desc: "Spicy tofu in sauce", available: true },
            { id: "vg4", name: "Stir Fried Tofu and Broccoli", price: 250, desc: "Healthy stir fry", available: true },
            { id: "vg5", name: "Grilled Tofu with Mushroom Sauce", price: 300, desc: "Creamy sauce", available: true },
            { id: "vg6", name: "Grilled Tofu with Peanut Sauce & Greens", price: 350, desc: "Nutty sauce", available: true },
            { id: "vg7", name: "Vegan Shakshuka", price: 330, desc: "Plant based shakshuka", available: true },
            { id: "vg8", name: "Vegan Chickpea Tikka Masala", price: 300, desc: "Chickpea curry", available: true },
            { id: "vg9", name: "Tofu Chickpea Curry", price: 300, desc: "With spinach sauce", available: true },
            { id: "vg10", name: "Vegetable & Chickpea Curry", price: 300, desc: "Mixed veggies", available: true },
            { id: "vg11", name: "Pumpkin Chickpea Curry", price: 300, desc: "Sweet pumpkin", available: true },
            { id: "vg12", name: "Veg Thai Green Curry", price: 330, desc: "Coconut based curry", available: true }
        ]
    },
    {
        id: "tibet",
        name: "From The Land of Tibet",
        items: [
            { id: "tb1", name: "Veg Thupka", price: 170, desc: "Noodle soup", available: true },
            { id: "tb2", name: "Chicken Thupka", price: 190, desc: "Noodle soup with chicken", available: true },
            { id: "tb3", name: "Lamb Thupka", price: 220, desc: "Noodle soup with lamb", available: true },
            { id: "tb4", name: "Veg Momos (Steam)", price: 200, desc: "Steamed dumplings", available: true, addons: [{name: "Fried (+₹50)", price: 50}] },
            { id: "tb5", name: "Chicken Momos (Steam)", price: 250, desc: "Steamed dumplings", available: true, addons: [{name: "Fried (+₹50)", price: 50}] },
            { id: "tb6", name: "Lamb Momos (Steam)", price: 300, desc: "Steamed dumplings", available: true, addons: [{name: "Fried (+₹50)", price: 50}] }
        ]
    },
    {
        id: "indian-bread",
        name: "Indian Bread",
        items: [
            { id: "br1", name: "Plain Naan", price: 70, desc: "Tandoori bread", available: true },
            { id: "br2", name: "Butter Naan", price: 90, desc: "Buttered naan", available: true },
            { id: "br3", name: "Cheese Garlic Naan", price: 150, desc: "Stuffed naan", available: true },
            { id: "br4", name: "Garlic Naan", price: 120, desc: "Garlic flavored", available: true },
            { id: "br5", name: "Lachha Parantha", price: 120, desc: "Layered bread", available: true },
            { id: "br6", name: "Plain Roti", price: 20, desc: "Whole wheat", available: true },
            { id: "br7", name: "Butter Roti", price: 30, desc: "Buttered roti", available: true }
        ]
    },
    {
        id: "tandoori",
        name: "Tandoori Veg / Non-Veg",
        items: [
            { id: "td1", name: "Paneer Tikka", price: 470, desc: "Grilled paneer", available: true },
            { id: "td2", name: "Paneer Mushroom Tikka", price: 500, desc: "Grilled paneer & mushroom", available: true },
            { id: "td3", name: "Tofu Tikka", price: 450, desc: "Grilled tofu", available: true },
            { id: "td4", name: "Tandoori Chicken (Half)", price: 500, desc: "Spiced chicken", available: true },
            { id: "td5", name: "Tandoori Chicken (Full)", price: 750, desc: "Spiced chicken", available: true },
            { id: "td6", name: "Tandoori Chicken Tikka", price: 500, desc: "Boneless chicken", available: true },
            { id: "td7", name: "Malai Tandoori Chicken", price: 500, desc: "Creamy chicken", available: true },
            { id: "td8", name: "Chicken Seekh Kabab", price: 450, desc: "Minced chicken skewers", available: true },
            { id: "td9", name: "Lamb Seekh Kabab", price: 500, desc: "Minced lamb skewers", available: true }
        ]
    },
    {
        id: "desserts",
        name: "Desserts",
        items: [
            { id: "ds1", name: "Hello To The King", price: 300, desc: "Special dessert", available: true },
            { id: "ds2", name: "Hello To The Queen", price: 280, desc: "Special dessert", available: true },
            { id: "ds3", name: "Bhagsu Cake", price: 60, desc: "Local favorite", available: true },
            { id: "ds4", name: "Milky Bar Chapati", price: 150, desc: "Sweet Indian treat", available: true },
            { id: "ds5", name: "Nutella Banana Pancake", price: 220, desc: "Sweet pancake", available: true }
        ]
    }
];