'use client';

import GridPokemons from '@/components/GridPokemons';
import HeaderPoke from '@/components/HeaderPoke';
import Search from '@/components/Search';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { formatPokemon } from './utils/pokemonFormatter';

export default function Home() {
  const [allPokemons, setAllPokemons] = useState([]);
  const [Pokemons, setPokemons] = useState([]);
  const [noFound, setnoFound] = useState(false);

  //Paginacion
  const [next, setnext] = useState('');
  const [previous, setprevious] = useState('');

  const fetchPokemon = async (url) => {
    try {
      const res = await axios.get(url);
      const formatted = formatPokemon(res.data);
      setPokemons([formatted]);
    } catch (error) {
      setnoFound(true);
    }
  };

  const fetchPokemons = async (url) => {
    try {
      const res = await axios.get(url);

      setnext(res.data.next);
      setprevious(res.data.previous);

      const results = res.data.results;

      const pokemonDetails = await Promise.all(results.map((pokemon) => axios.get(pokemon.url)));

      const formattedPokemons = pokemonDetails.map((p) => formatPokemon(p.data));

      setAllPokemons(formattedPokemons);
      setPokemons(formattedPokemons);
    } catch (error) {}
  };

  useEffect(() => {
    fetchPokemons('https://pokeapi.co/api/v2/pokemon?limit=20&offset=0');
  }, []);

  return (
    <>
      <HeaderPoke />
      <main className="py-8 px-4 bg-amber-50 h-[85vh] mt-[15vh] ">
        <div className="max-w-200 m-auto relative">
          {noFound && <div className="text-red-500  absolute pl-1 text-[14px]">Pokémon no encontrado</div>}
        </div>

        <Search fetchPokemon={fetchPokemon} setnoFound={setnoFound} resetPokemons={() => setPokemons(allPokemons)} />
        <div>
          <span className="text-black text-[20px] lg:text-[30px] mt-8 block text-center">
            Busca tu Pokémon favorito
          </span>
        </div>
        <GridPokemons Pokemons={Pokemons} />
        <div className="text-[10px] lg:text-[15px] text-black flex items-center pb-15 relative mt-5">
          {previous && (
            <button
              onClick={() => {
                fetchPokemons(previous);
              }}
              className="absolute left-10 lg:left-24 cursor-pointer border-4 border-gray-500 px-4 py-1 rounded-2xl bg-gray-50 hover:scale-105 transition-all shadow-xl"
            >
              Anterior
            </button>
          )}

          <button
            onClick={() => {
              fetchPokemons(next);
            }}
            className=" absolute right-10 lg:right-24 cursor-pointer border-4 border-gray-500 px-4 py-1 rounded-2xl bg-gray-50 hover:scale-105 transition-all shadow-xl"
          >
            Siguiente
          </button>
        </div>
      </main>
    </>
  );
}
