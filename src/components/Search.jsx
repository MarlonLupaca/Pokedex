'use client';

import React from 'react';
import { useEffect, useState, useRef } from 'react';
import axios from 'axios';

const Search = ({ fetchPokemon, resetPokemons, setnoFound }) => {
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState('');
  const [SearchDisplay, setSearchDisplay] = useState(false);

  const searchRef = useRef(null);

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

  const filteredPokemons = pokemons.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchDisplay(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const buttomSearch = (name) => {
    fetchPokemon(`https://pokeapi.co/api/v2/pokemon/${name}/`);
    setSearchDisplay(false);
  };

  return (
    <div className="flex flex-col justify-center items-center mt-6">
      <div ref={searchRef} className="flex max-w-200 w-full relative">
        <input
          type="text"
          value={search}
          onChange={(e) => {
            const value = e.target.value;
            setSearch(value);
            setSearchDisplay(value.length > 0);

            if (value.length === 0) {
              resetPokemons();
            }
            setnoFound(false);
          }}
          onFocus={() => {
            if (search.length > 0) setSearchDisplay(true);
          }}
          placeholder="Buscar Pokémon"
          className="border-2 border-black/50 rounded-l-[10px] w-full bg-white text-black px-4 py-2 text-[12px]"
        />

        <button
          onClick={() => {
            if (search) {
              buttomSearch(search);
            } else {
              console.log('hola');
            }
          }}
          className="text-center bg-sky-100 py-1.25 px-4 cursor-pointer rounded-r-[10px] border-2 border-black/50 border-l-0 hover:bg-sky-200"
        >
          <span className="text-[11px] text-black">BUSCAR</span>
        </button>
        {SearchDisplay && (
          <ul className="max-h-64 w-full max-w-200 overflow-y-auto bg-white border border-black/20 rounded-md text-[12px] absolute top-full">
            {filteredPokemons.slice(0, 10).map((pokemon) => (
              <li
                key={pokemon.name}
                onClick={() => {
                  fetchPokemon(pokemon.url);
                  setSearchDisplay(false);
                  setSearch(pokemon.name);
                }}
                className="px-4 py-1 text-black/80 hover:bg-amber-100 cursor-pointer"
              >
                {pokemon.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Search;
