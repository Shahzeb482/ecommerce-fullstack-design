/* export const products = [
  // ─────────────────────────────────────────────────────────────────────────
  // 1. Wireless Headphones
  //    Black  → confirmed dark over-ear headphones (3 unique images)
  //    White  → confirmed white/cream headphones    (3 unique images)
  //    Red    → confirmed red headphones            (3 unique images, no overlap)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "1",
    title: "Wireless Headphones",
    price: 129.99,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?auto=format&fit=crop&w=800&q=80",
        ],
      },
      White: {
        images: [
          "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Red: {
        // FIX: was reusing Black images — replaced with red-specific headphone photos
        images: [
          "https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Immersive audio with comfort-fit ear cups and active noise cancelling for focus anywhere.",
    category: "electronics",
    sizes: ["S", "M", "L"],
    rating: 4.6,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 2. Smart Watch Pro
  //    Black  → dark-dial smartwatch images         (3 unique images)
  //    Silver → silver/steel watch images            (3 unique images)
  //    Gold   → gold/rose-gold watch images          (3 unique images, no overlap with Black)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "2",
    title: "Smart Watch Pro",
    price: 89.0,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Silver: {
        images: [
          "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1617043983671-adcd95a0db0c?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Gold: {
        // FIX: was reusing Black images (1508685096489 & 1523275335684) — replaced with gold watch photos
        images: [
          "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1541778480-fc1752bbc2a9?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1745995592673-846b58525011?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Track workouts, health stats, and notifications with a clean, modern design and long battery life.",
    category: "electronics",
    sizes: ["S", "M", "L"],
    rating: 4.4,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 3. Minimal Leather Backpack
  //    Black → dark/black leather backpack           (3 unique images)
  //    Brown → brown leather backpack                (3 unique images)
  //    Tan   → light tan/camel leather backpack      (3 unique images, no overlap)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "3",
    title: "Minimal Leather Backpack",
    price: 74.5,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1667411424961-a942201b77ad?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Brown: {
        images: [
          "https://images.unsplash.com/photo-1622560257067-108402fcedc0?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1548036194-4f16ce2e9be0?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Tan: {
        // FIX: was entirely reusing Brown images — replaced with distinct tan/camel-toned backpack photos
        images: [
          "https://images.unsplash.com/photo-1601987078664-863b07dc0907?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1473188588951-666fce8e7c68?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1667411424961-a942201b77ad?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1667411424961-a942201b77ad?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "A clean everyday backpack with durable materials and enough space for laptop + essentials.",
    category: "fashion",
    sizes: ["S", "M", "L"],
    rating: 4.7,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 4. Lightweight Running Shoes
  //    Black → dark/black athletic shoes             (3 unique images)
  //    White → white/light athletic shoes            (3 unique images)
  //    Blue  → blue athletic shoes                   (3 unique images)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "4",
    title: "Lightweight Running Shoes",
    price: 59.99,
    colorOptions: {
      Black: {
        // FIX: photo-1542291026 is a bright ORANGE Nike shoe — removed.
        //       Replaced with confirmed dark/black running shoe images.
        images: [
          "https://images.unsplash.com/photo-1557330359-ffb0deed6163?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1490473348213-0655874ee3f1?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80",
        ],
      },
      White: {
        images: [
          "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Blue: {
        images: [
          "https://images.unsplash.com/photo-1556906781-9a412961a28c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1605408499391-6368c628ef42?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1581093577421-f561a654a353?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Breathable comfort and responsive cushioning designed for daily runs and long walks.",
    category: "sports",
    sizes: ["S", "M", "L"],
    rating: 4.3,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 5. Compact Bluetooth Speaker
  //    Black → dark/black speaker images             (3 unique images)
  //    White → white/light speaker images            (3 unique images)
  //    Red   → red speaker images                    (3 unique images, no overlap)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "5",
    title: "Compact Bluetooth Speaker",
    price: 39.99,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
        ],
      },
      White: {
        images: [
          "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Red: {
        // FIX: was entirely reusing Black images — replaced with red/colorful portable speaker photos
        images: [
          "https://images.unsplash.com/photo-1564424224827-cd24b8915874?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1535406208535-1429839cfd13?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Portable speaker with punchy sound, easy pairing, and a durable build for indoor/outdoor use.",
    category: "electronics",
    sizes: ["S", "M", "L"],
    rating: 4.2,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 6. Warm Desk Lamp
  //    MAJOR FIX: all 3 colors were using the EXACT same 3 images just shuffled.
  //    Black → dark/matte lamp images                (3 unique images)
  //    White → white/minimal lamp images             (3 unique images)
  //    Gold  → brass/gold-tone lamp images           (3 unique images)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "6",
    title: "Warm Desk Lamp",
    price: 24.99,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1607616432061-1e48baed88fb?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1766411503489-c6fe7b008bd6?auto=format&fit=crop&w=800&q=80",
        ],
      },
      White: {
        images: [
          "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1572635196184-84e35138cf62?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Gold: {
        images: [
          "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1484154218962-a197022b6a28?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513506003901-1e6a35b6f94a?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Soft warm light for focused work. Minimal silhouette that fits modern desks and cozy rooms.",
    category: "home",
    sizes: ["S", "M", "L"],
    rating: 4.5,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 7. Premium Cotton Hoodie  ✅ Already correctly mapped — no changes needed
  //    Black → dark hoodie images
  //    Gray  → gray hoodie images
  //    White → white hoodie images
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "7",
    title: "Premium Cotton Hoodie",
    price: 44.0,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1556821840-3a63f15732ce?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Gray: {
        images: [
          "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1559436194-ec317a4bafeb?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1571339388423-841d75a95f2f?auto=format&fit=crop&w=800&q=80",
        ],
      },
      White: {
        images: [
          "https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f15732ce?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f15732ce?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Heavyweight comfort with a clean fit — easy layering, premium feel, everyday durability.",
    category: "fashion",
    sizes: ["S", "M", "L"],
    rating: 4.1,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 8. Stainless Steel Water Bottle  ✅ Already correctly mapped — no changes
  //    Black → matte black bottle images
  //    White → white/light bottle images
  //    Green → green bottle images
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "8",
    title: "Stainless Steel Water Bottle",
    price: 18.5,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1553531384-411a247ccd73?auto=format&fit=crop&w=800&q=80",
        ],
      },
      White: {
        images: [
          "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1605522469906-3fe226b356bc?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Green: {
        images: [
          "https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1553531384-411a247ccd73?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Keeps drinks cold or hot for hours with a leak-resistant lid and clean matte finish.",
    category: "sports",
    sizes: ["S", "M", "L"],
    rating: 4.8,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 9. Mechanical Keyboard (Tactile)
  //    MAJOR FIX: all 3 colors were using the EXACT same 3 images just shuffled.
  //    Black → dark RGB mechanical keyboard images   (3 unique images)
  //    White → white/light keyboard images           (3 unique images)
  //    Gray  → gray/neutral keyboard images          (3 unique images)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "9",
    title: "Mechanical Keyboard (Tactile)",
    price: 99.0,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1541140532154-b174497cd992?auto=format&fit=crop&w=800&q=80",
        ],
      },
      White: {
        images: [
          "https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1595225476474-63038da0b5b7?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Gray: {
        images: [
          "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1609557927087-e3bad0f0e872?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1626600989289-3b98adcb3dc3?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541140532154-b174497cd992?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Crisp tactile switches and a sturdy frame for fast, satisfying typing — ideal for work and gaming.",
    category: "electronics",
    sizes: ["S", "M", "L"],
    rating: 4.6,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 10. UV Protection Sunglasses
  //     Black → black-frame sunglasses images        (3 unique images)
  //     Brown → brown/tortoise-frame images          (3 unique images)
  //     Clear → clear/transparent-frame images       (3 unique images, no overlap)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "10",
    title: "UV Protection Sunglasses",
    price: 22.99,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1567333126229-db29200c25f1?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Brown: {
        // FIX: was sharing 2 images with Black — replaced with brown/tortoise-shell specific images
        images: [
          "https://images.unsplash.com/photo-1604762420548-f4c99d522db7?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1553735945-64d5d6e5e3de?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Clear: {
        // FIX: was sharing 2 images with Black — replaced with clear/transparent frame images
        images: [
          "https://images.unsplash.com/photo-1465708897837-11a63009dc73?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1536502951728-d57280b64b07?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1567333126229-db29200c25f1?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1567333126229-db29200c25f1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Everyday sunglasses with UV protection and a timeless look that pairs with any outfit.",
    category: "fashion",
    sizes: ["S", "M", "L"],
    rating: 4.0,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 11. Portable Laptop Stand
  //     MAJOR FIX: all 3 colors were using the EXACT same 3 images just shuffled.
  //     Silver → silver/aluminum stand images        (3 unique images)
  //     Black  → dark stand/workspace images         (3 unique images)
  //     Gray   → gray/neutral workspace stand images (3 unique images)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "11",
    title: "Portable Laptop Stand",
    price: 27.5,
    colorOptions: {
      Silver: {
        images: [
          "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Black: {
        images: [
          "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1484788984921-03950022c9ef?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Gray: {
        images: [
          "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1526925539332-aa3b9db40921?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Foldable and stable with adjustable angles — improves posture and keeps your desk setup clean.",
    category: "home",
    sizes: ["S", "M", "L"],
    rating: 4.4,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 12. Ceramic Mug Set (2 pcs)
  //     MAJOR FIX: all 3 colors were using the EXACT same 3 images just shuffled.
  //     White → white/light ceramic mug images       (3 unique images)
  //     Black → dark/black ceramic mug images        (3 unique images)
  //     Blue  → blue/colored ceramic mug images      (3 unique images)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "12",
    title: "Ceramic Mug Set (2 pcs)",
    price: 16.0,
    colorOptions: {
      White: {
        images: [
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Black: {
        images: [
          "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1544457262-dcabd77dc10e?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1556909262-80a27e3d14b4?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Blue: {
        images: [
          "https://images.unsplash.com/photo-1561553590-bb7a4ec87c51?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1551630994-3c08aad5c8eb?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Minimal ceramic mugs designed for comfort — smooth glaze, sturdy handle, and a modern silhouette.",
    category: "home",
    sizes: ["S", "M", "L"],
    rating: 4.5,
  },
];
*/

