"use client";
import styles from "./Header.module.css";
import Logo from "./Logo/Logo";
import Nav from "./Navigation/Nav";
import ThemeToggle from "./Toggle/ThemeToggle";

export default function Header() {
  return (
    <header className={`${styles.header} full-bleed`}>
      <div className={styles.headerInner}>
        <Logo />
        <Nav />
        <ThemeToggle />
      </div>
    </header>
  );
}
