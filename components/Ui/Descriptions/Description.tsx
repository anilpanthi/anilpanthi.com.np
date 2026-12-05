import React from 'react';
import styles from './Description.module.css';

export interface DescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
    text?: string;
    children?: React.ReactNode;
}

export function Description({
    text,
    children,
    className = '',
    ...rest
}: DescriptionProps) {
    const classes = [styles.description, className].filter(Boolean).join(' ');

    return (
        <p className={classes} {...rest}>
            {text ?? children}
        </p>
    );
}

export default Description;
