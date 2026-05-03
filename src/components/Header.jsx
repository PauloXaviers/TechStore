import { Link, useSearchParams } from "react-router-dom";
import { useCart } from "./CartContext";
import { CartModal } from "./CartModal";
import { useState } from "react";

export default function Header() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const { cart } = useCart();
  const [modal, setModal] = useState(false);

  const showModal = () => {
    setModal(!modal);
  };
  const handleSearch = (e) => {
    const text = e.target.value;
    if (text) {
      setSearchParams({ q: text });
    } else {
      setSearchParams({});
    }
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
      <div className="container mx-auto px-4 py-3 md:py-0 md:h-16 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="text-xl font-bold tracking-tight text-slate-800 shrink-0"
        >
          Tech<span className="text-brand-accent">Store</span>
        </Link>

        {/* Componente de Pesquisa (Layout) */}
        <div className="w-full md:flex-1 md:max-w-lg order-last md:order-none">
          <div className="relative flex items-center w-full h-10 rounded-full bg-slate-50 border border-slate-200 focus-within:border-brand-accent focus-within:ring-1 focus-within:ring-brand-accent transition-all">
            <div className="grid place-items-center h-full w-12 text-slate-400 shrink-0">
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
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
            </div>
            <input
              type="text"
              value={query}
              onChange={handleSearch}
              placeholder="Buscar produtos..."
              className="h-full w-full outline-none text-sm text-slate-700 pr-4 bg-transparent placeholder:text-slate-400 rounded-r-full"
            />
          </div>
        </div>

        <button
          className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 hover:bg-slate-100 transition-colors hover:cursor-pointer"
          onClick={showModal}
        >
          <span className="text-sm font-medium">Carrinho</span>
          <span className="bg-brand-accent text-black text-xs px-2 py-0.5 rounded-full">
            {totalItems}
          </span>
        </button>
        {modal && <CartModal showModal={showModal} />}
      </div>
    </header>
  );
}
