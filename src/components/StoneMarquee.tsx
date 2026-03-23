const stones = [
  { name: 'Blue Sapphire', image: 'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=300&q=80' },
  { name: 'Ruby', image: 'https://images.unsplash.com/photo-1676496219942-e52c419f4868?q=80&w=705&auto=format&fit=crop' },
  { name: 'Emerald', image: 'https://images.unsplash.com/photo-1600119612651-0db31b3a7baa?q=80&w=870&auto=format&fit=crop' },
  { name: 'Amethyst', image: 'https://images.unsplash.com/photo-1626470408813-f0059745d58b?q=80&w=870&auto=format&fit=crop' },
  { name: 'Aquamarine', image: 'https://images.unsplash.com/photo-1613843351058-1dd06fda7c02?q=80&w=774&auto=format&fit=crop' },
  { name: 'Citrine', image: 'https://media.istockphoto.com/id/157607566/photo/close-up-photo-of-imperial-topaz-or-citrine.jpg?s=1024x1024&w=is&k=20&c=6PVtITJPL3WhlELUiBOAz_Ps40n3t7rQiABIlmsi_-w=' },
  { name: 'Rose Quartz', image: 'https://images.unsplash.com/photo-1611480366736-1c6cee91a017?q=80&w=819&auto=format&fit=crop' },
  { name: 'Tourmaline', image: 'https://media.istockphoto.com/id/174913609/photo/water-melon-tourmaline.jpg?s=2048x2048&w=is&k=20&c=2qNmiDG3ExGURraN5h_-nW3RkyCIpqYutEHgXNHGMFo=' },
  { name: 'Tanzanite', image: 'https://images.unsplash.com/photo-1611331411239-bbdf2e41223e?q=80&w=774&auto=format&fit=crop' },
  { name: 'Garnet', image: 'https://media.istockphoto.com/id/184956390/photo/pyrope-gem-stone-guaranteed-authentic.jpg?s=2048x2048&w=is&k=20&c=w3qUybXZ53k75dOhYAbYaWDfo30W6r0dIDIXn08Q8_4=' },
];

const StoneMarquee = () => {
  return (
    <div className="bg-brand-dark py-6 border-y border-zinc-900 overflow-hidden">
      <div className="flex gap-8 animate-marquee-slide">
        {stones.map((stone, i) => (
          <div key={i} className="flex-shrink-0 w-16 h-16 rounded-full overflow-hidden border-2 border-brand-gold/30">
            <img src={stone.image} alt={stone.name} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoneMarquee;
