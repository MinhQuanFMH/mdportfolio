"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="header">
      <div className="container nav-container">
        {/* Logo */}
        <Link href="/" className="logo-wrapper">
          <span className="logo-icon">🩺</span>
          <span className="logo-text">
            Health<span className="logo-text-bold">Tech</span> <span className="logo-text-sub">Portfolio</span>
          </span>
        </Link>

        {/* Navigation links & CTA */}
        <div className="nav-right">
          <nav>
            <ul className="nav-links">
              <li>
                <Link href="/" className={`nav-link ${pathname === "/" ? "active" : ""}`}>
                  Giới Thiệu
                </Link>
              </li>
              <li>
                <Link href="/projects" className={`nav-link ${pathname === "/projects" ? "active" : ""}`}>
                  Bài Tập Số (6)
                </Link>
              </li>
              <li>
                <Link href="/reflection" className={`nav-link ${pathname === "/reflection" ? "active" : ""}`}>
                  Tổng Kết
                </Link>
              </li>
            </ul>
          </nav>
          
          <a href="mailto:vuminhdoanh044@gmail.com" className="header-cta-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
            <span>Kết nối</span>
          </a>
        </div>
      </div>
    </header>
  );
}
