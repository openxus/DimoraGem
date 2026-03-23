const CraftVideo = () => (
  <section className="py-12 px-6 bg-brand-dark">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <h6 className="text-brand-gold uppercase tracking-[0.3em] text-sm font-bold mb-3">Behind the Stone</h6>
        <h2 className="text-3xl md:text-4xl font-light tracking-widest uppercase">The Art of Craftsmanship</h2>
        <div className="h-px w-24 bg-brand-gold mx-auto mt-4" />
      </div>

      <div className="relative rounded-2xl overflow-hidden border border-zinc-800">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full aspect-video object-cover"
        >
          <source src="/craft.mp4" type="video/mp4" />
        </video>

        {/* Gold corner accents */}
        <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-brand-gold/60 rounded-tl-2xl pointer-events-none" />
        <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-brand-gold/60 rounded-tr-2xl pointer-events-none" />
        <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-brand-gold/60 rounded-bl-2xl pointer-events-none" />
        <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-brand-gold/60 rounded-br-2xl pointer-events-none" />
      </div>

      <p className="text-center text-zinc-600 text-xs uppercase tracking-widest mt-6 josefin-text">
        From raw earth to refined brilliance — every stone has a story
      </p>
    </div>
  </section>
);

export default CraftVideo;
