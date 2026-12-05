import React from 'react';
import styles from './Title.module.css';

export type TitleElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export type TitleVariant = 'section' | 'hero';

export interface TitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
    as?: TitleElement;
    variant?: TitleVariant;
    text?: string;
    children?: React.ReactNode;
}

export function Title({
    as: Component = 'h2',
    variant,
    text,
    children,
    className = '',
    ...rest
}: TitleProps) {
    const resolvedVariant = variant ?? (Component === 'h1' ? 'hero' : 'section');
    const classes = [
        styles.title,
        resolvedVariant === 'hero' ? styles.hero : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <Component className={classes} {...rest}>
            {text ?? children}
        </Component>
    );
}

export default Title;
