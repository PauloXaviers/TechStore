import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";
import { useEffect } from "react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  useEffect(() => {
    getProducts().then((items) => {
      setProducts(items);
    });
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Nossos Produtos
        </h1>
        <p className="text-slate-500">
          Encontre os melhores equipamentos para o seu setup.
        </p>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-2xl">
          <p>Nenhum produto encontrado para "{query}".</p>
        </div>
      )}
    </div>
  );
}
