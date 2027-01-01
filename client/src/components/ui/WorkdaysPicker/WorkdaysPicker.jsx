// components/ui/WorkdaysPicker/WorkdaysPicker.jsx
import "./WorkdaysPicker.css";
import Label from "../Label/Label";

const DAYS = ["Hën", "Mar", "Mër", "Enj", "Pre", "Sht", "Die"];

function WorkdaysPicker({ label, value, onChange }) {
  const toggleDay = (day) => {
    if (value.includes(day)) {
      onChange(value.filter((d) => d !== day));
    } else {
      onChange([...value, day]);
    }
  };

  return (
    <div>
      {label && <Label>{label}</Label>}
      <div role="group" aria-label={label} className="mt-1 grid grid-cols-7 gap-1">
        {DAYS.map((day) => (
          <button
            key={day}
            type="button"
            onClick={() => toggleDay(day)}
            aria-pressed={value.includes(day)}
            className={`rounded-xl py-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-orange-500 min-[360px]:text-sm ${
              value.includes(day)
                ? "bg-orange-500 text-white"
                : "bg-orange-50 hover:bg-orange-100"
            }`}
          >
            {day}
          </button>
        ))}
      </div>
    </div>
  );
}

export default WorkdaysPicker;
