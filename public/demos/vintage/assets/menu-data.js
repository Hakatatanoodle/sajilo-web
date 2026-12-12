/* Vintage Dé Home — menu transcription
   Source: photographs of the printed food and beverage menus (photo/ 07, 08, 12, 17).
   Names, descriptions and prices are transcribed as printed. Do not "correct"
   unfamiliar spellings without checking the physical menu again. */

window.VINTAGE_MENU = {
  currency: "NPR",
  taxNote: "All prices are in Nepali Rupees and include all applicable taxes.",
  menuNote:
    "The printed menu does not use dietary symbols. Please ask the team about allergies, dietary needs and anything you are unsure of.",
  hoursNote: "Opening hours: 7 AM to 10 PM, every day.",
  modes: [
    {
      id: "kitchen",
      label: "The Kitchen",
      kicker: "Lunch & dinner",
      title: "From the kitchen",
      copy:
        "Familiar favourites, open-fire plates and a few long-table dishes. The printed menu is the source for every name and price below.",
      categories: [
        {
          id: "small-plates",
          label: "Small Plates",
          image: "menu-small",
          blurb: "Cold starters, soup and hot appetisers — the first things to land on the table.",
          groups: [
            {
              label: "Cold Starter",
              items: [
                {
                  name: "Mixed Green Salad",
                  price: 550,
                  desc:
                    "A vibrant blend of mixed greens, cucumber, sundried tomatoes, apples, walnuts, and pomegranate, finished with a tangy balsamic dressing."
                },
                {
                  name: "Caesar Salad with Grilled Chicken Breast",
                  price: 599,
                  desc:
                    "Grilled chicken breast with crunchy lettuce tossed in Caesar dressing, topped with toasted croutons, cheese, and bacon bits."
                }
              ]
            },
            {
              label: "Something Hot Liquid",
              items: [
                {
                  name: "Cream Mushroom Soup",
                  price: 499,
                  desc: "Sautéed mushroom and onion simmered with creamy soup stock. Served with bread"
                },
                {
                  name: "Basil Infused Tomato Soup",
                  price: 450,
                  desc: "Basil, herbs and garlic infuse tomato soup serve with Garlic bread"
                }
              ]
            },
            {
              label: "Hot Appetizer",
              items: [
                {
                  name: "Vintage Spicy Chicken Wings",
                  price: 599,
                  desc: "Secret recipe served with tomato chili sauce"
                },
                {
                  name: "Asian-style Spicy Prawn",
                  price: 799,
                  desc: "Prawn with Asian-style spicy sauce, mushroom, pairing with brioche bread."
                },
                {
                  name: "Vintage Nachos",
                  price: 550,
                  desc:
                    "Fried corn chips topped with melted cheese, shredded lettuce. Served with tomato salsa, guacamole and sour cream."
                },
                {
                  name: "French Fries",
                  price: 450,
                  desc: "Crispy French fries, served with chili tomato mayo sauce."
                }
              ]
            }
          ]
        },
        {
          id: "local",
          label: "Local Favourites",
          image: "menu-small",
          blurb: "Nepali comfort food, grilled and tossed to order.",
          groups: [
            {
              label: "Local Favourites",
              items: [
                {
                  name: "Mustang Aloo",
                  price: 450,
                  desc:
                    "A classic Himalayan-style potato, lightly spiced and stir-fried with Nepalese herbs, comforting flavor."
                },
                {
                  name: "Chicken Choila",
                  price: 550,
                  desc:
                    "Classic grilled chicken tossed with Nepali served warm, an ideal pairing with drinks."
                },
                {
                  name: "Chicken Chili",
                  price: 550,
                  desc:
                    "Crispy fried chicken pieces wok-tossed in a spicy, tangy chili sauce with onions and hot peppers."
                },
                {
                  name: "Paneer Chilly",
                  price: 599,
                  desc:
                    "Golden-fried paneer cubes sautéed with hot peppers, onions, and a vibrant chili sauce."
                }
              ]
            }
          ]
        },
        {
          id: "burgers",
          label: "Burgers & Wraps",
          image: "menu-grill",
          blurb: "Burgers, club sandwiches, quesadillas and wraps, served with the usual comforts.",
          groups: [
            {
              label: "Burgers, Sandwich & Wrap",
              items: [
                {
                  name: "Secret Grilled Chicken Burger",
                  price: 650,
                  desc:
                    "Tender grilled chicken dressed with secret chili mayo sauce, served with burger bun and fries."
                },
                {
                  name: "Pesto Chicken Club",
                  price: 599,
                  desc:
                    "Italian twist. Simply layers of roast chicken, bacon, fried egg, pesto sauce, slice cheese, crisp salad condiment served on freshly baked bread"
                },
                {
                  name: "Chicken Quesadilla",
                  price: 599,
                  desc:
                    "Pan-fried tortillas filled with grilled chicken, bell peppers and mozzarella cheese. Served with tomato salsa, guacamole, and sour cream."
                },
                {
                  name: "Chicken Caesar Salad Wrap",
                  price: 599,
                  desc:
                    "Soft tortilla bread with fresh lettuce, grilled chicken, with bacon bits, Caesar Dressing, slice cheese, that's the perfect combination"
                }
              ]
            }
          ]
        },
        {
          id: "momo",
          label: "Mo:Mo",
          image: "menu-momo",
          blurb:
            "Cooked to perfection — steamed, kothey, or jhol. Served with our signature tomato-timur chutney & hot chilli sauce.",
          groups: [
            {
              label: "Mo:Mo",
              items: [
                { name: "Vegetable", price: 249, desc: "" },
                { name: "Chicken", price: 299, desc: "" },
                { name: "Pork", price: 349, desc: "" }
              ]
            }
          ]
        },
        {
          id: "pizza",
          label: "Vintage Pizza",
          image: "menu-pizza",
          blurb: "Tomato sauce, mozzarella and a handful of rocket — pizzas built for sharing.",
          groups: [
            {
              label: "Vintage Pizza",
              items: [
                {
                  name: "Pizza Margherita",
                  price: 799,
                  desc: "Tomato Sauce, Mozzarella cheese, Basil & rocket leaves"
                },
                {
                  name: "Pizza à la Fungi",
                  price: 899,
                  desc: "Tomato sauce, olives, fresh mushrooms & rocket leaves"
                },
                {
                  name: "Classic Hawaiian",
                  price: 999,
                  desc:
                    "Tomato sauce, Mozzarella, Ham, pineapple, green peppers & rocket leaves"
                },
                {
                  name: "Cowboy Pizza",
                  price: 1099,
                  desc:
                    "Tomato Sauce, Cheddar and mozzarella Cheese, pepperoni, sausage, mushroom, black olive & rocket leaves"
                },
                {
                  name: "Meat Lover's",
                  price: 1280,
                  desc:
                    "Tomato sauce, Mozzarella, bacon, chicken, pepperoni, sausage & rockets leaves"
                }
              ]
            }
          ]
        },
        {
          id: "pasta",
          label: "Classic Pasta",
          image: "menu-pasta",
          blurb: "Pasta tossed to order, from tomato and basil to carbonara and prawn aglio e olio.",
          groups: [
            {
              label: "Classic Pasta",
              items: [
                {
                  name: "Penne Tomato Basil",
                  price: 650,
                  desc: "Penne with tomato sauce, fresh basil, olives, cheese & rocket leaves"
                },
                {
                  name: "Classic Fettuccine Carbonara",
                  price: 750,
                  desc: "Fettuccine with mushroom, bacon, cream, egg yolk, and cheese"
                },
                {
                  name: "Spaghetti Prawn Aglio e Olio",
                  price: 999,
                  desc:
                    "Spaghetti tossed with sautéed Shrimp, Olive Oil, Garlic, Chilly Flakes & Parsley"
                }
              ]
            }
          ]
        },
        {
          id: "ramen",
          label: "Ramen",
          image: "menu-ramen",
          blurb: "Homemade noodles, rich broths and a soft-boiled egg.",
          groups: [
            {
              label: "Japanese Style Ramen",
              items: [
                {
                  name: "Tender Pork Ribs Ramen",
                  price: 799,
                  desc:
                    "Homemade noodles with soft, braised pork tender ribs, served with cabbage, pak choi, and a rich miso-pork broth. Topped with a soft-boiled egg."
                },
                {
                  name: "Signature Chashu Pork Belly Ramen",
                  price: 799,
                  desc:
                    "Homemade noodles with slow-braised pork belly in a rich, creamy miso-pork broth, seasonal greens, and a soft-boiled egg."
                },
                {
                  name: "Chicken Teriyaki Ramen",
                  price: 750,
                  desc:
                    "Homemade noodles topped with teriyaki-grilled chicken, oyster mushrooms, broccoli, and a rich miso-chicken broth. Topped with a soft-boiled egg."
                },
                {
                  name: "Veggie Ramen",
                  price: 699,
                  desc:
                    "Homemade noodles in a miso-wakame vegetarian broth with mixed vegetables, tofu, mushrooms, sprouts, and seasonal greens. Topped with a soft-boiled egg."
                }
              ]
            }
          ]
        },
        {
          id: "grill",
          label: "The Grill",
          image: "menu-grill",
          blurb: "Roasted, marinated and cooked over the fire — served with potatoes and seasonal vegetables.",
          groups: [
            {
              label: "Grilled from the Sea & Land",
              items: [
                {
                  name: "Roasted Fish with Citrus Butter Sauce",
                  price: 799,
                  desc:
                    "Roasted Local fish with citrus butter sauce, served with seasonal vegetables and broccoli puree"
                },
                {
                  name: "Roasted Chicken with Honey Mustard",
                  price: 799,
                  desc:
                    "Marinated Roasted chicken with honey mustard. Served with mashed potato and mixed vegetables"
                },
                {
                  name: "Kansas City-Style BBQ Spare Ribs",
                  price: 1099,
                  desc:
                    "Marinated for 16 hours and oven-roasted, served with herbs potatoes and mixed vegetables."
                },
                {
                  name: "Pork Belly Madness",
                  price: 999,
                  desc:
                    "Tender, melt-in-your-mouth pork belly, expertly roasted to perfection, accompanied by velvety mashed potatoes and seasonal vegetables."
                }
              ]
            }
          ]
        },
        {
          id: "desserts",
          label: "Sweet Temptation",
          image: "menu-dessert",
          blurb: "A short, warm finish — cheesecake, apple pie and a brownie with ice cream.",
          groups: [
            {
              label: "Sweet Temptation",
              items: [
                {
                  name: "New York Cheesecake",
                  price: 650,
                  desc: "Classic cheese cake, berries sauce, cracker crumbs, and seasonable berries."
                },
                {
                  name: "Mustang Apple Pie",
                  price: 650,
                  desc:
                    "A classic pie filled with Mustang apples and baked to golden perfection. Served warm with a scoop of vanilla ice cream."
                },
                {
                  name: "Walnut & Chocolate Brownie",
                  price: 550,
                  desc: "A rich chocolate and walnuts brownie served warm with ice cream."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "breakfast",
      label: "Breakfast",
      kicker: "Served 7 AM – 10 AM",
      title: "Slow mornings",
      copy:
        "Breakfast is served from 7 AM to 10 AM. Set plates, pancakes, French toast and eggs, with coffee or fresh juice.",
      categories: [
        {
          id: "set-breakfast",
          label: "Set Breakfast",
          image: "menu-breakfast",
          blurb: "Two set breakfasts, both with bakery, fruit and your choice of coffee, juice or tea.",
          groups: [
            {
              label: "Set Breakfast",
              items: [
                {
                  name: "Continental Breakfast",
                  price: 699,
                  desc:
                    "Morning Bakery: Slice toast, butter, cereal with milk, jam & honey. Fresh fruits with yoghurt. Choice of Freshly Brewed Coffee or Fresh Juice or Tea"
                },
                {
                  name: "American Breakfast",
                  price: 850,
                  desc:
                    "Morning Bakery: Slice toast, butter, jam & honey. Two eggs any style with grilled bacon & chicken sausage. Served with grilled tomato, garlic rosemary potato, stir-fry mushroom. Fresh fruit plate & yoghurt. Choice of Freshly Brewed Coffee or Fresh Juice or Tea"
                }
              ]
            }
          ]
        },
        {
          id: "pancakes",
          label: "Pancake & Waffle",
          image: "menu-breakfast",
          blurb: "Buckwheat and AP flour, whipped butter, honey and fruit coulis.",
          groups: [
            {
              label: "Pancake & Waffle",
              items: [
                {
                  name: "Golden Pancake",
                  price: 499,
                  desc: "Buckwheat & AP flour, whipped butter, honey and blueberry coulis"
                },
                {
                  name: "Belgian Waffle",
                  price: 499,
                  desc:
                    "Golden and crisp with Buckwheat & AP flour, whipped butter, Honey and berries coulis"
                }
              ]
            }
          ]
        },
        {
          id: "toast-eggs",
          label: "Toast & Eggs",
          image: "menu-breakfast",
          blurb: "French toast, eggs Benedict and eggs any style.",
          groups: [
            {
              label: "Toast & Eggs",
              items: [
                {
                  name: "Peanut Butter French Toast",
                  price: 500,
                  desc: "Classic French toast with peanut butter, Honey and berries coulis"
                },
                {
                  name: "Strawberry French Toast",
                  price: 499,
                  desc: "Classic French toast with strawberry, Honey and berries coulis"
                },
                {
                  name: "Egg Benedict",
                  price: 550,
                  desc:
                    "Smoked ham, rustic bread, hollandaise sauce, tomato, mushroom, sautéed potato"
                },
                {
                  name: "Two Eggs any Style",
                  price: 299,
                  desc: "Pan-fried, scrambled, omelet poached, boiled (5/7/10 mins)"
                }
              ]
            }
          ]
        },
        {
          id: "toastie",
          label: "Breakfast Toastie",
          image: "menu-breakfast",
          blurb: "Grilled sandwiches on freshly baked bread.",
          groups: [
            {
              label: "Breakfast Toastie",
              items: [
                {
                  name: "Grilled Chicken Sandwich",
                  price: 699,
                  desc:
                    "Grilled chicken, tomato, onion, gherkin, and lettuce on freshly baked bread"
                },
                {
                  name: "Avocado Cheese Toast",
                  price: 650,
                  desc: "Crispy toast topped with melted cheese and fresh avocado."
                }
              ]
            }
          ]
        },
        {
          id: "healthy",
          label: "Healthy Options",
          image: "menu-breakfast",
          blurb: "Porridge and a fresh fruit bowl for a lighter start.",
          groups: [
            {
              label: "Healthy Options",
              items: [
                {
                  name: "Hot Oatmeal Porridge",
                  price: 499,
                  desc: "Cooked in milk, served with honey & dry nuts"
                },
                {
                  name: "Fresh Fruits Bowl",
                  price: 499,
                  desc:
                    "A fresh fruit bowl featuring seasonal fruits offers a vibrant, naturally sweet, and refreshing taste."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "bar",
      label: "The Bar",
      kicker: "Cocktails, coffee & cellar",
      title: "At the bar",
      copy:
        "Classic cocktails, vintage mocktails, coffee, wine and a deep spirits shelf. Every price is taken from the printed beverage menu.",
      categories: [
        {
          id: "cocktails",
          label: "Cocktails",
          image: "menu-cocktail",
          blurb: "Classic and signature cocktails, mixed to order.",
          groups: [
            {
              label: "Classic",
              items: [
                {
                  name: "Old Fashioned",
                  price: 750,
                  desc: "Bourbon Whisky, Angostura Bitters, Sugar, Orange Twist"
                },
                {
                  name: "Martini",
                  price: 750,
                  desc: "Gin/Vodka, Dry Vermouth, Lemon Twist, Olive"
                },
                {
                  name: "Margarita",
                  price: 750,
                  desc: "Tequila, Sugar Syrup, Triple Sec, Lime Juice, Salt Rim"
                },
                {
                  name: "Mojito",
                  price: 750,
                  desc: "White Rum, Fresh Mint, Lime Juice, Sugar, Soda"
                },
                {
                  name: "Whisky Sour",
                  price: 750,
                  desc: "Whisky, Lemon Juice, Sugar, Egg White"
                },
                {
                  name: "Long Island Ice Tea",
                  price: 999,
                  desc: "Vodka, Tequila, White Rum, Triple Sec, Gin, Cola"
                }
              ]
            },
            {
              label: "Signature",
              items: [
                {
                  name: "Tropical Mojito",
                  price: 750,
                  desc:
                    "White Rum, Tropical Fruit / Lemon Muddle, Mint, Sugar, Lime, Soda"
                },
                {
                  name: "Espresso Martini",
                  price: 750,
                  desc: "Vodka, Espresso, Coffee Liqueur"
                },
                {
                  name: "Vintage Sangria",
                  price: 750,
                  desc:
                    "Dry Red Wine, Fresh Fruit Chop, Orange Juice or Triple Sec, Sugar"
                }
              ]
            }
          ]
        },
        {
          id: "mocktails",
          label: "Vintage Mocktails",
          image: "menu-juice",
          blurb: "Fresh fruit, herbs and soda — all of the ritual, none of the spirit.",
          groups: [
            {
              label: "Vintage Mocktails",
              items: [
                {
                  name: "Berry Bliss",
                  price: 450,
                  desc: "Cranberry Juice, Strawberry Juice, Lime Juice, Basil, Tonic Water"
                },
                {
                  name: "Mango Tango",
                  price: 450,
                  desc:
                    "Mango Juice, Mango Crush, Lime Juice, Ginger Muddle, Basil, Ginger Ale"
                },
                {
                  name: "Coco Fizz",
                  price: 450,
                  desc: "Coconut Syrup, Pineapple Juice, Lime Juice, Soda"
                },
                {
                  name: "Vintage Mojito",
                  price: 450,
                  desc:
                    "Mint, Lemon, Tropical Fruit Crush, Passion Fruit Syrup, Sugar, Soda"
                }
              ]
            }
          ]
        },
        {
          id: "coffee",
          label: "Coffee & Tea",
          image: "menu-coffee",
          blurb: "Espresso, cappuccino, latte and a loose-leaf tea selection.",
          groups: [
            {
              label: "Hot Espresso Based",
              items: [
                {
                  name: "Americano",
                  prices: [
                    { label: "Single", value: 230 },
                    { label: "Double", value: 250 }
                  ]
                },
                { name: "Cappuccino", price: 260 },
                { name: "Café Latte", price: 260 },
                { name: "Espresso", price: 160 },
                { name: "Double Shot Espresso", price: 200 },
                { name: "Café Mocha", price: 320 }
              ]
            },
            {
              label: "Tea",
              items: [
                { name: "Milk Tea", price: 150 },
                {
                  name: "Rakura Selection",
                  price: 140,
                  desc: "Black, Green, Earl Grey, Pepper Mint, Chamomile, Jasmine"
                }
              ]
            }
          ]
        },
        {
          id: "smoothies",
          label: "Smoothies & Juice",
          image: "menu-juice",
          blurb: "Cold-pressed juice, fruit smoothies and lassi.",
          groups: [
            {
              label: "Smoothie",
              items: [
                {
                  name: "Lose Weight",
                  price: 450,
                  desc: "Orange, Pineapple, Ginger, Lemon, Pomegranate"
                },
                {
                  name: "Seasonal Fruit Smoothies",
                  price: 450,
                  desc: "Mango / Papaya / Banana"
                },
                {
                  name: "Lassi",
                  price: 250,
                  desc: "Sweet / Plain / Masala"
                }
              ]
            },
            {
              label: "Fresh Juice",
              items: [
                { name: "ABC Juice", price: 450 },
                { name: "Pineapple", price: 399 },
                { name: "Orange", price: 399 },
                { name: "Watermelon", price: 399 }
              ]
            }
          ]
        },
        {
          id: "beer",
          label: "Beer",
          image: "menu-pour",
          blurb: "Bottled and draft beer, poured cold.",
          groups: [
            {
              label: "Beer",
              items: [
                { name: "Barahsinghe", price: 750 },
                { name: "Carlsberg", price: 750 },
                { name: "Tuborg", price: 650 },
                { name: "Gorkha Pilsner/Strong", price: 650 },
                { name: "Somersby", price: 300 }
              ]
            },
            {
              label: "Draft Beer",
              items: [
                { name: "Khumbu Kusch", price: 599 },
                { name: "Himalayan Red", price: 599 },
                { name: "Nepal IPA", price: 650 }
              ]
            }
          ]
        },
        {
          id: "wine",
          label: "Wine",
          image: "menu-pour",
          blurb: "Sparkling, rosé, white and red — served by the bottle or glass as listed.",
          groups: [
            {
              label: "Sparkling Wine",
              items: [
                { name: "Bottega Stardust", price: 29000 },
                { name: "Bottega Gold", price: 12300 },
                { name: "Bottega Millesimato Spumante Brut", price: 4900 }
              ]
            },
            {
              label: "Rosé Wine",
              items: [{ name: "Calvet Celebration Rosé, France", price: 6500 }]
            },
            {
              label: "White Wine",
              items: [
                {
                  name: "Sauvignon Blanc, El Chivo, Chile",
                  prices: [{ label: "500G", value: 2700 }]
                },
                { name: "Bottega Pinot Grigio, Italy", price: 3600 },
                {
                  name: "Bottega Moscato",
                  prices: [{ label: "750G", value: 3700 }]
                },
                { name: "Jacob's Creek Chardonnay", price: 3000 },
                { name: "Pataleban Ashish", price: 1650 }
              ]
            },
            {
              label: "Red Wine",
              items: [
                {
                  name: "Cabernet Sauvignon, El Chivo, Chile",
                  prices: [{ label: "500G", value: 2700 }]
                },
                { name: "Bottega, Merlot, Italy", price: 3600 },
                { name: "Jacob's Creek Pinot Noir", price: 3800 },
                { name: "Pataleban Kaule", price: 1650 }
              ]
            }
          ]
        },
        {
          id: "spirits",
          label: "Spirits",
          image: "menu-pour",
          blurb: "Vodka, bourbon, single malt, blended Scotch, gin, rum, tequila and domestic liquor. Prices as printed: 60 ml and bottle.",
          groups: [
            {
              label: "Vodka",
              items: [
                { name: "Ciroc 750ml", prices: [{ label: "60 ml", value: 1080 }, { label: "Bottle", value: 13500 }] },
                { name: "Grey Goose 1L", prices: [{ label: "60 ml", value: 1150 }, { label: "Bottle", value: 19250 }] },
                { name: "Absolute 1L", prices: [{ label: "60 ml", value: 630 }, { label: "Bottle", value: 9900 }] },
                { name: "Nude 750ml", prices: [{ label: "60 ml", value: 330 }, { label: "Bottle", value: 3300 }] },
                { name: "8848 750ml", prices: [{ label: "60 ml", value: 350 }, { label: "Bottle", value: 3400 }] }
              ]
            },
            {
              label: "Bourbon",
              items: [
                { name: "Markers Mark 1L", prices: [{ label: "60 ml", value: 950 }, { label: "Bottle", value: 15820 }] },
                { name: "Jack Daniel's 1L", prices: [{ label: "60 ml", value: 720 }, { label: "Bottle", value: 11760 }] },
                { name: "Jim Beam White 1L", prices: [{ label: "60 ml", value: 690 }, { label: "Bottle", value: 11420 }] }
              ]
            },
            {
              label: "Single Malt",
              items: [
                { name: "Glenfiddich 12 Years 750ml", prices: [{ label: "60 ml", value: 1250 }, { label: "Bottle", value: 15330 }] },
                { name: "Glenlivet 12 Years 750ml", prices: [{ label: "60 ml", value: 1200 }, { label: "Bottle", value: 14600 }] },
                { name: "The Macallan Double Cask 12 Years 700ml", prices: [{ label: "60 ml", value: 1400 }, { label: "Bottle", value: 16300 }] }
              ]
            },
            {
              label: "Blended Scotch",
              items: [
                { name: "Johnnie Walker Black Label 1L", prices: [{ label: "60 ml", value: 790 }, { label: "Bottle", value: 12350 }] },
                { name: "Johnnie Walker Double Black 1L", prices: [{ label: "60 ml", value: 900 }, { label: "Bottle", value: 14650 }] },
                { name: "Johnnie Walker Blue Label 1L", prices: [{ label: "60 ml", value: 4500 }, { label: "Bottle", value: 73800 }] },
                { name: "Chivas Regal 12 Years 1L", prices: [{ label: "60 ml", value: 790 }, { label: "Bottle", value: 12350 }] },
                { name: "Chivas Regal 18 Years 1L", prices: [{ label: "60 ml", value: 2030 }, { label: "Bottle", value: 31000 }] }
              ]
            },
            {
              label: "Gin",
              items: [
                { name: "Gordons 1L", prices: [{ label: "60 ml", value: 590 }, { label: "Bottle", value: 9800 }] },
                { name: "Bombay Sapphire 1L", prices: [{ label: "60 ml", value: 999 }, { label: "Bottle", value: 16550 }] }
              ]
            },
            {
              label: "Rum",
              items: [
                { name: "CAPTAIN MORGAN Spiced Gold 1L", prices: [{ label: "60 ml", value: 590 }, { label: "Bottle", value: 9600 }] },
                { name: "Khukri 750ml", prices: [{ label: "60 ml", value: 350 }, { label: "Bottle", value: 3200 }] },
                { name: "Khukri White 750ml", prices: [{ label: "60 ml", value: 390 }, { label: "Bottle", value: 3300 }] }
              ]
            },
            {
              label: "Tequila",
              items: [
                { name: "Jose Cuervo Gold", prices: [{ label: "60 ml", value: 1000 }, { label: "Bottle", value: 9800 }] },
                { name: "Jose Cuervo Silver", prices: [{ label: "60 ml", value: 950 }, { label: "Bottle", value: 9500 }] }
              ]
            },
            {
              label: "Liquor / Digestive",
              items: [
                { name: "Jägermeister 750ml", prices: [{ label: "60 ml", value: 730 }, { label: "Bottle", value: 8400 }] },
                { name: "Baileys Original Irish Cream 1L", prices: [{ label: "60 ml", value: 690 }, { label: "Bottle", value: 10500 }] },
                { name: "Kahlua 1L", prices: [{ label: "60 ml", value: 690 }, { label: "Bottle", value: 10500 }] }
              ]
            },
            {
              label: "Domestic Liquor",
              items: [
                { name: "Gurkhas & Guns 750ml", prices: [{ label: "60 ml", value: 390 }, { label: "Bottle", value: 4530 }] },
                { name: "Old Durbar Reserve 750ml", prices: [{ label: "60 ml", value: 350 }, { label: "Bottle", value: 4200 }] },
                { name: "Old Durbar Black Chimney 750ml", prices: [{ label: "60 ml", value: 490 }, { label: "Bottle", value: 5300 }] },
                { name: "Signature Rare Aged 750ml", prices: [{ label: "60 ml", value: 320 }, { label: "Bottle", value: 3700 }] }
              ]
            }
          ]
        },
        {
          id: "soft",
          label: "Soft Drinks",
          image: "menu-juice",
          blurb: "Mixers, water and soft drinks.",
          groups: [
            {
              label: "Soft Drinks",
              items: [
                { name: "Red Bull", price: 300 },
                { name: "Soda", price: 250 },
                { name: "Perrier", price: 300 },
                { name: "Spring Water", price: 120 },
                { name: "Coke", price: 120 },
                { name: "Sprite", price: 120 },
                { name: "Fanta", price: 120 }
              ]
            }
          ]
        },
        {
          id: "tobacco",
          label: "Tobacco",
          image: null,
          blurb: "Tobacco is listed on the printed beverage menu.",
          groups: [
            {
              label: "Tobacco",
              items: [
                { name: "Surya (Red/Light)", price: "500 / 45" },
                { name: "Shikhar Ice", price: "450 / 40" }
              ]
            }
          ]
        }
      ]
    }
  ]
};
