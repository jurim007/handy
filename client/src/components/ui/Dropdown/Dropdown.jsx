// components/ui/Dropdown/Dropdown.jsx
import { useId } from "react";
import { ChevronDown } from "lucide-react";
import "./Dropdown.css";
import Label from "../Label/Label.jsx";

function Dropdown({
                      label,
                      icon: Icon,
                      options,
                      value,
                      onChange,
                      placeholder = "Zgjidh",
                      required,
                      ariaLabel,
                  }) {
    const id = useId();
    const items = options.map((o) =>
        typeof o === "string" ? {value: o, label: o} : o
    );

    return (
        <div>
            {label && <Label htmlFor={id}>{label}</Label>}
            <div className="relative flex items-center">
                {Icon && (
                    <Icon
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-500"
                    />
                )}
                <select
                    id={id}
                    value={value}
                    onChange={onChange}
                    required={required}
                    aria-label={ariaLabel}
                    className={`w-full appearance-none truncate bg-white border border-gray-200 rounded-full px-3 py-2 pr-9 pl-10 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 ${
                        value === "" ? "text-gray-500" : "text-gray-900"
                    }`}
                >
                    <option value="">{placeholder}</option>
                    {items.map((item) => (
                        <option key={item.value} value={item.value}>
                            {item.label}
                        </option>
                    ))}
                </select>
                <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3 text-gray-400"
                />
            </div>
        </div>
    );
}

export default Dropdown;
