import type { ChangeEvent, ReactNode } from "react";
import {
  useController,
  type Control,
  type FieldError,
  type FieldValues,
  type Path,
  type PathValue,
} from "react-hook-form";

interface HookFormTextareaInputProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  defaultValue: PathValue<TFieldValues, Path<TFieldValues>>;
  label: string | ReactNode;
  placeholder?: string;
  type: "text" | "password" | "email";
  disabled?: boolean;
  className?: string;
  rules: object;
  error?: FieldError;
  rows?: number;
  onChange?: (value: string) => void;
}

export const HookFormTextareaInput = <TFieldValues extends FieldValues>({
  name,
  control,
  defaultValue,
  label,
  placeholder,
  disabled = false,
  rules = {},
  error,
  rows = 4,
  onChange,
}: HookFormTextareaInputProps<TFieldValues>) => {
  const {
    field: { onChange: fieldOnChange, onBlur, value },
  } = useController<TFieldValues>({
    name,
    control,
    rules,
    defaultValue,
  });

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const inputValue = event.target.value;
    fieldOnChange(inputValue);
    onChange?.(inputValue);
  };

  return (
    <div className="space-y-1">
      {label && (
        <div>
          {error ? (
            <p className="text-sm font-medium text-red-500">{error.message}</p>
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
      <textarea
        rows={rows}
        onChange={handleChange}
        onBlur={onBlur}
        value={value ?? ""}
        name={name}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full text-xs rounded-xl  p-4 border border-border text-secondary dark:text-primary accent-primary disabled:opacity-50 disabled:cursor-not-allowed"
      />
    </div>
  );
};
