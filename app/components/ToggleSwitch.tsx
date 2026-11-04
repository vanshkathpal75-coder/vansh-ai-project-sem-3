"use client";
import { useState } from "react";

interface ToggleSwitchProps {
  defaultChecked?: boolean;
  checked?: boolean;
  onChange?: (nextValue: boolean) => void;
  colorClass?: string;
}

export default function ToggleSwitch({
  defaultChecked = false,
  checked,
  onChange,
  colorClass = "peer-checked:bg-[#006d32]",
}: ToggleSwitchProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isChecked = checked ?? internalChecked;

  const handleChange = () => {
    const nextValue = !isChecked;
    if (onChange) onChange(nextValue);
    if (checked === undefined) setInternalChecked(nextValue);
  };

  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        className="sr-only peer"
        checked={isChecked}
        onChange={handleChange}
      />
      <div
        className={`w-11 h-6 bg-[#d3e4fe] rounded-full peer
          after:content-[''] after:absolute after:top-0.5 after:left-[2px]
          after:bg-white after:border-gray-300 after:border after:rounded-full
          after:h-5 after:w-5 after:transition-all
          peer-checked:after:translate-x-full peer-checked:after:border-white
          ${colorClass}`}
      />
    </label>
  );
}
