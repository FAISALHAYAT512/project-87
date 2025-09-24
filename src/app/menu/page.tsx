export default function MenuPage() {
  const menuItems = [
    { name: "Classic Cheeseburger", price: "$8" },
    { name: "Margherita Pizza", price: "$10" },
    { name: "Chicken Sandwich", price: "$7" },
    { name: "Chocolate Cake Slice", price: "$5" },
    { name: "Coca-Cola", price: "$2" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-red-600 mb-6">🍽️ Our Menu</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {menuItems.map((item, index) => (
          <div key={index} className="bg-white p-6 shadow-lg rounded-2xl hover:shadow-xl transition flex justify-between items-center">
            <h2 className="text-xl font-semibold">{item.name}</h2>
            <p className="text-gray-700 font-medium">{item.price}</p>
            <button className="ml-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
              Order Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
