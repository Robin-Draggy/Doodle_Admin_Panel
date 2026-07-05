import type { ChangeEvent, ReactNode } from "react";
import { useState, useRef } from "react";
import {
  useController,
  type Control,
  type FieldError,
  type FieldValues,
  type Path,
  type PathValue,
} from "react-hook-form";
import { FaCloudUploadAlt, FaFile, FaTimes } from "react-icons/fa";

interface FileUploadProps {
  accept?: string;
  maxSize?: number; // in MB
  multiple?: boolean;
  disabled?: boolean;
  onFileChange?: (files: File | File[] | null) => void;
}

interface HookFormFileUploadProps<TFieldValues extends FieldValues>
  extends FileUploadProps {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  defaultValue?: PathValue<TFieldValues, Path<TFieldValues>>;
  label?: string | ReactNode;
  helperText?: string;
  rules?: object;
  error?: FieldError;
  className?: string;
}

// File Upload Component
export const FileUpload: React.FC<FileUploadProps> = ({
  accept = "image/*,application/pdf",
  maxSize = 5, // 5MB default
  multiple = false,
  disabled = false,
  onFileChange,
}) => {
  const [files, setFiles] = useState<File | File[] | null>(null);
  const [error, setError] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;

    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) {
      setFiles(null);
      onFileChange?.(null);
      return;
    }

    const fileList = Array.from(selectedFiles);
    const validFiles: File[] = [];
    let errorMessage = "";

    // Validate each file
    for (const file of fileList) {
      // Check file size
      if (file.size > maxSize * 1024 * 1024) {
        errorMessage = `File "${file.name}" exceeds ${maxSize}MB limit`;
        break;
      }

      // Check file type (basic validation)
      const fileType = file.type;
      const acceptedTypes = accept.split(",").map((type) => type.trim());
      const isValidType = acceptedTypes.some((type) => {
        if (type.endsWith("/*")) {
          const category = type.split("/")[0];
          return fileType.startsWith(`${category}/`);
        }
        return fileType === type;
      });

      if (!isValidType) {
        errorMessage = `File "${file.name}" has an invalid format`;
        break;
      }

      validFiles.push(file);
    }

    if (errorMessage) {
      setError(errorMessage);
      setFiles(null);
      onFileChange?.(null);
      return;
    }

    setError("");
    const result = multiple ? validFiles : validFiles[0];
    setFiles(result);
    onFileChange?.(result);
  };

  const removeFile = (index?: number) => {
    if (disabled) return;

    if (multiple && Array.isArray(files)) {
      const newFiles = files.filter((_, i) => i !== index);
      setFiles(newFiles.length > 0 ? newFiles : null);
      onFileChange?.(newFiles.length > 0 ? newFiles : null);
    } else {
      setFiles(null);
      onFileChange?.(null);
    }
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const getFileSize = (size: number) => {
    if (size < 1024) return `${size} B`;
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="space-y-2">
      {/* Drop Zone */}
      <div
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${
          disabled
            ? "cursor-not-allowed opacity-60"
            : "cursor-pointer hover:border-primary"
        } ${
          error
            ? "border-red-500 bg-red-50 dark:bg-red-950/10"
            : "border-border hover:bg-surface/50"
        }`}
        onClick={() => !disabled && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileChange}
          disabled={disabled}
          className="absolute inset-0 opacity-0 cursor-pointer"
          aria-label="File upload"
        />

        <div className="flex flex-col items-center gap-2">
          <FaCloudUploadAlt
            className={`text-4xl ${
              error ? "text-red-500" : "text-secondary"
            }`}
          />
          <div>
            <p className="text-sm font-medium text-text">
              {files ? "File selected" : "Click to upload or drag and drop"}
            </p>
            <p className="text-xs text-secondary mt-1">
              {files
                ? `Ready to upload`
                : `${accept.replace(/,/g, ", ")} (max ${maxSize}MB)`}
            </p>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && <p className="text-sm text-red-500">{error}</p>}

      {/* File List */}
      {files && !disabled && (
        <div className="space-y-2">
          {multiple && Array.isArray(files) ? (
            files.map((file, index) => (
              <FileItem
                key={index}
                file={file}
                onRemove={() => removeFile(index)}
                getFileSize={getFileSize}
              />
            ))
          ) : (
            <FileItem
              file={files as File}
              onRemove={() => removeFile()}
              getFileSize={getFileSize}
            />
          )}
        </div>
      )}
    </div>
  );
};

// File Item Component
const FileItem: React.FC<{
  file: File;
  onRemove: () => void;
  getFileSize: (size: number) => string;
}> = ({ file, onRemove, getFileSize }) => {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-surface border border-border">
      <div className="flex items-center gap-3 min-w-0">
        <FaFile className="text-secondary flex-shrink-0" />
        <div className="min-w-0">
          <p className="text-sm font-medium text-text truncate">{file.name}</p>
          <p className="text-xs text-secondary">{getFileSize(file.size)}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-secondary hover:text-text"
        aria-label="Remove file"
      >
        <FaTimes size={16} />
      </button>
    </div>
  );
};

// Hook Form Wrapper
export const HookFormFileUpload = <TFieldValues extends FieldValues>({
  name,
  control,
  defaultValue,
  label,
  helperText,
  disabled = false,
  rules = {},
  error,
  className = "",
  accept = "image/*,application/pdf",
  maxSize = 5,
  multiple = false,
  onFileChange,
}: HookFormFileUploadProps<TFieldValues>) => {
  const {
    field: { onChange: fieldOnChange },
  } = useController({
    name,
    control,
    rules,
    defaultValue,
  });

  const handleFileChange = (files: File | File[] | null) => {
    fieldOnChange(files);
    onFileChange?.(files);
  };

  return (
    <div className={`space-y-1 ${className}`}>
      {label && (
        <div>
          {error ? (
            <p className="text-sm font-medium text-red-500">{error.message}</p>
          ) : (
            <p className="text-sm font-medium text-text">
              {label}
              {rules && Object.keys(rules).length > 0 && (
                <span className="text-primary">*</span>
              )}
            </p>
          )}
        </div>
      )}

      <FileUpload
        accept={accept}
        maxSize={maxSize}
        multiple={multiple}
        disabled={disabled}
        onFileChange={handleFileChange}
      />

      {helperText && !error && (
        <p className="text-xs text-secondary">{helperText}</p>
      )}
    </div>
  );
};

// Example usage with preview
export const FileUploadWithPreview: React.FC<FileUploadProps> = ({
  accept = "image/*",
  maxSize = 5,
  multiple = false,
  disabled = false,
  onFileChange,
}) => {
  const [files, setFiles] = useState<File | File[] | null>(null);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;

    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) {
      setFiles(null);
      setPreviewUrls([]);
      onFileChange?.(null);
      return;
    }

    const fileList = Array.from(selectedFiles);
    
    // Clean up old URLs
    previewUrls.forEach((url) => URL.revokeObjectURL(url));
    
    const urls = fileList.map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);

    const result = multiple ? fileList : fileList[0];
    setFiles(result);
    onFileChange?.(result);
  };

  const removeFile = (index?: number) => {
    if (disabled) return;

    if (multiple && Array.isArray(files)) {
      const newFiles = files.filter((_, i) => i !== index);
      const newUrls = previewUrls.filter((_, i) => i !== index);
      setFiles(newFiles.length > 0 ? newFiles : null);
      setPreviewUrls(newUrls);
      onFileChange?.(newFiles.length > 0 ? newFiles : null);
    } else {
      // Revoke the URL to avoid memory leaks
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
      setFiles(null);
      setPreviewUrls([]);
      onFileChange?.(null);
    }
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-4">
      <div
        className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-all ${
          disabled
            ? "cursor-not-allowed opacity-60"
            : "cursor-pointer hover:border-primary"
        } border-border`}
        onClick={() => !disabled && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileChange}
          disabled={disabled}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
        <div className="flex flex-col items-center gap-2">
          <FaCloudUploadAlt className="text-4xl text-secondary" />
          <div>
            <p className="text-sm font-medium text-text">
              {previewUrls.length > 0
                ? `${previewUrls.length} file(s) selected`
                : "Upload images"}
            </p>
            <p className="text-xs text-secondary">
              {accept} (max {maxSize}MB)
            </p>
          </div>
        </div>
      </div>

      {/* Image Previews */}
      {previewUrls.length > 0 && !disabled && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {previewUrls.map((url, index) => (
            <div key={index} className="relative group">
              <img
                src={url}
                alt={`Preview ${index + 1}`}
                className="w-full h-32 object-cover rounded-xl border border-border"
              />
              <button
                type="button"
                onClick={() => removeFile(index)}
                className="absolute -top-2 -right-2 p-1 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                aria-label="Remove image"
              >
                <FaTimes size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};