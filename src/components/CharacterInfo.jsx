export const CharacterInfo = ({ name, species, image, status }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden border border-slate-200">
      {/* Imagen del personaje */}
      <div className="relative">
        <img src={image} alt={name} className="w-full h-64 object-cover" />

        {/* Badge de Status */}
        <span
          className={`absolute top-2 right-2 px-3 py-1 rounded-full text-xs font-bold text-white
                ${
                  status === "Alive"
                    ? "bg-green-500"
                    : status === "Dead"
                    ? "bg-red-500"
                    : "bg-gray-400"
                }
            `}
        >
          {status}
        </span>
      </div>

      {/* Info */}
      <div className="p-5">
        <h2 className="text-xl font-bold text-slate-800 mb-2 truncate">
          {name}
        </h2>
        <p className="text-slate-500 text-sm flex items-center gap-2">
          <span className="block w-2 h-2 rounded-full bg-indigo-500"></span>
          Especie: {species}
        </p>
      </div>
    </div>
  );
};
