export default function Herosection() {
  return (
    <section className="bg-gray-50 py-24 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between mt-20">
      <div className="max-w-lg text-center md:text-left space-y-6">
        <h2 className="text-sm md:text-lg text-gray-500 uppercase tracking-widest">
          Our Summer Collection
        </h2>
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            The New Arrival
          </h1>
          <h1 className="text-4xl md:text-6xl font-extrabold text-orange-600">
            <span className="text-gray-900">Nike </span>Shoes
          </h1>
        </div>
        <p className="text-gray-600 text-base md:text-lg">
          Discover stylish Nike arrivals, quality comfort, and innovation for your active life.
        </p>
        <button className="mt-6 bg-orange-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-700 transition duration-300">
          Shop Now
        </button>
        <div className="flex justify-center md:justify-start gap-8 mt-8">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-gray-900">1k+</h3>
            <p className="text-gray-500">Brands</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl font-bold text-gray-900">500+</h3>
            <p className="text-gray-500">Shops</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl font-bold text-gray-900">250k+</h3>
            <p className="text-gray-500">Customers</p>
          </div>
        </div>
      </div>
      <div className="p-6 bg-gray-50 min-h-screen flex flex-col items-center">
      <div className="mb-8">
        <img
          src="/images/Nike Joyride.jpeg"
          alt="Nike Shoe"
          className="w-[400px] md:w-[500px] rounded-lg shadow-lg"
        />
      </div>
      <div className="flex gap-4">
        <div className="border-2 border-gray-300 rounded-lg p-1 overflow-hidden hover:border-orange-600 transition-colors duration-300">
  <img
    src="/images/Nike Air Max 2090.jpeg"
    alt="version 1"
    className="w-20 h-25 object-cover rounded transition-transform duration-300"
  />
</div>
<div className="border-2 border-gray-300 rounded-lg p-1 overflow-hidden hover:border-orange-600 transition-colors duration-300">
  <img
    src="/images/Nike Air Max 270 React.jpeg"
    alt="version 2"
    className="w-20 h-25 object-cover rounded transition-transform duration-300 "
  />
</div>
<div className="border-2 border-gray-300 rounded-lg p-1 overflow-hidden hover:border-orange-600 transition-colors duration-300">
  <img
    src="/images/Page not found - EUKICKS_ Sneaker News, Release Dates & Culture.jpeg"
    alt="version 3"
    className="w-20 h-25 object-cover rounded transition-transform duration-300 "
  />
</div>

      </div>
    </div>
    </section>
    
  );
}