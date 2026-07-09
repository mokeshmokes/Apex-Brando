import { AlertCircle, X } from 'lucide-react';
import './FormError.css';

const FormError = ({ message, onDismiss }) => {
    return (
        <div className="form-error-banner" role="alert">
            <div className="error-content">
                <AlertCircle size={20} />
                <span>{message}</span>
            </div>
            {onDismiss && (
                <button
                    type="button"
                    onClick={onDismiss}
                    className="error-dismiss"
                    aria-label="Dismiss error"
                >
                    <X size={20} />
                </button>
            )}
        </div>
    );
};

export default FormError;
