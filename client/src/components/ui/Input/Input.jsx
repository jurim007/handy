// components/ui/Input/Input.jsx
import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import "./Input.css";
import Label from "../Label/Label";

function Input({
  label,
  icon: Icon,
  type = "text",
  ...inputProps
}) {
  const id = useId();
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const ToggleIcon = showPassword ? EyeOff : Eye;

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
        <input
          {...inputProps}
          id={id}
          type={isPassword && showPassword ? "text" : type}
          className={`w-full bg-white border border-gray-200 rounded-full px-3 py-2 pl-10 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 ${
            isPassword ? "pr-11" : ""
          }`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Fshih fjalëkalimin" : "Shfaq fjalëkalimin"}
            className="absolute right-1 grid h-9 w-9 place-items-center rounded-full text-gray-500 hover:text-orange-500 focus-visible:outline-2 focus-visible:outline-orange-500"
          >
            <ToggleIcon size={18} />
          </button>
        )}
      </div>
    </div>
  );
}

export default Input;
