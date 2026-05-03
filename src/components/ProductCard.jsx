import { useCart } from "./CartContext";
import { useNavigate } from "react-router-dom";
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const goToDetails = (id) => {
    navigate(`/product-details/?id=${id}`);
  };

  if (!product) {
    return null;
  }
  return (
    <div
      className="group bg-white rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
      onClick={() => goToDetails(product.id)}
    >
      <div className="aspect-square rounded-xl overflow-hidden bg-slate-50 mb-4">
        {/* Usando placeholder enquanto não vem da API */}
        <img
          src={
            product?.image ||
            "https://placehold.co/500x500/e2e8f0/1e293b?text=Produto"
          }
          alt={product?.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="flex flex-col">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
          {product?.category || "Categoria"}
        </span>
        <h3 className="font-medium text-slate-800 leading-tight mb-2 line-clamp-2">
          {product?.name || "Nome do Produto"}
        </h3>

        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-slate-900">
            {product?.price ? `R$ ${product.price.toFixed(2)}` : "R$ 0,00"}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation()
              addToCart(product)
            }}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-brand-accent hover:text-white transition-colors"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
