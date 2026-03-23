import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const { items, removeItem, updateQty, total, isOpen, setIsOpen } = useCart();

  const whatsappMessage = encodeURIComponent(
    "Hello Dimora Gems, I'd like to order:\n" +
    items.map(i => {
      let line = `- ${i.label}: Gemstone (x${i.quantity})`;
      if (i.rawMaterial) line += `\n  Raw Material: ${i.rawMaterial}`;
      if (i.specialRequest) line += `\n  Special Request: ${i.specialRequest}`;
      return line;
    }).join('\n')
  );

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
      )}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-zinc-950 border-l border-zinc-800 z-50 flex flex-col transition-transform duration-400 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-800">
          <h2 className="text-sm uppercase tracking-widest text-brand-gold">Your Selection ({total})</h2>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors text-xl">&times;</button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <p className="text-gray-500 text-sm text-center mt-12 tracking-widest">Your cart is empty</p>
          ) : (
            items.map(item => (
              <div key={item.id} className="border border-zinc-800 rounded-xl p-3 flex gap-4">
                <div className="w-14 h-14 bg-zinc-800 rounded-sm overflow-hidden flex-shrink-0">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-600 text-[8px] text-center px-1">No Image</div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-brand-gold tracking-widest">{item.label}</p>
                  <p className="text-sm text-white truncate">Gemstone</p>
                  {item.rawMaterial && (
                    <p className="text-xs text-zinc-400 mt-0.5"><span className="text-zinc-600">Material: </span>{item.rawMaterial}</p>
                  )}
                  {item.specialRequest && (
                    <p className="text-xs text-zinc-400 mt-0.5 italic truncate"><span className="text-zinc-600 not-italic">Note: </span>{item.specialRequest}</p>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 rounded-full border border-zinc-700 text-white text-sm flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-colors">-</button>
                    <span className="text-white text-sm w-4 text-center">{item.quantity}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 rounded-full border border-zinc-700 text-white text-sm flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-colors">+</button>
                  </div>
                </div>
                <button onClick={() => removeItem(item.id)} className="text-zinc-600 hover:text-red-400 transition-colors text-lg flex-shrink-0 self-start">&times;</button>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-zinc-800">
            <a
              href={`https://wa.me/2348101601925?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-white text-black py-4 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-black hover:text-white border border-black transition-colors"
            >
              Connect Via WhatsApp
            </a>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
