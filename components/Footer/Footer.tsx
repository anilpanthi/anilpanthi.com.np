"use client";

import Reveal from "../Ui/Reveal/Reveal";
import footerStyle from "./Footer.module.css";

const LinkedInIcon = () => (
    <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const TwitterIcon = () => (
    <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
);

const FacebookIcon = () => (
    <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

const WhatsAppIcon = () => (
    <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
);

const socialLinks = [
    {
        href: "https://www.linkedin.com/in/anil-panthi-045b80b8/",
        label: "LinkedIn",
        icon: <LinkedInIcon />,
    },
    {
        href: "https://twitter.com/im__an1l",
        label: "Twitter",
        icon: <TwitterIcon />,
    },
    {
        href: "https://www.facebook.com/profile.php?id=61594033029421",
        label: "Facebook",
        icon: <FacebookIcon />,
    },
    {
        href: "https://wa.me/9779841834500",
        label: "WhatsApp",
        icon: <WhatsAppIcon />,
    },
];

export interface FooterProps {
    year: number;
}

export const Footer = ({ year }: FooterProps) => {
    return (
        <footer className={`full-bleed ${footerStyle.sectionFooter}`}>
            <Reveal direction="up" className={footerStyle.socialLinks}>
                <h4 className={footerStyle.socialTitle}>Follow Me</h4>
                <ul className={footerStyle.socialList}>
                    {socialLinks.map(({ href, label, icon }) => (
                        <li key={label}>
                            <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                title={label}
                                className={footerStyle.socialLink}
                            >
                                {icon}
                            </a>
                        </li>
                    ))}
                </ul>
            </Reveal>

            <div className={footerStyle.bottom}>
                <p className={footerStyle.copyright}>
                    &copy; {year} Anil Panthi. All rights reserved.
                </p>
            </div>
        </footer>
    );
};
