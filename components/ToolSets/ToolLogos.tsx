import React, { useId } from "react";

export const GeminiLogo = () => {
    const gradId = useId();
    return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <defs>
                <linearGradient id={gradId} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#1BA1E3" />
                    <stop offset="45%" stopColor="#5489D6" />
                    <stop offset="78%" stopColor="#9B72CB" />
                    <stop offset="100%" stopColor="#D96570" />
                </linearGradient>
            </defs>
            <path
                d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z"
                fill={`url(#${gradId})`}
            />
        </svg>
    );
};

export const ClaudeLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M12 2.5L13.6 8.6L18.7 4.9L15.6 10.4L21.5 12L15.6 13.6L18.7 19.1L13.6 15.4L12 21.5L10.4 15.4L5.3 19.1L8.4 13.6L2.5 12L8.4 10.4L5.3 4.9L10.4 8.6L12 2.5Z"
            fill="#D97757"
        />
    </svg>
);

export const CursorLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
        />
        <path d="M12 2V12L20.66 7" fill="currentColor" fillOpacity="0.2" />
        <path d="M12 12L20.66 17L12 22V12Z" fill="currentColor" />
        <path d="M12 12L3.34 7V17L12 12Z" fill="currentColor" fillOpacity="0.55" />
    </svg>
);

export const CopilotLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M12 4C8.2 4 6 6.2 6 9.2V10.5C4.6 11 3.5 12.2 3.5 13.8C3.5 15.6 4.9 17 6.7 17H7.5C8.4 18.8 10 19.8 12 19.8C14 19.8 15.6 18.8 16.5 17H17.3C19.1 17 20.5 15.6 20.5 13.8C20.5 12.2 19.4 11 18 10.5V9.2C18 6.2 15.8 4 12 4Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
        />
        <rect x="7.5" y="10.2" width="9" height="4.6" rx="2.3" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="10.2" cy="12.5" r="1" fill="currentColor" />
        <circle cx="13.8" cy="12.5" r="1" fill="currentColor" />
    </svg>
);

export const ChatGPTLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M12 3.2C9.8 3.2 8 4.8 7.7 6.9C5.7 7.3 4.2 9.1 4.2 11.2C4.2 12.6 4.9 13.9 5.9 14.7C5.4 16.7 6.4 18.9 8.3 19.8C9.6 20.4 11.1 20.3 12.2 19.6C14.1 20.8 16.6 20.2 17.8 18.4C18.6 17.2 18.7 15.7 18.2 14.5C19.8 13.3 20.3 11 19.3 9.1C18.6 7.8 17.3 7 15.9 6.9C15.4 4.8 13.9 3.2 12 3.2Z"
            stroke="#10A37F"
            strokeWidth="1.7"
            strokeLinejoin="round"
        />
        <path
            d="M12 8.2L15.3 10.1V13.9L12 15.8L8.7 13.9V10.1L12 8.2Z"
            stroke="#10A37F"
            strokeWidth="1.6"
            strokeLinejoin="round"
        />
    </svg>
);

export const TypeScriptLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
        <path
            d="M6.5 11.2H12.2V12.8H10.2V19H8.4V12.8H6.5V11.2ZM13.2 16.9C13.8 17.3 14.6 17.6 15.5 17.6C16.4 17.6 16.9 17.2 16.9 16.7C16.9 16.2 16.5 15.9 15.3 15.5C13.7 15 12.8 14.2 12.8 13.1C12.8 11.7 14 10.8 15.8 10.8C16.8 10.8 17.6 11 18.2 11.4L17.6 12.9C17.1 12.6 16.5 12.4 15.8 12.4C15 12.4 14.6 12.7 14.6 13.1C14.6 13.6 15 13.8 16.2 14.2C17.9 14.8 18.7 15.6 18.7 16.7C18.7 18.2 17.5 19.2 15.4 19.2C14.3 19.2 13.3 18.9 12.6 18.5L13.2 16.9Z"
            fill="#FFFFFF"
        />
    </svg>
);

export const JavaScriptLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
        <path
            d="M11.6 11.2V16.6C11.6 18.4 10.5 19.2 9 19.2C8 19.2 7.2 18.9 6.7 18.4L7.5 17C7.9 17.4 8.3 17.6 8.8 17.6C9.5 17.6 9.8 17.2 9.8 16.4V11.2H11.6ZM13.3 16.9C13.9 17.3 14.7 17.6 15.6 17.6C16.5 17.6 17 17.2 17 16.7C17 16.2 16.6 15.9 15.4 15.5C13.8 15 12.9 14.2 12.9 13.1C12.9 11.7 14.1 10.8 15.9 10.8C16.9 10.8 17.7 11 18.3 11.4L17.7 12.9C17.2 12.6 16.6 12.4 15.9 12.4C15.1 12.4 14.7 12.7 14.7 13.1C14.7 13.6 15.1 13.8 16.3 14.2C18 14.8 18.8 15.6 18.8 16.7C18.8 18.2 17.6 19.2 15.5 19.2C14.4 19.2 13.4 18.9 12.7 18.5L13.3 16.9Z"
            fill="#1A1A1A"
        />
    </svg>
);

