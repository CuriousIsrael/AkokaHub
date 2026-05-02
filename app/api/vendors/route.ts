export async function GET() {
  try {
    const vendors = [
      {
        id: "1",
        name: "Mama Iya Canteen",
        location: "Main Campus Plaza",
        coordinates: { lat: 6.5024, lng: 3.1485 },
        specialties: ["Jollof Rice", "Beans", "Plantain", "Fried Rice"],
        priceRange: "₦500-800",
        rating: 4.5
      },
      {
        id: "2",
        name: "Campus Chops",
        location: "Law Faculty",
        coordinates: { lat: 6.5035, lng: 3.1490 },
        specialties: ["Fried Rice", "Chicken", "Pepper Soup", "Grilled Fish"],
        priceRange: "₦600-900",
        rating: 4.6
      },
      {
        id: "3",
        name: "Baba's Food Joint",
        location: "Science Complex",
        coordinates: { lat: 6.5015, lng: 3.1480 },
        specialties: ["Tuwo", "Socarrat", "Stew", "Vegetables"],
        priceRange: "₦400-700",
        rating: 4.3
      },
      {
        id: "4",
        name: "Quick Bites",
        location: "Student Center",
        coordinates: { lat: 6.5020, lng: 3.1495 },
        specialties: ["Shawarma", "Burger", "Fries", "Soft Drinks"],
        priceRange: "₦350-600",
        rating: 4.4
      },
      {
        id: "5",
        name: "Suya Palace",
        location: "Sports Complex",
        coordinates: { lat: 6.5030, lng: 3.1470 },
        specialties: ["Suya", "Beef", "Goat Meat", "Grilled Fish"],
        priceRange: "₦800-1200",
        rating: 4.7
      },
      {
        id: "6",
        name: "Naija Kitchen",
        location: "Medical Complex",
        coordinates: { lat: 6.5025, lng: 3.1475 },
        specialties: ["Egusi Soup", "Fufu", "Okra Soup", "Meat Pie"],
        priceRange: "₦600-900",
        rating: 4.5
      },
      {
        id: "7",
        name: "Fruity Café",
        location: "Engineering Block",
        coordinates: { lat: 6.5018, lng: 3.1488 },
        specialties: ["Smoothies", "Fresh Fruits", "Juice", "Snacks"],
        priceRange: "₦300-500",
        rating: 4.2
      }
    ];

    return Response.json({ vendors });
  } catch (error) {
    console.error('[v0] Vendors API error:', error);
    return Response.json({ vendors: [] }, { status: 500 });
  }
}
