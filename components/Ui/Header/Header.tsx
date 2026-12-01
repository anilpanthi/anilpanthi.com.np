"use client";

import type { ReactNode } from "react";

import headStyle from "./Head.module.css";

interface HeaderProps {
children: ReactNode;
className?: string;
}

export default function Header({ children, className }: HeaderProps) {
return (

    <header className={`${headStyle.head} ${className ?? ""}`}>
        <div className={headStyle.headerInner}>
            {children}
        </div>
    </header>

);
}   