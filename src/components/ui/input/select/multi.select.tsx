import type { MultiValue, StylesConfig } from "react-select";
import Select from "react-select";
import { MdOutlineArrowDropDown, MdClear } from "react-icons/md";
import type { IOption } from "src/interfaces/option.interface";
import {
  type Path,
  type Control,
  type PathValue,
  type FieldError,
  type FieldValues,
  useController,
} from "react-hook-form";
import { useTheme } from "src/context/theme.context";

interface HookFormMultiSelectProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  defaultValue?: PathValue<TFieldValues, Path<TFieldValues>>;
  label?: string;
  placeholder?: string;
  options: IOption[];
  disabled?: boolean;
  rules?: object;
  error: FieldError | undefined;
  onChange?: (value: IOption[]) => void;
}

// Select component for react-select
export const HookFormMultiSelect = <TFieldValues extends FieldValues>({
  name,
  control,
  defaultValue,
  label,
  placeholder,
  options,
  disabled = false,
  rules = {},
  error,
  onChange,
}: HookFormMultiSelectProps<TFieldValues>) => {
  const {
    field: { onChange: fieldOnChange, onBlur, value },
  } = useController({
    name,
    control,
    rules,
    defaultValue,
  });
  const { darkMode } = useTheme();

  // Custom ClearIndicator Component
  const ClearIndicator = ({ clearValue }: { clearValue: () => void }) => {
    return (
      <div
        onClick={clearValue}
        style={{
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          padding: "0 8px",
        }}
      >
        <MdClear size={18} />
      </div>
    );
  };

  const handleChange = (newValue: MultiValue<IOption>) => {
    const selected = Array.from(newValue ?? []);
    fieldOnChange(selected);
    onChange?.(selected);
  };

  return (
    <div className="space-y-1">
      {label && (
        <div>
          {error ? (
            <p className="text-sm font-medium text-red-500">{error?.message}</p>
          ) : (
            <p className="text-sm font-medium text-black dark:text-white">
              {label}
              {rules && Object.keys(rules).length > 0 && (
                <span className="text-primary">*</span>
              )}
            </p>
          )}
        </div>
      )}
      <Select
        isMulti
        isClearable
        value={value}
        onChange={handleChange}
        onBlur={onBlur}
        options={options}
        placeholder={placeholder}
        isDisabled={disabled}
        components={{
          DropdownIndicator: () => <MdOutlineArrowDropDown size={20} />,
          ClearIndicator,
          IndicatorSeparator: () => null,
        }}
        styles={customStyles(darkMode)}
      />
    </div>
  );
};

// Custom styles for react-select
const customStyles = (darkMode: boolean): StylesConfig<IOption, true> => ({
  control: (provided) => ({
    ...provided,
    fontSize: 12,
    minWidth: "100%",
    minHeight: 50,
    background: "var(--color-surface)",
    border: "2px solid var(--color-border)",
    boxShadow: "none",
    borderRadius: "12px",
    padding: "0px 8px 0px 6px",
    "&:hover": {
      borderColor: "var(--color-primary)",
    },
  }),
  placeholder: (provided) => ({
    ...provided,
    color: "var(--color-secondary)",
  }),
  singleValue: (provided) => ({
    ...provided,
    color: "var(--color-text)",
  }),
  dropdownIndicator: (provided) => ({
    ...provided,
    padding: 4,
    color: "var(--color-secondary)",
    "&:hover": {
      color: "var(--color-text)",
    },
  }),
  clearIndicator: (provided) => ({
    ...provided,
    padding: 4,
    color: "var(--color-secondary)",
    "&:hover": {
      color: "var(--color-text)",
    },
  }),

  // Customize the dropdown background color
  menu: (provided) => ({
    ...provided,
    backgroundColor: "var(--color-surface)",
    borderRadius: "12px",
    border: "1px solid var(--color-border)",
    fontSize: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  }),
  menuList: (provided) => ({
    ...provided,
    backgroundColor: "var(--color-surface)",
    padding: "4px",
    border: "0px",
    fontSize: "12px",
    borderRadius: "12px",
  }),
  option: (provided, state) => ({
    ...provided,
    fontSize: "12px",
    borderRadius: "8px",
    margin: "2px 0",
    backgroundColor: state.isSelected 
      ? "var(--color-primary)" 
      : state.isFocused 
        ? darkMode 
          ? "rgba(148, 163, 184, 0.1)" 
          : "rgba(30, 41, 59, 0.1)"
        : "transparent",
    color: state.isSelected 
      ? "var(--color-primary)" 
      : "var(--color-primary)",
    "&:hover": {
      backgroundColor: "var(--color-primary)",
      color: "var(--color-secondary)",
    },
  }),
  multiValue: (provided) => ({
    ...provided,
    backgroundColor: darkMode ? "var(--color-primary)" : "var(--color-primary)",
    borderRadius: "6px",
  }),
  multiValueLabel: (provided) => ({
    ...provided,
    color: darkMode ? "var(--color-surface)" : "var(--color-surface)",
    fontSize: "11px",
    padding: "2px 6px",
  }),
  multiValueRemove: (provided) => ({
    ...provided,
    color: darkMode ? "var(--color-surface)" : "var(--color-surface)",
    cursor: "pointer",
    borderRadius: "0 6px 6px 0",
    padding: "0 6px",
    "&:hover": {
      backgroundColor: "rgba(0, 0, 0, 0.2)",
      color: "var(--color-surface)",
    },
  }),
});