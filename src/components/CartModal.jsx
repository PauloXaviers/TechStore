import { useCart } from "./CartContext";
import { useNavigate } from "react-router-dom";
export function CartModal({ showModal }) {
  const { cart, removeToCart, removeQtdToCart, addToCart } = useCart();
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const navigate = useNavigate();

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-md h-screen transition-all"
      onClick={showModal}
    >
      <div
        className="w-full max-w-md bg-white h-screen shadow-2xl flex flex-col animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header do Modal */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-white shrink-0">
          <h2 className="text-2xl font-bold text-slate-800">Seu Carrinho</h2>
          <button
            onClick={showModal}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors hover:cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Lista de Itens */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-4 mt-10">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-16 h-16 opacity-50"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>
              <p>Seu carrinho está vazio.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 relative group"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-xl border border-slate-100 bg-slate-50 shrink-0"
                />

                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-medium text-slate-800 line-clamp-2 pr-8 leading-tight">
                      {item.name}
                    </h3>
                    <p className="text-brand-accent font-bold mt-1">
                      R$ {item.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                      Qtd: {item.quantity}
                    </span>
                    <div className="flex items-center bg-slate-100 rounded-full p-1">
                      <button
                        onClick={() => removeQtdToCart(item)}
                        className="w-6 h-6 flex items-center justify-center rounded-full text-slate-500 hover:bg-white hover:shadow-sm hover:text-slate-800 transition-all hover:cursor-pointer"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2.5}
                          stroke="currentColor"
                          className="w-3 h-3"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19.5 12h-15"
                          />
                        </svg>
                      </button>

                      <span className="text-xs font-bold text-slate-700 w-6 text-center select-none">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => addToCart(item)}
                        className="w-6 h-6 flex items-center justify-center rounded-full text-slate-500 hover:bg-white hover:shadow-sm hover:text-slate-800 transition-all hover:cursor-pointer"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2.5}
                          stroke="currentColor"
                          className="w-3 h-3"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 4.5v15m7.5-7.5h-15"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => removeToCart(item)}
                  className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors p-1"
                  title="Remover item"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                    />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer / Resumo e Checkout */}
        <div className="p-6 border-t border-slate-200 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] shrink-0">
          <div className="flex justify-between items-center mb-6">
            <span className="text-slate-500 font-medium">Total estimado</span>
            <span className="text-2xl font-black text-slate-900">
              R$ {total.toFixed(2)}
            </span>
          </div>
          <button
            onClick={() => {
              navigate("/checkout");
              showModal();
            }}
            className="w-full bg-brand-accent text-slate-900 text-lg font-bold py-4 rounded-xl hover:brightness-105 hover:shadow-lg hover:cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={cart.length === 0}
          >
            Finalizar Compra
          </button>
        </div>
      </div>
    </div>
  );
}