export const products = [
  // ─────────────────────────────────────────────────────────────────────────
  // 1. Wireless Headphones
  //    Black  → confirmed dark over-ear headphones (3 unique images)
  //    White  → confirmed white/cream headphones    (3 unique images)
  //    Red    → confirmed red headphones            (3 unique images, no overlap)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "1",
    title: "Wireless Headphones",
    price: 129.99,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1637780852590-8ab27248ec41?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1612465289702-7c84b5258fde?auto=format&fit=crop&w=800&q=80",
        ],
      },
      White: {
        images: [
          "https://images.unsplash.com/photo-1491927570842-0261e477d937?auto=format&fit=crop&w=800&q=80",
          "https://plus.unsplash.com/premium_photo-1677838847721-2bf14b48c256?auto=format&fit=crop&w=800&q=80",
          "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Red: {
        // FIX: was reusing Black images — replaced with red-specific headphone photos
        images: [
          "https://plus.unsplash.com/premium_photo-1666739389069-ac398d974962?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1652383919512-52a1a7f82122?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1602928934028-6b37de5f966f?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Immersive audio with comfort-fit ear cups and active noise cancelling for focus anywhere.",
    category: "electronics",
    sizes: ["S", "M", "L"],
    rating: 4.6,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 2. Smart Watch Pro
  //    Black  → dark-dial smartwatch images         (3 unique images)
  //    Silver → silver/steel watch images            (3 unique images)
  //    Gold   → gold/rose-gold watch images          (3 unique images, no overlap with Black)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "2",
    title: "Smart Watch Pro",
    price: 89.0,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1655215920713-94440bf7213f?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Silver: {
        images: [
          "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1718309602791-8f3cc83840b7?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1494858723852-d3cc2477e12c?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Gold: {
        // FIX: was reusing Black images (1508685096489 & 1523275335684) — replaced with gold watch photos
        images: [
          "https://images.unsplash.com/photo-1758348844355-2ef28345979d?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1758348844348-acaf8d854665?auto=format&fit=crop&w=800&q=80",
          "https://plus.unsplash.com/premium_photo-1712761998455-0222ec81418a?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Track workouts, health stats, and notifications with a clean, modern design and long battery life.",
    category: "electronics",
    sizes: ["S", "M", "L"],
    rating: 4.4,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 3. Minimal Leather Backpack
  //    Black → dark/black leather backpack           (3 unique images)
  //    Brown → brown leather backpack                (3 unique images)
  //    Tan   → light tan/camel leather backpack      (3 unique images, no overlap)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "3",
    title: "Minimal Leather Backpack",
    price: 74.5,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1667411424961-a942201b77ad?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1622560481979-f5b0174242a0?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Brown: {
        images: [
          "https://images.unsplash.com/photo-1622560257067-108402fcedc0?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1622560482379-c9813322e95a?auto=format&fit=crop&w=800&q=80",
          "https://plus.unsplash.com/premium_photo-1664353833832-b03ab1a002b0?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Tan: {
        // FIX: was entirely reusing Brown images — replaced with distinct tan/camel-toned backpack photos
        images: [
          "https://images.unsplash.com/photo-1688296524835-363a81b93921?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1580682342426-9115d9cff89b?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1601987078664-863b07dc0907?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1667411424961-a942201b77ad?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1667411424961-a942201b77ad?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "A clean everyday backpack with durable materials and enough space for laptop + essentials.",
    category: "fashion",
    sizes: ["S", "M", "L"],
    rating: 4.7,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 4. Lightweight Running Shoes
  //    Black → dark/black athletic shoes             (3 unique images)
  //    White → white/light athletic shoes            (3 unique images)
  //    Blue  → blue athletic shoes                   (3 unique images)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "4",
    title: "Lightweight Running Shoes",
    price: 59.99,
    colorOptions: {
      Black: {
        // FIX: photo-1542291026 is a bright ORANGE Nike shoe — removed.
        //       Replaced with confirmed dark/black running shoe images.
        images: [
          "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1641288632515-fbfb2c270e61?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80",
        ],
      },
      White: {
        images: [
          "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1727060167812-a53ac9b802d4?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1577982886439-c25dc08b0c01?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Blue: {
        images: [
          "https://plus.unsplash.com/premium_photo-1663133703640-a8304731f8b2?auto=format&fit=crop&w=800&q=80",
          "https://plus.unsplash.com/premium_photo-1663100909392-2950219e2821?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1747189766233-b6bc891fcc8e?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Breathable comfort and responsive cushioning designed for daily runs and long walks.",
    category: "sports",
    sizes: ["S", "M", "L"],
    rating: 4.3,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 5. Compact Bluetooth Speaker
  //    Black → dark/black speaker images             (3 unique images)
  //    White → white/light speaker images            (3 unique images)
  //    Red   → red speaker images                    (3 unique images, no overlap)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "5",
    title: "Compact Bluetooth Speaker",
    price: 39.99,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",
        ],
      },
      White: {
        images: [
          "https://images.unsplash.com/photo-1586078875290-c22eb791ad5d?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&w=800&q=80",
          "https://plus.unsplash.com/premium_photo-1683141496040-eeef9702269f?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Red: {
        // FIX: was entirely reusing Black images — replaced with red/colorful portable speaker photos
        images: [
          "https://images.unsplash.com/photo-1546353139-a99f69cb256d?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1665672630460-fe10b74f4989?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1651570745243-f70ee3ae9111?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Portable speaker with punchy sound, easy pairing, and a durable build for indoor/outdoor use.",
    category: "electronics",
    sizes: ["S", "M", "L"],
    rating: 4.2,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 6. Warm Desk Lamp
  //    MAJOR FIX: all 3 colors were using the EXACT same 3 images just shuffled.
  //    Black → dark/matte lamp images                (3 unique images)
  //    White → white/minimal lamp images             (3 unique images)
  //    Gold  → brass/gold-tone lamp images           (3 unique images)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "6",
    title: "Warm Desk Lamp",
    price: 24.99,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1706663072668-f6f5924dc5ae?auto=format&fit=crop&w=800&q=80",
        ],
      },
      White: {
        images: [
          "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1642260550262-f24c7b11fd1a?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1570974802254-4b0ad1a755f5?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Gold: {
        images: [
          "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1612735849751-38ba2c6f4458?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1646766598333-a45fd416fbbe?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513506003901-1e6a35b6f94a?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Soft warm light for focused work. Minimal silhouette that fits modern desks and cozy rooms.",
    category: "home",
    sizes: ["S", "M", "L"],
    rating: 4.5,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 7. Premium Cotton Hoodie  ✅ Already correctly mapped — no changes needed
  //    Black → dark hoodie images
  //    Gray  → gray hoodie images
  //    White → white hoodie images
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "7",
    title: "Premium Cotton Hoodie",
    price: 44.0,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1712750277833-8671bc4f3bfe?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1690988550344-3590d72c17ff?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1734936870358-913ec30683b6?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Gray: {
        images: [
          "https://images.unsplash.com/photo-1542642810-ff5ac8ce5669?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1578470507807-3fc541d5f544?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1650934954195-6cb7f05fc238?auto=format&fit=crop&w=800&q=80",
        ],
      },
      White: {
        images: [
          "https://images.unsplash.com/photo-1772311992807-0a82a1ee93e5?auto=format&fit=crop&w=800&q=80",
          "https://plus.unsplash.com/premium_photo-1661589664859-cf5e5ea11265?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1728394604722-c1007e3edf09?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1728394604722-c1007e3edf09?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Heavyweight comfort with a clean fit — easy layering, premium feel, everyday durability.",
    category: "fashion",
    sizes: ["S", "M", "L"],
    rating: 4.1,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 8. Stainless Steel Water Bottle  ✅ Already correctly mapped — no changes
  //    Black → matte black bottle images
  //    White → white/light bottle images
  //    Green → green bottle images
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "8",
    title: "Stainless Steel Water Bottle",
    price: 18.5,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1704018731115-cdec06f3f067?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1683383277379-644816d886e2?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1705155733082-7e40745db611?auto=format&fit=crop&w=800&q=80",
        ],
      },
      White: {
        images: [
          "https://images.unsplash.com/photo-1619066045029-5c7e8537bd8c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1579093421040-3b1546f48993?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1597685866437-1116da6f4046?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Green: {
        images: [
          "https://images.unsplash.com/photo-1600956054489-a23507c64a36?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1540590889710-8db1b8e6f536?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1748337589357-fecb77a9be20?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1553531384-411a247ccd73?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Keeps drinks cold or hot for hours with a leak-resistant lid and clean matte finish.",
    category: "sports",
    sizes: ["S", "M", "L"],
    rating: 4.8,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 9. Mechanical Keyboard (Tactile)
  //    MAJOR FIX: all 3 colors were using the EXACT same 3 images just shuffled.
  //    Black → dark RGB mechanical keyboard images   (3 unique images)
  //    White → white/light keyboard images           (3 unique images)
  //    Gray  → gray/neutral keyboard images          (3 unique images)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "9",
    title: "Mechanical Keyboard (Tactile)",
    price: 99.0,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1653786146814-fc617f0de776?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1627827964398-4c73426f42df?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1771521971801-b24e291166d1?auto=format&fit=crop&w=800&q=80",
        ],
      },
      White: {
        images: [
          "https://plus.unsplash.com/premium_photo-1771697948653-1ac6a7c23f2a?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1597823968481-20de5e1269c0?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1748516012434-bec83c37000a?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Gray: {
        images: [
          "https://images.unsplash.com/photo-1622996141884-b52121ac63d3?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1630424147169-8e5bc412abaa?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1630424082174-1f7abe89dea6?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541140532154-b174497cd992?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Crisp tactile switches and a sturdy frame for fast, satisfying typing — ideal for work and gaming.",
    category: "electronics",
    sizes: ["S", "M", "L"],
    rating: 4.6,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 10. UV Protection Sunglasses
  //     Black → black-frame sunglasses images        (3 unique images)
  //     Brown → brown/tortoise-frame images          (3 unique images)
  //     Clear → clear/transparent-frame images       (3 unique images, no overlap)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "10",
    title: "UV Protection Sunglasses",
    price: 22.99,
    colorOptions: {
      Black: {
        images: [
          "https://images.unsplash.com/photo-1567333126229-db29200c25f1?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Brown: {
        // FIX: was sharing 2 images with Black — replaced with brown/tortoise-shell specific images
        images: [
          "https://images.unsplash.com/photo-1604762420548-f4c99d522db7?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Clear: {
        // FIX: was sharing 2 images with Black — replaced with clear/transparent frame images
        images: [
          "https://images.unsplash.com/photo-1465708897837-11a63009dc73?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=800&q=80",
          "https://plus.unsplash.com/premium_photo-1706520001736-81e8b6ee668c?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1567333126229-db29200c25f1?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1567333126229-db29200c25f1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Everyday sunglasses with UV protection and a timeless look that pairs with any outfit.",
    category: "fashion",
    sizes: ["S", "M", "L"],
    rating: 4.0,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 11. Portable Laptop Stand
  //     MAJOR FIX: all 3 colors were using the EXACT same 3 images just shuffled.
  //     Silver → silver/aluminum stand images        (3 unique images)
  //     Black  → dark stand/workspace images         (3 unique images)
  //     Gray   → gray/neutral workspace stand images (3 unique images)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "11",
    title: "Portable Laptop Stand",
    price: 27.5,
    colorOptions: {
      Silver: {
        images: [
          "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1629317480826-910f729d1709?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1663873148245-df991e1717ea?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Black: {
        images: [
          "https://plus.unsplash.com/premium_photo-1683736986821-e4662912a70d?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1609538106195-45fd36142b78?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1652198145075-b41c363792d3?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Gray: {
        images: [
          "https://images.unsplash.com/flagged/photo-1576697010739-6373b63f3204?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1649060718881-236572de3c7f?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1521383899078-1c7c03c76b59?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Foldable and stable with adjustable angles — improves posture and keeps your desk setup clean.",
    category: "home",
    sizes: ["S", "M", "L"],
    rating: 4.4,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 12. Ceramic Mug Set (2 pcs)
  //     MAJOR FIX: all 3 colors were using the EXACT same 3 images just shuffled.
  //     White → white/light ceramic mug images       (3 unique images)
  //     Black → dark/black ceramic mug images        (3 unique images)
  //     Blue  → blue/colored ceramic mug images      (3 unique images)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "12",
    title: "Ceramic Mug Set (2 pcs)",
    price: 16.0,
    colorOptions: {
      White: {
        images: [
          "https://plus.unsplash.com/premium_photo-1719289799297-f5491a1de014?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1653668983905-1424e433ce0a?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1772485718316-8cd1d3838ffa?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Black: {
        images: [
          "https://images.unsplash.com/photo-1600506008021-1009f35568c4?auto=format&fit=crop&w=800&q=80",
          "https://plus.unsplash.com/premium_photo-1718234942506-0ac9b535359f?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1618124436088-0d7e0da9df34?auto=format&fit=crop&w=800&q=80",
        ],
      },
      Blue: {
        images: [
          "https://images.unsplash.com/photo-1733046889345-25938f38c8e7?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1722504342402-bb9016c640e6?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1715463846875-0dd99c72899a?auto=format&fit=crop&w=800&q=80",
        ],
      },
    },
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Minimal ceramic mugs designed for comfort — smooth glaze, sturdy handle, and a modern silhouette.",
    category: "home",
    sizes: ["S", "M", "L"],
    rating: 4.5,
  },
];

export const PLACEHOLDER_IMAGE = "/placeholder.png";
