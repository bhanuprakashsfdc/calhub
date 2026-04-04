import React from 'react';

export interface InputFieldProps {
  id: string;
  label: string;
  unit?: string;
  value: number | string;
  type?: 'number' | 'select' | 'date';
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  options?: { value: string | number; label: string }[];
  onChange: (value: number | string) => void;
  error?: string | null;
  disabled?: boolean;
}

/**
 * Reusable Calculator Input Component with built-in validation display
 */
export default function CalculatorInput({
  id,
  label,
  unit,
  value,
  type = 'number',
  min,
  max,
  step,
  placeholder,
  options,
  onChange,
  error,
  disabled = false,
}: InputFieldProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const newValue = type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value;
    onChange(newValue);
  };

  const inputId = `input-${id}`;
  const errorId = `error-${id}`;

  if (type === 'select') {
    return (
      <div className="space-y-1">
        <label htmlFor={inputId} className="label">
          {label}
        </label>
        <select
          id={inputId}
          value={value}
          onChange={handleChange}
          disabled={disabled}
          className={`input-field ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
        >
          {options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && (
          <p id={errorId} className="text-sm text-red-500" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }

  if (type === 'date') {
    return (
      <div className="space-y-1">
        <label htmlFor={inputId} className="label">
          {label}
        </label>
        <input
          id={inputId}
          type="date"
          value={value}
          onChange={handleChange}
          disabled={disabled}
          min={min ? new Date(min).toISOString().split('T')[0] : undefined}
          max={max ? new Date(max).toISOString().split('T')[0] : undefined}
          className={`input-field ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
        />
        {error && (
          <p id={errorId} className="text-sm text-red-500" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <label htmlFor={inputId} className="label">
        {label}
      </label>
      <div className="relative">
        <input
          id={inputId}
          type="number"
          value={value}
          onChange={handleChange}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          className={`input-field pr-12 ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
        />
        {unit && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm pointer-events-none">
            {unit}
          </span>
        )}
      </div>
      {error && (
        <p id={errorId} className="text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}