export const PhpLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse
            cx="12"
            cy="12"
            rx="10.6"
            ry="6.4"
            fill="#777BB4"
            stroke="#4F5B93"
            strokeWidth="1.2"
        />
        <path
            d="M5.4 15.1L6.2 10.1H7.9C8.9 10.1 9.3 10.7 9.1 11.6C8.9 12.5 8.3 13 7.3 13H5.8M10.3 13L11.1 8.4M10.7 10.2H12.5C13.3 10.2 13.7 10.7 13.5 11.6L13.2 13M14.5 15.1L15.3 10.1H17C18 10.1 18.4 10.7 18.2 11.6C18 12.5 17.4 13 16.4 13H14.9"
            stroke="#FFFFFF"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export const ReactLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.5"
        />
        <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.5"
        />
    </svg>
);

export const HtmlCssLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 3L5.45 19.1L12 21L18.55 19.1L20 3H4Z" fill="#E34F26" />
        <path d="M12 4.4V19.5L17.2 18L18.4 4.4H12Z" fill="#EF652A" />
        <path
            d="M7.5 7.5H16.5L16.3 9.7H9.9L10.1 11.9H16.1L15.6 16.9L12 17.9L8.4 16.9L8.15 14.1H10.35L10.5 15.4L12 15.8L13.5 15.4L13.7 13.7H8.1L7.5 7.5Z"
            fill="#FFFFFF"
        />
    </svg>
);

export const TailwindLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M12 6C8.8 6 6.8 7.6 6 10.8C7.2 9.2 8.6 8.6 10.2 9C11.1 9.2 11.8 9.9 12.5 10.6C13.7 11.8 15.1 13.2 18 13.2C21.2 13.2 23.2 11.6 24 8.4C22.8 10 21.4 10.6 19.8 10.2C18.9 10 18.2 9.3 17.5 8.6C16.3 7.4 14.9 6 12 6ZM6 13.2C2.8 13.2 0.8 14.8 0 18C1.2 16.4 2.6 15.8 4.2 16.2C5.1 16.4 5.8 17.1 6.5 17.8C7.7 19 9.1 20.4 12 20.4C15.2 20.4 17.2 18.8 18 15.6C16.8 17.2 15.4 17.8 13.8 17.4C12.9 17.2 12.2 16.5 11.5 15.8C10.3 14.6 8.9 13.2 6 13.2Z"
            fill="#06B6D4"
        />
    </svg>
);

export const NextJsLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
        <path
            d="M8.7 16V8.5L16.8 18.6"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path d="M15.3 8.5V13.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
);

export const NodeJsLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M12 2.2L20.5 7.1V16.9L12 21.8L3.5 16.9V7.1L12 2.2Z"
            fill="#5FA04E"
            fillOpacity="0.16"
            stroke="#5FA04E"
            strokeWidth="1.7"
            strokeLinejoin="round"
        />
        <path
            d="M9.4 14.8V9.2L14.6 14.8V9.2"
            stroke="#5FA04E"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export const ExpressLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M3.5 12.5H10.5C10.5 10.1 9.1 8.5 7 8.5C4.8 8.5 3.4 10.2 3.4 12.5C3.4 15 4.9 16.5 7.2 16.5C8.5 16.5 9.5 16 10.2 15.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M13.5 8.8L20 16.2M20 8.8L13.5 16.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
        />
    </svg>
);

export const PrismaLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M10.7 3.2L4.2 16.4C3.9 17 4.1 17.7 4.7 18.1L8.9 20.7C9.4 21 10 21.1 10.6 20.9L19.1 18.3C19.8 18.1 20.2 17.3 19.9 16.6L13 3.2C12.5 2.3 11.2 2.3 10.7 3.2Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
        />
        <path d="M11.6 3.5L9.8 20.6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
);

export const SanityLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#F03E2F" />
        <path
            d="M15.4 9.2C14.8 8.4 13.7 7.9 12.2 7.9C10.4 7.9 9.2 8.7 9.2 10C9.2 11.1 10 11.6 12.3 12.1C14.9 12.6 16.2 13.6 16.2 15.5C16.2 17.7 14.4 19 11.8 19C9.7 19 8.2 18.2 7.4 16.8L9 15.6C9.6 16.6 10.6 17.2 12 17.2C13.4 17.2 14.3 16.6 14.3 15.6C14.3 14.6 13.5 14.1 11.4 13.6C8.8 13.1 7.4 12.1 7.4 10.1C7.4 7.9 9.3 6.2 12.2 6.2C14.2 6.2 15.7 6.9 16.6 8.1L15.4 9.2Z"
            fill="#FFFFFF"
        />
    </svg>
);

