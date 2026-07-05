'use client';

import { useState } from 'react';

export default function CultureTiles({ dict }) {
  const [activeTile, setActiveTile] = useState(null);

  const tiles = [
    { id: 'tech', title: dict.life.tech, desc: dict.life.tech_desc },
    { id: 'marketing', title: dict.life.marketing, desc: dict.life.marketing_desc }
  ];

  return (
    <section className="section-container">
      <h2 className="text-3xl font-bold mb-12 text-center text-flaconi-dark">{dict.life.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tiles.map((tile) => (
          <div 
            key={tile.id}
            onClick={() => setActiveTile(tile.id === activeTile ? null : tile.id)}
            className={`cursor-pointer p-12 rounded-2xl transition-all duration-300 border-2 ${
              activeTile === tile.id 
                ? 'bg-flaconi-pink text-white border-flaconi-pink shadow-xl scale-[1.02]' 
                : 'bg-flaconi-bgSubtle text-flaconi-dark border-transparent hover:border-flaconi-pink'
            }`}
          >
            <h3 className="text-2xl font-bold mb-4">{tile.title}</h3>
            <p className={`transition-opacity duration-300 ${activeTile === tile.id ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
              {tile.desc}
            </p>
            {!activeTile && <span className="text-sm font-semibold text-flaconi-pink">Click to learn more</span>}
          </div>
        ))}
      </div>
    </section>
  );
}
