import Link from "next/link";
import { Camera, AtSign, CirclePlay } from "lucide-react";
const columns = [
  { title: "Shop", links: ["All blades", "Swords", "Knives", "Axes"] },
  {
    title: "Custom Forge",
    links: ["Request a custom order", "Personal engraving", "How it works"],
  },
  { title: "About", links: ["Our craft", "Materials", "Our story"] },
  { title: "Help", links: ["Shipping & delivery", "Returns", "Contact us"] },
];
export default function Footer() {
  return (
    <footer className="mt-16 bg-[#F4F2EE] text-[#292724]">
      <div className="page-wrap py-12">
        <p className="serif mb-10 text-center text-3xl max-sm:text-2xl">
          Forging heirlooms with a story. Crafted to last.
        </p>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {columns.map((c) => (
            <div key={c.title}>
              <h3 className="mb-4 text-xs font-bold uppercase tracking-[.14em]">
                {c.title}
              </h3>
              <ul className="space-y-3 text-sm text-[#66625c]">
                {c.links.map((link) => (
                  <li key={link}>
                    <Link href="/#catalog" className="hover:text-black">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#ddd9d1] pt-5 text-xs text-[#67635d]">
          <span>United States · USD $</span>
          <div className="flex gap-4">
            <Camera size={17} />
            <AtSign size={17} />
            <CirclePlay size={17} />
          </div>
          <div className="flex items-center gap-4"><Link href="/admin/login" className="hover:text-[#6E0202]">Admin</Link><span>© 2026 Rising Blades</span></div>
        </div>
      </div>
    </footer>
  );
}
