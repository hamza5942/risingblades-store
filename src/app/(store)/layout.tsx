import { StoreProvider } from "@/context/StoreContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return <StoreProvider><div className="flex min-h-screen flex-col"><Header/><main className="flex-1">{children}</main><Footer/><CartDrawer/></div></StoreProvider>;
}
