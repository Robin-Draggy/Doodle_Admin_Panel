import { FiMenu, FiMoon, FiSun, FiUser } from "react-icons/fi";

import { useSidebar } from "src/context/sidebar.context";
import { useTheme } from "src/context/theme.context";

export const DashboardNavbar = () => {
  const { mobileOpen, toggleMobile } = useSidebar();
  const { darkMode, toggleTheme } = useTheme();

  console.log("drawer", mobileOpen)

  return (
    <header
      className="
        sticky
        top-0
        z-30
        flex
        h-16
        items-center
        justify-between
        rounded-xl
        border
        border-border
        bg-white
        px-6
        shadow-sm
        dark:bg-dark-light
      "
    >
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleMobile}
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-lg
            transition-colors
            hover:bg-gray-100
            dark:hover:bg-dark
            lg:hidden
          "
          aria-label="Open navigation"
        >
          <FiMenu size={20} />
        </button>

        <h1 className="text-xl font-semibold text-dark dark:text-white">
          Dashboard
        </h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-lg
            transition-colors
            hover:bg-gray-100
            dark:hover:bg-dark
          "
          aria-label="Toggle theme"
        >
          {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>

        <button
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-primary
            text-white
            transition-transform
            hover:scale-105
          "
          aria-label="Account"
        >
          <FiUser size={18} />
        </button>
      </div>
    </header>
  );
};
