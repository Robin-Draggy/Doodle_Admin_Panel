import { AnimatePresence, motion } from "framer-motion";
import {
  type ReactNode,
  type FC,
  type JSX,
  Fragment,
  useState,
  useEffect,
  useRef,
} from "react";
import { MdKeyboardArrowDown } from "react-icons/md";

// Size mapping
const menuSIzeMap: Record<string, string> = {
  sm: "w-40",
  md: "w-60",
  lg: "w-80",
  full: "w-full",
};

// Position mapping
const menuPositionMap: Record<string, string> = {
  left: "left-0",
  right: "right-0",
  center: "left-1/2 transform -translate-x-1/2",
};

// Main Dropdown Props
interface DropdownProps {
  label: string | ReactNode;
  children: ReactNode;
  labelClassName?: string;
  menuSize?: "sm" | "md" | "lg" | "full";
  menuPosition?: "left" | "right" | "center";
}

// Dropdown Item Props
interface ItemProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

const Item: FC<ItemProps> = ({
  onClick = () => {},
  className = "",
  children,
}) => {
  return (
    <div
      onClick={onClick}
      className={`p-3 rounded-lg cursor-pointer transition-all duration-300 text-xs hover:bg-secondary dark:bg-primary text-white ${className}`}
    >
      {children}
    </div>
  );
};

export const Dropdown: FC<DropdownProps> & {
  Item: FC<ItemProps>;
} = ({
  label,
  children,
  labelClassName = "",
  menuSize = "md",
  menuPosition = "left",
}): JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <div
        className={`flex items-center justify-between p-3 rounded-xl gap-4 capitalize text-white text-xs bg-primary cursor-pointer ${labelClassName}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {typeof label === "string" ? (
          <Fragment>
            <p>{label}</p>
            <MdKeyboardArrowDown
              size={20}
              className={`transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </Fragment>
        ) : (
          label
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 10 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className={`absolute top-14 z-50 max-w-md p-3 space-y-1.5 rounded-xl shadow-lg bg-primary ${menuSIzeMap[menuSize]} ${menuPositionMap[menuPosition]}`}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

Dropdown.Item = Item;
