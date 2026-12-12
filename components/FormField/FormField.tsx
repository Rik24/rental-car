import { useField } from 'formik';
import { MdErrorOutline } from 'react-icons/md';
import css from './FormField.module.css';

interface FormFieldProps {
  name: string;
  label: string;
  type?: 'text' | 'email';
  autoComplete?: string;
  multiline?: boolean;
}

export default function FormField({
  name,
  label,
  type = 'text',
  autoComplete,
  multiline = false,
}: FormFieldProps) {
  const [field, { value, error, touched }] = useField<string>(name);
  const hasError = Boolean(touched && error);
  const isLabelVisible = hasError && value !== '';
  const errorId = `${name}-error`;

  const controlProps = {
    ...field,
    id: name,
    placeholder: label,
    autoComplete,
    className: `${css.control} ${hasError ? css.invalid : ''}`,
    'aria-invalid': hasError,
    'aria-describedby': hasError ? errorId : undefined,
  };

  return (
    <div>
      <div className={css.wrapper}>
        <label
          htmlFor={name}
          className={isLabelVisible ? css.label : 'visually-hidden'}
        >
          {label}
        </label>
        {multiline ? (
          <textarea {...controlProps} rows={3} />
        ) : (
          <input {...controlProps} type={type} />
        )}
        {hasError && (
          <MdErrorOutline size={24} className={css.icon} aria-hidden />
        )}
      </div>
      {hasError && (
        <p id={errorId} className={css.error}>
          {error}
        </p>
      )}
    </div>
  );
}
