/**
 * 100% Synthetic Window Display Staging & Props Catalog
 */

const WINDOW_DATA = {
  themes: [
    {
      id: "winter-2025",
      name: { en: "Winter 2025 Wonderland Launch ❄️", ar: "إطلاق فاترينة شتاء 2025 ❄️" },
      dimensions: { width: 4.5, height: 3.2, depth: 2.0 },
      lighting: { temp: 3200, intensity: 85, spots: 3 },
      backdrop: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
      signText: "WINTER COLLECTION 2025 ❄️",
      mannequins: [
        { id: 1, pos: "left", role: "Menswear", outfitName: "Camel Overcoat & Knit", riserHeight: 15 },
        { id: 2, pos: "center", role: "Womenswear", outfitName: "Cream Double Trench & Boots", riserHeight: 30 },
        { id: 3, pos: "right", role: "Kidswear", outfitName: "Navy Parka & Mustard Beanie", riserHeight: 10 }
      ],
      bom: [
        { item: "Acrylic Vinyl Window Decal (White Frost)", qty: 1, cost: 45.00 },
        { item: "High-Density Foam Tiered Riser Podiums", qty: 3, cost: 180.00 },
        { item: "Overhead 35W LED Warm Spotlights (3200K)", qty: 3, cost: 135.00 },
        { item: "Suspended Matte Canvas Graphic Backdrop", qty: 1, cost: 120.00 }
      ]
    },
    {
      id: "back-to-school",
      name: { en: "Back to School 2025 Flagship Window 📚", ar: "فاترينة العودة للمدارس 2025 📚" },
      dimensions: { width: 5.0, height: 3.2, depth: 2.2 },
      lighting: { temp: 4800, intensity: 95, spots: 4 },
      backdrop: "linear-gradient(180deg, #065f46 0%, #022c22 100%)",
      signText: "BACK TO SCHOOL 2025 🎒",
      mannequins: [
        { id: 1, pos: "left", role: "Junior Boy", outfitName: "Varsity Jacket & Denim", riserHeight: 20 },
        { id: 2, pos: "center-left", role: "Junior Girl", outfitName: "Plaid Midi & Cable Knit", riserHeight: 25 },
        { id: 3, pos: "center-right", role: "Junior Boy", outfitName: "Hooded Puffer & Backpack", riserHeight: 25 },
        { id: 4, pos: "right", role: "Instructor", outfitName: "Oxford Shirt & Chinos", riserHeight: 15 }
      ],
      bom: [
        { item: "Architectural Blackboard Vinyl Banner", qty: 1, cost: 140.00 },
        { item: "Yellow Acrylic 3D Cutout Letters", qty: 1, cost: 85.00 },
        { item: "Modular Wooden Display Risers (Natural Finish)", qty: 4, cost: 210.00 },
        { item: "Overhead 40W Crisp White Spotlights (4800K)", qty: 4, cost: 160.00 }
      ]
    }
  ]
};
