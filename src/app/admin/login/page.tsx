import Image from "next/image";
import AdminLoginForm from "@/components/admin/AdminLoginForm";
export default function AdminLoginPage(){return <main className="grid min-h-screen place-items-center px-4 py-10" data-reveal><div className="w-full max-w-md"><Image src="/rising-blades-brand-refresh.png" alt="Rising Blades" width={100} height={100} className="mx-auto mb-5 h-24 w-24 rounded-xl bg-white object-contain"/><AdminLoginForm/><a href="/" className="mt-5 block text-center text-xs text-gray-500 hover:underline">Return to storefront</a></div></main>}
