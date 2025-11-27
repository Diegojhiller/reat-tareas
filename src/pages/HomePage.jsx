import { Navbar } from "../components/Navbar";
import { Loading } from "../components/Loading";
import { CharacterInfo } from "../components/CharacterInfo";
import { useFetch } from "../hooks/useFetch";
import { useCounter } from "../hooks/useCounter";

export const HomePage = () => {
  // 1. Inicializamos el contador en 1 (Personaje #1)
  const { counter, increment, decrement } = useCounter(1);

  // 2. Llamamos a la API usando el contador
  const { data, isLoading, hasError } = useFetch(
    `https://rickandmortyapi.com/api/character/${counter}`
  );

  // La API de Rick & Morty devuelve el objeto directo en 'data' para búsqueda por ID
  const character = data;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="container mx-auto p-6 max-w-4xl">
        {/* Cabecera y Botones de Control */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold text-slate-800">
            Personaje #{counter}
          </h1>

          <div className="flex gap-2">
            <button
              onClick={() => decrement()}
              disabled={isLoading || counter === 1}
              className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-2 rounded-lg font-medium transition disabled:opacity-50"
            >
              Anterior
            </button>

            <button
              onClick={() => increment()}
              disabled={isLoading}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition shadow-md disabled:opacity-50"
            >
              Siguiente
            </button>
          </div>
        </div>

        {/* Zona de Contenido */}
        <div className="flex justify-center">
          {isLoading ? (
            <Loading />
          ) : (
            /* Validamos que data exista para no romper la app */
            character && (
              <div className="w-full max-w-sm">
                <CharacterInfo
                  name={character.name}
                  image={character.image}
                  species={character.species}
                  status={character.status}
                />
              </div>
            )
          )}

          {/* Manejo de error simple */}
          {hasError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              <p>Ocurrió un error al cargar el personaje.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
