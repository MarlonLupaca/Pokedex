import React from 'react';
import PokemonCard from './PokemonCard';

const ModalEvo = ({ Evolutions, setmodal, setEvolutions }) => {
  return (
    <div className="fixed top-0 h-screen w-screen bg-amber-50 py-5 mt-[15vh]  z-100">
      <button
        onClick={() => {
          setmodal(false);
          setEvolutions([]);
        }}
        className="cursor-pointer absolute text-center text-xl h-10 w-10 pt-0.5 pl-0.5 rounded-full text-black/50 flex justify-center items-center right-5 top-9 hover:scale-105 transition-all bg-red-300"
      >
        <span>X</span>
      </button>
      <div className="text-black text-[17px] lg:text-[30px] h-12 pt-2">
        <div className="flex h-[8vh] justify-center items-center pl-10  lg:pr-0 pr-20 mb-2">
          <span>Las evoluciones de tu pokemon</span>
        </div>

        <div className="flex gap-6 flex-wrap w-full justify-center items-center h-[70vh] overflow-y-auto px-20 pb-10 pt-1">
          {Evolutions.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              id={pokemon.id}
              name={pokemon.name}
              base_experience={pokemon.base_experience}
              height={pokemon.height}
              sprites={pokemon.sprites}
              types={pokemon.types}
              weight={pokemon.weight}
              onClick={null}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModalEvo;
