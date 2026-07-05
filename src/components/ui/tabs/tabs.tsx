import {
  Children,
  isValidElement,
  useState,
  type FC,
  type JSX,
  type ReactNode,
} from "react";

interface ParentProps {
  items: string[];
  labelClassName?: string;
  children: ReactNode;
}

interface ChildProps {
  className?: string;
  children: ReactNode;
}

export const Tabs: FC<ParentProps> & { Tab: FC<ChildProps> } = ({
  items,
  labelClassName = "",
  children,
}): JSX.Element => {
  const [activeTab, setActiveTab] = useState<string>(items[0]);

  return (
    <div className="w-full space-y-4">
      {/* Tab Headers */}
      <div
        className={`w-full overflow-x-scroll hidden-scrollbar rounded-xl px-4 py-2 flex justify-between items-center text-sm font-bold text-white bg-primary ${labelClassName}`}
      >
        {items.map((item) => (
          <div
            key={item}
            onClick={() => setActiveTab(item)}
            className={`cursor-pointer px-4 py-2 rounded-lg min-w-16 text-center transition-all duration-300 ${
              activeTab === item
                ? "bg-[#738196] dark:bg-[#0E172A]"
                : "hover:bg-white/20"
            }`}
          >
            {item}
          </div>
        ))}
      </div>
      {/* Tab Content */}
      <div>
        {Children.toArray(children).map((child, index) => {
          if (
            isValidElement<ChildProps>(child) &&
            index === items.indexOf(activeTab)
          ) {
            return child;
          }
          return null;
        })}
      </div>
    </div>
  );
};

const Tab: FC<ChildProps> = ({ children, className = "" }): JSX.Element => {
  return (
    <div className={`rounded-xl p-4 bg-primary dark:bg-secondary text-white ${className}`}>
      {children}
    </div>
  );
};

// Assign as sub-component
Tabs.Tab = Tab;