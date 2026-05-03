import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../components/CartContext";
import { purshaceProduct } from "../services/api";

export default function Checkout() {
  const { setCart, cart, addToCart, removeQtdToCart, removeToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (cart.length === 0) {
      navigate("/");
    }
  }, [cart, navigate]);

  if (cart.length === 0) return null;

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      <h1 className="text-3xl md:text-4xl font-black text-slate-800 mb-8 tracking-tight">
        Finalizar Compra
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Coluna da Esquerda (Itens e Formulário) */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Lista de Itens */}
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-brand-accent">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              Revisão do Pedido
            </h2>
            
            <div className="flex flex-col gap-6">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 md:gap-6 bg-slate-50 p-4 rounded-2xl relative group">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-xl border border-slate-200 bg-white shrink-0"
                  />
                  <div className="flex flex-col justify-between flex-1">
                    <div className="pr-8">
                      <h3 className="font-bold text-slate-800 line-clamp-2 leading-tight">
                        {item.name}
                      </h3>
                      <p className="text-slate-500 text-sm mt-1">{item.category}</p>
                    </div>
                    
                    <div className="flex flex-wrap items-center justify-between gap-4 mt-2">
                      <div className="flex items-center bg-white border border-slate-200 rounded-full p-1 shadow-sm">
                        <button
                          onClick={() => removeQtdToCart(item)}
                          className="w-8 h-8 flex items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" /></svg>
                        </button>
                        <span className="text-sm font-bold text-slate-700 w-8 text-center select-none">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => addToCart(item)}
                          className="w-8 h-8 flex items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                        </button>
                      </div>
                      <p className="text-brand-accent font-black text-lg">
                        R$ {(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Botão de Excluir */}
                  <button
                    onClick={() => removeToCart(item)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors bg-white p-2 rounded-full shadow-sm hover:shadow"
                    title="Remover item"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="bg-slate-800 rounded-3xl p-6 md:p-8 shadow-xl text-white sticky top-24">
            <h2 className="text-xl font-bold mb-6">Resumo</h2>
            
            <div className="flex flex-col gap-4 text-slate-300 border-b border-slate-600 pb-6 mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Frete</span>
                <span className="text-brand-accent font-medium">Grátis</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center mb-8">
              <span className="text-lg">Total</span>
              <span className="text-3xl font-black text-brand-accent">
                R$ {total.toFixed(2)}
              </span>
            </div>

            <button 
              onClick={async () => {
                const order = {
                  items: cart,
                  total: total,
                  createdAt: new Date().toISOString()
                };
                
                const sucesso = await purshaceProduct(order);
                if (sucesso) {
                  alert("Compra finalizada com sucesso!");
                  setCart([]);
                } else {
                  alert("Erro ao finalizar a compra. Tente novamente.");
                }
              }}
              className="w-full cursor-pointer bg-green-600 text-white text-lg font-bold py-4 rounded-xl hover:bg-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all active:scale-[0.98]"
            >
              Finalizar Compra
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
