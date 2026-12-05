import React from 'react';
import styles from './Tagline.module.css';

export interface TaglineProps extends React.HTMLAttributes<HTMLSpanElement> {
    text?: string;
    children?: React.ReactNode;
}

export function Tagline({
    text,
    children,
    className = '',
    ...rest
}: TaglineProps) {
    const classes = [styles.tagline, className].filter(Boolean).join(' ');

    return (
        <span className={classes} {...rest}>
            {text ?? children}
        </span>
    );
}

export default Tagline;
