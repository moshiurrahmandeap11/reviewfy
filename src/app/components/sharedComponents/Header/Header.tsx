import { navItems } from "@/data/navItems";
import Link from "next/link";

const Header = () => {
  return (
    <div className="flex items-center gap-10">
      {/* left logo */}
      <div>
        <h1 className="text-orange-600 font-bold text-2xl">Reviewfy</h1>
      </div>
      <div className="flex gap-4">
        {navItems.map((nav) => (
          <div key={nav.id}>
            <Link href={`${nav.href}`}>{nav.name}</Link>
          </div>
        ))}
      </div>
      <div>
        <Link href={"/auth/signin"}>Sign In</Link>
      </div>
    </div>
  );
};

export default Header;
