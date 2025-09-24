export default function HomePage() {
  return (
    <div className="text-center space-y-8">
      <section>
        <h1 className="text-4xl font-bold text-red-600">Welcome to Faisal's Restaurant 🍔</h1>
        <p className="mt-3 text-lg text-gray-700">
          Enjoy delicious meals, fresh ingredients, and quick delivery. Order online or visit us today!
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-red-500">Burgers & Sandwiches</h3>
          <p className="mt-2 text-gray-600">Juicy burgers, fresh sandwiches, and more.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-red-500">Pizzas & Pasta</h3>
          <p className="mt-2 text-gray-600">Delicious Italian recipes for every taste.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-red-500">Desserts & Beverages</h3>
          <p className="mt-2 text-gray-600">Sweet treats and refreshing drinks.</p>
        </div>
      </section>
    </div>
  );
}
