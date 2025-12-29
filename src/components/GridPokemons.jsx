import React, { useEffect, useState } from 'react';
import PokemonCard from '@/components/PokemonCard';
import axios from 'axios';
import { formatPokemon } from '@/app/utils/pokemonFormatter';
import ModalEvo from './ModalEvo';

const GridPokemons = ({ Pokemons }) => {
  const [modal, setmodal] = useState(false);

  const [Evolutions, setEvolutions] = useState([]);

  useEffect(() => {
    if (modal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [modal]);

  const fetchespecie = async (species) => {
    const res = await axios.get(species);
    const resEvolution_chain = await axios.get(res.data.evolution_chain.url);

    const chain = resEvolution_chain.data.chain;

    const nameEvolutions = extraEvolutions([chain], []);

    const resEvolution = await Promise.all(
      nameEvolutions.map((evo) => axios.get(`https://pokeapi.co/api/v2/pokemon/${evo}/`))
    );

    const Evolutions = resEvolution.map((evo) => formatPokemon(evo.data));

    setEvolutions(Evolutions);
  };

  //Funcion recursiva para recorrer los nodos de evolucion de la chain
  const extraEvolutions = (chain, evoPokemons = []) => {
    for (const pokemon of chain) {
      evoPokemons.push(pokemon.species.name);

      if (pokemon.evolves_to && pokemon.evolves_to.length > 0) {
        extraEvolutions(pokemon.evolves_to, evoPokemons);
      }
    }

    return evoPokemons;
  };

  return (
    <div className="flex gap-6 flex-wrap justify-center mt-10 pb-10">
      {Pokemons.map((pokemon) => (
        <PokemonCard
          key={pokemon.id}
          id={pokemon.id}
          name={pokemon.name}
          base_experience={pokemon.base_experience}
          height={pokemon.height}
          sprites={pokemon.sprites}
          types={pokemon.types}
          weight={pokemon.weight}
          onClick={() => {
            setmodal(true);
            fetchespecie(pokemon.species);
          }}
        />
      ))}

      {modal && <ModalEvo Evolutions={Evolutions} setmodal={setmodal} setEvolutions={setEvolutions} />}
    </div>
  );
};

export default GridPokemons;
