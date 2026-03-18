interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

export default function TextField({ label, ...props }: TextFieldProps) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <input className="field__input" {...props} />
    </label>
  )
}
