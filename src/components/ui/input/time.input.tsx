import TimePicker from "react-time-picker";
import {
  useController,
  type Control,
  type FieldValues,
  type Path,
  type FieldError,
  type PathValue,
} from "react-hook-form";
import "react-time-picker/dist/TimePicker.css";
import "react-clock/dist/Clock.css";

interface HookFormTimeInputProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  defaultValue?: PathValue<TFieldValues, Path<TFieldValues>>;
  label?: string;
  disabled?: boolean;
  className?: string;
  rules?: object;
  error: FieldError;
  onChange?: (value: string | null) => void;
}

export const HookFormTimeInput = <TFieldValues extends FieldValues>({
  name,
  control,
  defaultValue,
  label,
  disabled = false,
  rules = {},
  error,
  onChange,
}: HookFormTimeInputProps<TFieldValues>) => {
  const {
    field: { onChange: fieldOnChange, onBlur, value },
  } = useController<TFieldValues>({
    name,
    control,
    rules,
    defaultValue,
  });

  const handleChange = (time: string | null) => {
    fieldOnChange(time);
    onChange?.(time);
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
      <TimePicker
        onChange={handleChange}
        onBlur={onBlur}
        value={value ?? ""}
        format="h:mm a"
        disabled={disabled}
        className="!w-full text-xs rounded-xl outline-none p-[10.5px] border border-white text-black bg-white disabled:opacity-50 disabled:cursor-not-allowed"
      />
    </div>
  );
};
