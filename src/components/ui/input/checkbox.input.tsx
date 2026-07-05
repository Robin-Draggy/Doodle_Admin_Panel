import { MdDone } from "react-icons/md";
import {
  useController,
  type Control,
  type FieldValues,
  type FieldError,
  type Path,
  type PathValue,
} from "react-hook-form";
import type { ChangeEvent } from "react";

interface HookFormCheckboxProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  defaultValue?: PathValue<TFieldValues, Path<TFieldValues>>;
  label?: string;
  disabled?: boolean;
  rules: object;
  error?: FieldError;
  onChange?: (checked: boolean) => void;
  className?: string;
}

export const HookFormCheckboxInput = <TFieldValues extends FieldValues>({
  name,
  control,
  defaultValue,
  label,
  disabled = false,
  rules = {},
  error,
  onChange,
  className,
}: HookFormCheckboxProps<TFieldValues>) => {
  const {
    field: { onChange: fieldOnChange, onBlur, value },
  } = useController<TFieldValues>({
    name,
    control,
    rules,
    defaultValue,
  });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const checked = event.target.checked;
    fieldOnChange(checked);
    onChange?.(checked);
  };

  return (
    <div className="flex items-center">
      <label className="relative flex items-center justify-center cursor-pointer">
        <input
          id={name}
          type="checkbox"
          name={name}
          checked={value}
          disabled={disabled}
          onBlur={onBlur}
          onChange={handleChange}
          className={`w-8 h-8 rounded-lg appearance-none transition duration-200 ease-in-out bg-white disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
        />
        {value && <MdDone size={20} className="absolute text-dark" />}
      </label>

      {label &&
        (error ? (
          <label
            htmlFor={name}
            className="ml-2 text-sm font-medium text-red-500"
          >
            {error.message}
          </label>
        ) : (
          <label
            htmlFor={name}
            className="ml-2 text-sm font-medium text-black dark:text-white"
          >
            {label}
          </label>
        ))}
    </div>
  );
};
