import { useEffect, useId, useRef, useState } from 'react';
import { LuChevronDown } from 'react-icons/lu';
import css from './Select.module.css';

interface SelectProps {
  label: string;
  buttonText: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

export default function Select({
  label,
  buttonText,
  options,
  value,
  onChange,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handleOutside = (event: Event) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('focusin', handleOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('focusin', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div className={css.wrapper} ref={wrapperRef}>
      <span className={css.label} id={`${id}-label`}>
        {label}
      </span>

      <button
        type="button"
        className={css.button}
        ref={buttonRef}
        id={`${id}-button`}
        aria-labelledby={`${id}-label ${id}-button`}
        aria-expanded={isOpen}
        disabled={options.length === 0}
        onClick={() => setIsOpen(!isOpen)}
      >
        {buttonText}
        <LuChevronDown className={css.icon} aria-hidden="true" />
      </button>

      {isOpen && (
        <div className={css.dropdown}>
          <ul className={css.list}>
            {options.map(option => (
              <li key={option}>
                <button
                  type="button"
                  className={css.option}
                  aria-current={option === value}
                  onClick={() => handleSelect(option)}
                >
                  {option}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
