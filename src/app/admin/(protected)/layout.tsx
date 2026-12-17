import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin-auth";
import AdminSidebar from "@/components/admin/AdminSidebar";
async function ProtectedWorkspace({ children }: { children: React.ReactNode }) {
  const admin = await getAdminSession();
  if (!admin) redirect("/admin/login");
  return <div className="min-h-screen md:flex"><AdminSidebar email={admin.email}/><main className="min-w-0 flex-1 p-5 md:p-9" data-reveal>{children}</main></div>;
}
export default function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<div className="min-h-screen bg-[#F4F2EE]"/>}><ProtectedWorkspace>{children}</ProtectedWorkspace></Suspense>;
}
