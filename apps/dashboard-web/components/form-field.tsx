interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  helper?: string;
  required?: boolean;
  defaultValue?: string;
}

export function FormField({
  label,
  name,
  type = "text",
  placeholder,
  helper,
  required = true,
  defaultValue
}: FormFieldProps) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-[#14233D]">{label}</span>
      <input
        className="hatua-focus mt-2 w-full rounded-md border border-[#D9E4EA] bg-white px-3 py-2.5 text-sm text-[#14233D] placeholder:text-[#6B7C93]"
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue}
      />
      {helper ? <span className="mt-1 block text-xs leading-5 text-[#4B5F7A]">{helper}</span> : null}
    </label>
  );
}

interface SelectFieldProps {
  label: string;
  name: string;
  helper?: string;
  options: Array<{ label: string; value: string }>;
}

export function SelectField({ label, name, helper, options }: SelectFieldProps) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-[#14233D]">{label}</span>
      <select
        className="hatua-focus mt-2 w-full rounded-md border border-[#D9E4EA] bg-white px-3 py-2.5 text-sm text-[#14233D]"
        name={name}
        required
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {helper ? <span className="mt-1 block text-xs leading-5 text-[#4B5F7A]">{helper}</span> : null}
    </label>
  );
}

