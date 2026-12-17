"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { BannerConfig, CartItem, Category, Product } from "@/types/store";

type StoreValue = {
  products: Product[]; categories: Category[]; bannerConfig: BannerConfig | null; loaded: boolean; refreshStore: () => Promise<void>;
  cartItems: CartItem[]; addToCart: (productId: string, quantity?: number, personalization?: string) => void;
  removeFromCart: (productId: string) => void; updateQuantity: (productId: string, quantity: number) => void;
  cartOpen: boolean; setCartOpen: (open: boolean) => void; wishlist: string[]; toggleWishlist: (productId: string) => void;
};
const StoreContext = createContext<StoreValue | null>(null);
const read = <T,>(key: string, fallback: T): T => { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback; } catch { return fallback; } };

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products,setProducts]=useState<Product[]>([]); const [categories,setCategories]=useState<Category[]>([]); const [bannerConfig,setBannerConfig]=useState<BannerConfig|null>(null); const [loaded,setLoaded]=useState(false);
  const [cartItems,setCartItems]=useState<CartItem[]>([]); const [wishlist,setWishlist]=useState<string[]>([]); const [cartOpen,setCartOpen]=useState(false);
  const refreshStore=useCallback(async()=>{try{const [weaponRes,categoryRes,bannerRes]=await Promise.all([fetch("/api/weapons",{cache:"no-store"}),fetch("/api/categories",{cache:"no-store"}),fetch("/api/banner",{cache:"no-store"})]);if(!weaponRes.ok||!categoryRes.ok||!bannerRes.ok)throw new Error("Unable to load the catalog");const [weaponData,categoryData,bannerData]=await Promise.all([weaponRes.json(),categoryRes.json(),bannerRes.json()]);setProducts(weaponData.weapons);setCategories(categoryData.categories);setBannerConfig(bannerData.banner)}catch(error){console.error(error)}finally{setLoaded(true)}},[]);
  useEffect(()=>{void refreshStore();setCartItems(read("rb-cart",[]));setWishlist(read("rb-wishlist",[]));const interval=window.setInterval(()=>void refreshStore(),30000);const onFocus=()=>void refreshStore();window.addEventListener("focus",onFocus);const channel=typeof BroadcastChannel==="undefined"?null:new BroadcastChannel("rising-blades-store");if(channel)channel.onmessage=event=>{if(event.data?.type==="refresh")void refreshStore()};return()=>{window.clearInterval(interval);window.removeEventListener("focus",onFocus);channel?.close()}},[refreshStore]);
  const addToCart=useCallback((productId:string,quantity=1,personalization?:string)=>{setCartItems(items=>{const found=items.find(item=>item.productId===productId&&item.personalization===personalization);const next=found?items.map(item=>item===found?{...item,quantity:item.quantity+quantity}:item):[...items,{productId,quantity,personalization}];localStorage.setItem("rb-cart",JSON.stringify(next));return next});setCartOpen(true)},[]);
  const removeFromCart=useCallback((productId:string)=>setCartItems(items=>{const next=items.filter(item=>item.productId!==productId);localStorage.setItem("rb-cart",JSON.stringify(next));return next}),[]);
  const updateQuantity=useCallback((productId:string,quantity:number)=>setCartItems(items=>{const next=items.map(item=>item.productId===productId?{...item,quantity:Math.max(1,quantity)}:item);localStorage.setItem("rb-cart",JSON.stringify(next));return next}),[]);
  const toggleWishlist=useCallback((productId:string)=>setWishlist(items=>{const next=items.includes(productId)?items.filter(id=>id!==productId):[...items,productId];localStorage.setItem("rb-wishlist",JSON.stringify(next));return next}),[]);
  const value=useMemo(()=>({products,categories,bannerConfig,loaded,refreshStore,cartItems,addToCart,removeFromCart,updateQuantity,cartOpen,setCartOpen,wishlist,toggleWishlist}),[products,categories,bannerConfig,loaded,refreshStore,cartItems,addToCart,removeFromCart,updateQuantity,cartOpen,wishlist,toggleWishlist]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function useStore(){const value=useContext(StoreContext);if(!value)throw new Error("useStore must be used within StoreProvider");return value}
