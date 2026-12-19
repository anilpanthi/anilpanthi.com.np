"use client";
import React from 'react'
import Link from 'next/link'
import { scrollToHashTarget } from '../scrollToHash'
import styles from './Button.module.css'

export type ButtonAppearance =
    | 'primary'
    | 'secondary'
    | 'outline'
    | 'ghost'
    | 'outlineBlack'
    | 'simpleLinkbtn'
    | 'blackBtn'

export type ButtonSize = 'sm' | 'md' | 'lg'
export type ButtonShape = 'default' | 'pill'

interface BaseProps {
    label?: string
    children?: React.ReactNode
    iconLeft?: React.ReactNode
    iconRight?: React.ReactNode
    appearance?: ButtonAppearance
    size?: ButtonSize
    shape?: ButtonShape
    fullWidth?: boolean
    className?: string
}

/* ---------- Button ---------- */
interface NativeButtonProps extends BaseProps, React.ButtonHTMLAttributes<HTMLButtonElement> {
    href?: never
}

/* ---------- Link Button ---------- */
interface LinkButtonProps extends BaseProps, React.AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string
    target?: string
    prefetch?: boolean
}

type ButtonProps = NativeButtonProps | LinkButtonProps

export const Button: React.FC<ButtonProps> = ({
    label,
    children,
    iconLeft,
    iconRight,
    appearance = 'primary',
    size = 'md',
    shape = 'default',
    fullWidth = false,
    className = '',
    href,
    ...rest
}) => {
    const classes = [
        styles.button,
        styles[appearance],
        styles[size],
        shape === 'pill' ? styles.pill : '',
        fullWidth ? styles.fullWidth : '',
        className,
    ]
        .filter(Boolean)
        .join(' ')

    const content = (
        <>
            {iconLeft && <span className={styles.icon}>{iconLeft}</span>}
            <span className={styles.text}>{label || children}</span>
            {iconRight && <span className={styles.icon}>{iconRight}</span>}
        </>
    )

    if (href) {
        const isHashLink = href.startsWith('#')
        const isExternalLink =
            /^(https?:)?\/\//i.test(href) ||
            href.startsWith('mailto:') ||
            href.startsWith('tel:')
        const {
            onClick,
            target,
            rel,
            prefetch = true,
            ...anchorRest
        } = rest as React.AnchorHTMLAttributes<HTMLAnchorElement> & { prefetch?: boolean }

        const resolvedRel =
            target === '_blank'
                ? Array.from(new Set([...(rel ? rel.split(/\s+/) : []), 'noopener']))
                      .filter(Boolean)
                      .join(' ')
                : rel

        if (isHashLink || isExternalLink) {
            return (
                <a
                    href={href}
                    target={target}
                    rel={resolvedRel}
                    className={classes}
                    data-motion-action="true"
                    onClick={(event) => {
                        onClick?.(event)
                        if (isHashLink && (!target || target === '_self')) {
                            scrollToHashTarget(href, event)
                        }
                    }}
                    {...anchorRest}
                >
                    {content}
                </a>
            )
        }

        return (
            <Link
                href={href}
                prefetch={prefetch}
                target={target}
                rel={resolvedRel}
                className={classes}
                data-motion-action="true"
                onClick={onClick}
                {...anchorRest}
            >
                {content}
            </Link>
        )
    }

    return (
        <button
            className={classes}
            data-motion-action="true"
            {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        >
            {content}
        </button>
    )
}
