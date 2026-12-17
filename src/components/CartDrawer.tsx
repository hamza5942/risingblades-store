"use client";
import Image from "next/image";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
export default function CartDrawer() {
  const {
    products,
    cartItems,
    removeFromCart,
    updateQuantity,
    cartOpen,
    setCartOpen,
  } = useStore();
  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum +
      (products.find((p) => p.id === item.productId)?.price ?? 0) *
        item.quantity,
    0,
  );
  return (
    <>
      {cartOpen && (
        <button
          aria-label="Close basket"
          className="fixed inset-0 z-40 bg-black/40"
          onClick={() => setCartOpen(false)}
        />
      )}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform ${cartOpen ? "translate-x-0" : "translate-x-full"}`}
        aria-label="Shopping basket"
      >
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="serif text-2xl">
            Your basket{" "}
            <span className="font-sans text-sm">
              ({cartItems.reduce((n, i) => n + i.quantity, 0)})
            </span>
          </h2>
          <button aria-label="Close" onClick={() => setCartOpen(false)}>
            <X />
          </button>
        </div>
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {cartItems.length === 0 ? (
            <p className="py-16 text-center text-sm text-gray-500">
              Your basket is waiting for something special.
            </p>
          ) : (
            cartItems.map((item) => {
              const p = products.find(
                (product) => product.id === item.productId,
              );
              if (!p) return null;
              return (
                <article key={item.productId} className="flex gap-4">
                  <Image
                    src={p.images[0]}
                    alt={p.title}
                    width={96}
                    height={96}
                    unoptimized
                    className="h-24 w-24 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 text-sm font-medium">
                      {p.title}
                    </h3>
                    <p className="mt-2 font-semibold">
                      USD {p.price.toFixed(2)}
                    </p>
                    {item.personalization && (
                      <p className="mt-1 text-xs text-gray-500">
                        Engraving: {item.personalization}
                      </p>
                    )}
                    <div className="mt-3 flex items-center gap-3">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                      >
                        <Minus size={14} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        className="ml-auto text-gray-500"
                        aria-label="Remove item"
                        onClick={() => removeFromCart(item.productId)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
        <div className="border-t p-5">
          <div className="mb-4 flex justify-between font-semibold">
            <span>Subtotal</span>
            <span>USD {subtotal.toFixed(2)}</span>
          </div>
          <button className="w-full rounded-full bg-[#222] py-3.5 text-sm font-semibold text-white hover:bg-[#333]">
            Proceed to checkout
          </button>
          <p className="mt-3 text-center text-xs text-gray-500">
            Shipping and taxes calculated at checkout.
          </p>
        </div>
      </aside>
    </>
  );
}
