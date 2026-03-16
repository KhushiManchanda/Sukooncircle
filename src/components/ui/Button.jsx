import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, to, onClick, variant = 'primary', className, disabled, type = 'button', icon: Icon }) => {
    const styles = {
        primary: "btn-primary",
        secondary: "btn-secondary",
        outline: "border border-sukoon-charcoal text-sukoon-charcoal px-8 py-3 rounded-none transition-all duration-300 hover:bg-sukoon-charcoal hover:text-white text-sm uppercase tracking-widest font-medium disabled:opacity-30",
        ghost: "text-xs uppercase tracking-[0.2em] font-bold text-sukoon-charcoal hover:text-sukoon-clay transition-colors flex items-center justify-center gap-2"
    };

    const Component = to ? Link : 'button';
    const finalClass = twMerge(styles[variant], className);

    return (
        <Component
            to={to}
            onClick={onClick}
            className={finalClass}
            disabled={disabled}
            type={type}
        >
            <span className="flex items-center justify-center gap-3">
                {children}
                {Icon && <Icon size={18} className="group-hover:translate-x-1 transition-transform" />}
            </span>
        </Component>
    );
};

export default Button;
