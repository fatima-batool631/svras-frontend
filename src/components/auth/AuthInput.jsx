const AuthInput = ({ id, label, icon: Icon, trailingIcon: TrailingIcon, className = '', ...props }) => (
  <div className="field auth-field">
    <label className="field__label" htmlFor={id}>
      {label}
    </label>
    <div className="field__input-group">
      {Icon ? <Icon className="field__icon" /> : null}
      <input
        id={id}
        className={`input ${Icon ? 'input--with-icon' : ''} ${TrailingIcon ? 'input--with-trailing-icon' : ''} ${className}`.trim()}
        {...props}
      />
      {TrailingIcon ? <TrailingIcon className="field__trailing-icon" /> : null}
    </div>
  </div>
);

export default AuthInput;
