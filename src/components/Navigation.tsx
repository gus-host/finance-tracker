import { Link, useLocation } from "react-router-dom";
import { navData } from "../data/nav.data";
import clsx from "clsx";

function Navigation() {
  const { pathname } = useLocation();
  return (
    <nav className="w-62.5 py-8 px-4 rounded-2xl border border-gray-200 shrink grow-0 fixed bg-white tracking-widest max-[900px]:w-full max-[900px]:bottom-0 max-[900px]:left-0 max-[900px]:rounded-none z-99 max-[600px]:py-4 max-[600px]:px-6">
      <ul className="flex min-[900px]:flex-col min-[900px]:gap-6 max-[900px]:justify-between max-[900px]:items-center gap-3 ">
        {navData.map((link, i) => (
          <li key={i}>
            <Link
              to={link.to}
              className={clsx(
                "flex items-center gap-2  rounded-full min-[900px]:px-3 min-[600px]:py-2 max-[600px]:p-4",
                pathname === link.to
                  ? "text-primary-600 bg-primary-50"
                  : "hover:text-primary-400 transition-all hover:bg-gray-50",
              )}
            >
              <link.Icon size={28} />
              <p className="text-[20px] max-[600px]:hidden">{link.text}</p>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