export const PayloadLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M10.2 3.6L18.9 8.6V18.6L15.7 20.4V10.5L7 5.5L10.2 3.6Z"
            fill="currentColor"
        />
        <path d="M5.1 12.2L10.5 15.3L5.1 18.4V12.2Z" fill="currentColor" />
    </svg>
);

export const StrapiLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 4H20V12H12V4Z" fill="#4945FF" />
        <path d="M4 12H12V20L4 12Z" fill="#4945FF" fillOpacity="0.6" />
        <path d="M12 12H20L12 20V12Z" fill="#4945FF" fillOpacity="0.85" />
        <path d="M4 4L12 4V12L4 4Z" fill="#4945FF" fillOpacity="0.85" />
    </svg>
);

export const WordPressLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" stroke="#21759B" strokeWidth="1.7" />
        <path
            d="M5.2 9.4L8.5 18.2L11.7 10.8L14.8 18.2L18.4 9.4"
            stroke="#21759B"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export const MysqlLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M4.8 15.8C5.8 10.8 9.2 6.8 14.3 5.5C17 4.8 19.2 5.6 20.1 7.2C18.8 7.5 17.7 8.4 17.2 9.5C17.5 11.4 16.8 13.4 15.2 14.7C13.6 16.1 11.4 16.5 9.4 16"
            stroke="#00758F"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M11.6 6.6L12.9 4.2L14.5 5.5"
            stroke="#00758F"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <circle cx="16.4" cy="7.6" r="0.9" fill="#00758F" />
        <path
            d="M4.2 18.2C7.8 19.7 13.2 19.8 19.4 18.2"
            stroke="#F29111"
            strokeWidth="1.8"
            strokeLinecap="round"
        />
    </svg>
);

export const PostgresLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M12 4.2C8.3 4.2 5.3 6.6 5.1 10.1C4.9 12.8 6.4 14.9 8.5 15.7L9.1 18.9C9.3 19.9 10.1 20.5 11 20.4C11.9 20.3 12.5 19.5 12.4 18.5L12.1 15.8C13.1 16 14.1 16.1 15.2 15.8C17.5 15.1 19.1 12.9 18.9 10.1C18.7 6.6 15.7 4.2 12 4.2Z"
            fill="#336791"
            fillOpacity="0.16"
            stroke="#336791"
            strokeWidth="1.7"
            strokeLinejoin="round"
        />
        <path
            d="M8.5 7.4C7.3 8.1 6.7 9.5 7 11.2M15.5 7.4C16.7 8.1 17.3 9.5 17 11.2M12 11.8V16"
            stroke="#336791"
            strokeWidth="1.4"
            strokeLinecap="round"
        />
        <circle cx="9.9" cy="9.9" r="0.9" fill="#336791" />
        <circle cx="14.1" cy="9.9" r="0.9" fill="#336791" />
    </svg>
);

export const SqliteLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="4" fill="#0F80CC" />
        <path
            d="M7.2 17.4C8.4 13.4 11.8 9.2 17.2 6.6C16.4 10.6 13.8 14 9.6 15.5"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M11.6 10.9L14.5 10.4M9.8 13.2L12.9 12.9"
            stroke="#BAE2FF"
            strokeWidth="1.4"
            strokeLinecap="round"
        />
    </svg>
);

export const MongoLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M12 2.4C8.4 6.2 7.2 10.6 7.8 14.4C8.3 17.2 9.9 18.8 11.4 19.6L12 21.6V2.4Z"
            fill="#13AA52"
        />
        <path
            d="M12 2.4C15.6 6.2 16.8 10.6 16.2 14.4C15.7 17.2 14.1 18.8 12.6 19.6L12 21.6V2.4Z"
            fill="#0F8240"
        />
        <path
            d="M12 18.4V21.8"
            stroke="#A3B1AA"
            strokeWidth="1.2"
            strokeLinecap="round"
        />
    </svg>
);

export const FigmaLogo = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 3H12V9H9A3 3 0 0 1 9 3Z" fill="#F24E1E" />
        <path d="M12 3H15A3 3 0 0 1 15 9H12V3Z" fill="#FF7262" />
        <path d="M9 9H12V15H9A3 3 0 0 1 9 9Z" fill="#A259FF" />
        <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
        <path d="M9 15H12V18A3 3 0 1 1 9 15Z" fill="#0ACF83" />
    </svg>
);
