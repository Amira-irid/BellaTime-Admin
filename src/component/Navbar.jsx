import { Search, Bell, Menu } from "lucide-react";

function Navbar({ onMenuClick }) {
  return (
    <div className="w-full h-20 bg-white shadow-sm border-b border-rose-100 px-4 md:px-8 flex items-center justify-between">

      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="lg:hidden text-gray-700">
          <Menu size={26} />
        </button>

        <h1 className="text-xl md:text-3xl font-bold text-gray-800">
          Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-3 md:gap-6">

        {/* Search : masquée sur très petit écran, visible dès sm */}
        <div className="hidden sm:flex items-center bg-rose-50 px-4 py-2 rounded-xl w-40 md:w-80">
          <Search size={20} className="text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher..."
            className="bg-transparent outline-none ml-3 w-full text-gray-700 placeholder-gray-400"
          />
        </div>

        <button className="relative p-3 rounded-xl hover:bg-rose-100 transition">
          <Bell size={24} className="text-gray-700" />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-rose-300 flex items-center justify-center">
            <span className="text-white font-bold text-lg">AA</span>
          </div>

          <div className="hidden md:block">
            <h2 className="font-semibold text-gray-800">Admin</h2>
            <p className="text-sm text-gray-500">BellaTime</p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Navbar;