export default function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        <h1 className="text-4xl font-bold text-orange-600 flex items-center gap-2">
          <span className="text-orange-500 text-6xl">✓</span>
          Nike
        </h1>

       
        <ul className="hidden md:flex flex-row gap-20 text-gray-700 font-medium">
          <li><a href="#" className="hover:text-orange-600 transition">Home</a></li>
          <li><a href="#" className="hover:text-orange-600 transition">About</a></li>
          <li><a href="#" className="hover:text-orange-600 transition">Products</a></li>
          <li><a href="#" className="hover:text-orange-600 transition">Contact</a></li>
        </ul>

        
        <div className="md:hidden">
          <button className="text-gray-700 hover:text-orange-600 text-3xl">
            ☰
          </button>
        </div>
      </div>
    </nav>
  );
}