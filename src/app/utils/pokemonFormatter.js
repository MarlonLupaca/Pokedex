export const formatPokemon = (pokemon) => ({
  id: pokemon.id,
  name: pokemon.name,
  types: pokemon.types,
  base_experience: pokemon.base_experience,
  weight: pokemon.weight,
  height: pokemon.height,
  species: pokemon.species.url,
  sprites:
    pokemon.sprites.other.dream_world.front_default ||
    pokemon.sprites.other.home.front_default ||
    pokemon.sprites.other?.['official-artwork'].front_default ||
    '/pokeball.jpg',
});
