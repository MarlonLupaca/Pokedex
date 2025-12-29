import React from 'react';
import Image from 'next/image';

const PokemonCard = ({ id, name, base_experience, height, sprites, types, weight, onClick }) => {
  return (
    <div
      onClick={onClick}
      key={id}
      className="border-4 border-gray-500 h-70 w-60 px-4 bg-[#e6feff] hover:scale-102 transition-all duration-100 cursor-pointer shadow-xl"
    >
      <div className="flex justify-between items-center text-black text-[14px] py-1 gap-4">
        <span className="text-[12px]">{id}</span>
        <span className="max-w-35 truncate text-right">{name}</span>
      </div>

      <div className="border-4 border-gray-400 flex justify-center items-center bg-[url(/background.webp)] bg-cover bg-center w-full h-30">
        <Image loading="lazy" width={500} height={500} alt="bolba" src={sprites} className="h-25 " />
      </div>
      <div className="flex justify-end text-black/80 text-[10px] py-1 gap-2">
        {types.map((type) => (
          <span key={type.type.name} className="border-2 border-pink-300 rounded-full px-2 bg-[#fcf9fe]">
            {type.type.name}
          </span>
        ))}
      </div>
      <div className="border-2 border-gray-400 mb-2"></div>
      <div className="flex flex-col text-black text-[10px] gap-1">
        <div className="h-6 flex items-center gap-2">
          <Image
            loading="lazy"
            className=" h-6 w-6 mb-1"
            alt="xp base"
            width={500}
            height={500}
            src={'/experiencia.webp'}
          />
          <span>XP BASE: {base_experience}</span>
        </div>
        <div className="h-6 flex items-center gap-2">
          <Image loading="lazy" className="h-6 w-6 mb-1" alt="peso" width={500} height={500} src={'/peso.webp'} />
          <span>Peso: {weight}</span>
        </div>
        <div className="h-6 flex items-center gap-2">
          <Image loading="lazy" className="h-6 w-6 mb-1" alt="altura" width={500} height={500} src={'/altura.webp'} />
          <span>Altura: {height}</span>
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
