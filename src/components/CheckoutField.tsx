type Props = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  type?: 'text' | 'email' | 'tel'
  autoComplete?: string
  multiline?: boolean
  required?: boolean
}

export function CheckoutField({ id, label, value, onChange, error, type, autoComplete, multiline, required }: Props) {
  const accessibility = {
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? id + '-error' : undefined,
  }

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea id={id} rows={3} value={value} onChange={(event) => onChange(event.target.value)} {...accessibility} />
      ) : (
        <input id={id} type={type ?? 'text'} autoComplete={autoComplete} required={required}
          value={value} onChange={(event) => onChange(event.target.value)} {...accessibility} />
      )}
      {error && <p className="form-error" id={id + '-error'}>{error}</p>}
    </div>
  )
}
