import { useEffect } from "react";
import { getProducts } from "../services/api";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";

export default function ProductDetails() {
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const [product, setProduct] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getProducts().then((items) => {
      setProduct(items.filter((item) => item.id === id));
    });
  }, [id]);

  return (
    <section className="container mx-auto px-4 py-12 animate-in fade-in duration-500">
      {product.length > 0 ? (
        product.map((item) => (
          <div
            key={item.id}
            className="max-w-6xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col md:flex-row gap-8 lg:gap-12 p-6 md:p-10 lg:p-12">
              <div className="w-full md:w-1/2 flex items-center justify-center bg-slate-50 rounded-2xl border border-slate-100 p-8 aspect-square relative group">
                <img
                  src={item.image}
                  alt={item.name}
                  className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <span className="text-sm font-bold text-brand-accent uppercase tracking-widest mb-2">
                  {item.category}
                </span>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-800 tracking-tight mb-4">
                  {item.name}
                </h1>

                <p className="text-base md:text-lg text-slate-500 leading-relaxed mb-8">
                  {item.description}
                </p>

                <div className="mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-sm font-medium text-slate-500 block mb-1">
                    Preço à vista
                  </span>
                  <span className="text-4xl font-black text-brand-accent">
                    R$ {item.price.toFixed(2)}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                  <button
                    onClick={() => addToCart(item)}
                    className="flex-1 cursor-pointer bg-brand-accent text-black font-bold text-lg py-4 rounded-xl hover:brightness-105 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                  >
                    Adicionar ao carrinho
                  </button>
                  <button
                    onClick={() => {
                      (addToCart(item), navigate("/checkout"));
                    }}
                    className="flex-1 cursor-pointer bg-slate-800 text-white font-bold text-lg py-4 rounded-xl hover:bg-slate-700 hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    Comprar agora
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="flex flex-col items-center justify-center py-32 text-slate-400">
          <div className="w-12 h-12 border-4 border-slate-200 border-t-brand-accent rounded-full animate-spin mb-4"></div>
          <p className="font-medium text-lg text-slate-500">
            Carregando produto...
          </p>
        </div>
      )}
    </section>
  );
}
