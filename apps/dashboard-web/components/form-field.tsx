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
      <span className="text-[13px] font-semibold text-[#14233D]">{label}</span>
      <input
        className="hatua-focus mt-1.5 w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] bg-white px-3 py-2 text-[13px] text-[#14233D] placeholder:text-[#6B7C93]"
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue}
      />
      {helper ? <span className="mt-1 block text-[11.5px] leading-[1.4] text-[#4B5F7A]">{helper}</span> : null}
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
      <span className="text-[13px] font-semibold text-[#14233D]">{label}</span>
      <select
        className="hatua-focus mt-1.5 w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] bg-white px-3 py-2 text-[13px] text-[#14233D]"
        name={name}
        required
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {helper ? <span className="mt-1 block text-[11.5px] leading-[1.4] text-[#4B5F7A]">{helper}</span> : null}
    </label>
  );
}

