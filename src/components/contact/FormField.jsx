import './FormField.css';

const FormField = ({
    label,
    name,
    type = 'text',
    value,
    onChange,
    onBlur,
    error,
    required = false,
    placeholder,
    rows,
    options,
    maxLength,
}) => {
    const fieldId = `field-${name}`;
    const errorId = `error-${name}`;

    // Text input or email/tel
    if (type === 'text' || type === 'email' || type === 'tel' || type === 'url') {
        return (
            <div className="form-field">
                <label htmlFor={fieldId} className="form-label">
                    {label}
                    {required && <span className="required-indicator" aria-label="required">*</span>}
                </label>
                <input
                    id={fieldId}
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    placeholder={placeholder}
                    required={required}
                    maxLength={maxLength}
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={error ? errorId : undefined}
                    className={error ? 'error' : ''}
                />
                {error && (
                    <span id={errorId} className="form-error" role="alert">
                        {error}
                    </span>
                )}
            </div>
        );
    }

    // Textarea
    if (type === 'textarea') {
        return (
            <div className="form-field">
                <label htmlFor={fieldId} className="form-label">
                    {label}
                    {required && <span className="required-indicator" aria-label="required">*</span>}
                </label>
                <textarea
                    id={fieldId}
                    name={name}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    placeholder={placeholder}
                    required={required}
                    rows={rows || 5}
                    maxLength={maxLength}
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={error ? errorId : undefined}
                    className={error ? 'error' : ''}
                />
                {maxLength && (
                    <span className="character-count">
                        {value.length} / {maxLength}
                    </span>
                )}
                {error && (
                    <span id={errorId} className="form-error" role="alert">
                        {error}
                    </span>
                )}
            </div>
        );
    }

    // Select dropdown
    if (type === 'select') {
        return (
            <div className="form-field">
                <label htmlFor={fieldId} className="form-label">
                    {label}
                    {required && <span className="required-indicator" aria-label="required">*</span>}
                </label>
                <select
                    id={fieldId}
                    name={name}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    required={required}
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={error ? errorId : undefined}
                    className={error ? 'error' : ''}
                >
                    {options?.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                {error && (
                    <span id={errorId} className="form-error" role="alert">
                        {error}
                    </span>
                )}
            </div>
        );
    }

    // Radio buttons
    if (type === 'radio') {
        return (
            <div className="form-field">
                <fieldset>
                    <legend className="form-label">
                        {label}
                        {required && <span className="required-indicator" aria-label="required">*</span>}
                    </legend>
                    <div className="radio-group">
                        {options?.map((option) => (
                            <label key={option.value} className="radio-label">
                                <input
                                    type="radio"
                                    name={name}
                                    value={option.value}
                                    checked={value === option.value}
                                    onChange={onChange}
                                    onBlur={onBlur}
                                    required={required}
                                    aria-invalid={error ? 'true' : 'false'}
                                />
                                <span>{option.label}</span>
                            </label>
                        ))}
                    </div>
                    {error && (
                        <span id={errorId} className="form-error" role="alert">
                            {error}
                        </span>
                    )}
                </fieldset>
            </div>
        );
    }

    return null;
};

export default FormField;
