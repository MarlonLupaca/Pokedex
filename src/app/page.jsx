'use client';

import HeaderPoke from '@/components/HeaderPoke';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    axios
      .get('https://pokeapi.co/api/v2/pokemon?limit=2000&offset=0')
      .then((res) => res.data.results)
      .then((results) => {
        setPokemons(results);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  useEffect(() => {
    console.log('pokemons actualizados:', pokemons);
  }, [pokemons]);

  const filteredPokemons = pokemons.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <HeaderPoke />

      <main className="p-8 bg-amber-50 h-[85vh]">
        <div className="flex justify-center items-center">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar Pokémon"
            className="border-2 border-black/50 rounded-l-[10px] w-full bg-white text-black px-4 py-2 text-[12px]"
          />

          <button className="text-center bg-sky-100 py-1.25 px-4 cursor-pointer rounded-r-[10px] border-2 border-black/50 border-l-0 hover:bg-sky-200">
            <span className="text-[11px] text-black">BUSCAR</span>
          </button>
        </div>

        <ul className="mt-4 max-h-64 overflow-y-auto bg-white border border-black/20 rounded-md">
          {filteredPokemons.slice(0, 20).map((pokemon) => (
            <li key={pokemon.name} className="px-4 py-2 text-black hover:bg-amber-100 cursor-pointer">
              {pokemon.name}
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
