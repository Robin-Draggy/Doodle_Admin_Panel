import {
  useController,
  type Control,
  type FieldValues,
  type Path,
  type PathValue,
  type FieldError,
} from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface HookFormDateInputProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  defaultValue?: PathValue<TFieldValues, Path<TFieldValues>>;
  label?: string;
  disabled?: boolean;
  rules?: object;
  error: FieldError;
  onChange?: (date: Date | null) => void;
}

export const HookFormDateInput = <TFieldValues extends FieldValues>({
  name,
  control,
  defaultValue,
  label,
  disabled = false,
  rules = {},
  error,
  onChange,
}: HookFormDateInputProps<TFieldValues>) => {
  const {
    field: { onChange: fieldOnChange, onBlur, value },
  } = useController<TFieldValues>({
    name,
    control,
    rules,
    defaultValue,
  });

  const handleChange = (date: Date | null) => {
    fieldOnChange(date);
    onChange?.(date);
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
      <DatePicker
        onChange={handleChange}
        onBlur={onBlur}
        selected={value ? new Date(value) : null}
        dateFormat="dd/MM/yyyy"
        placeholderText="dd/mm/yyyy"
        disabled={disabled}
        className="!w-full text-xs rounded-xl outline-none p-4 border border-border text-secondary dark:text-primary accent-primary disabled:opacity-50 disabled:cursor-not-allowed"
      />
    </div>
  );
};
