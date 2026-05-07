export default function Textarea({
  label,
  name,
  placeholder,
  required = false,
  value,
  onChange,
  error,
  maxLength,
  rows = 4,
  className = "",
}) {
  const charCount = value ? value.length : 0;
  const wordCount = value ? value.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <textarea
        name={name}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        rows={rows}
        className={`
          w-full px-4 py-2.5 border rounded-lg resize-none
          focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent
          transition-all duration-200
          ${error ? "border-red-500" : "border-gray-300"}
          ${className}
        `}
      />
      <div className="flex justify-between text-xs text-gray-500">
        <span>{wordCount} words</span>
        {maxLength && (
          <span>
            {charCount}/{maxLength}
          </span>
        )}
      </div>
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
}
