function Carddashboard({ titre, nombre, icon }) {
  return (
    <div className="bg-white w-full min-w-0 rounded-2xl shadow-md border border-rose-100 p-4 md:p-6">

      <div className="flex justify-between items-start gap-3">

        <div className="flex-1 min-w-0">

          <h2 className="text-gray-500 text-sm md:text-lg font-medium break-words">
            {titre}
          </h2>

          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mt-4 md:mt-6">
            {nombre}
          </h1>

        </div>

        <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-rose-100 flex items-center justify-center text-rose-400">
          {icon}
        </div>

      </div>

    </div>
  );
}

export default Carddashboard;