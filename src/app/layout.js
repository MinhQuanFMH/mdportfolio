// src/app/layout.js
import Link from "next/link";
import Header from "../components/Header";
import "./globals.css";

export const metadata = {
  title: "Digital Portfolio | Nhập môn Công nghệ số & Ứng dụng AI",
  description: "Học bạ số cá nhân lưu trữ các bài tập thực hành và sự phát triển tư duy công nghệ trong kỷ nguyên trí tuệ nhân tạo.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>
        {/* --- LIQUID GLASS BACKGROUND BLOBS --- */}
        <div className="liquid-bg-container">
          <div className="liquid-blob blob-primary"></div>
          <div className="liquid-blob blob-secondary"></div>
          <div className="liquid-blob blob-accent"></div>
        </div>

        {/* --- HEADER --- */}
        <Header />

        {/* --- MAIN CONTENT --- */}
        <main style={{ flex: 1 }}>{children}</main>

        {/* --- FOOTER --- */}
        <footer className="footer">
          {/* Nền đồ họa đường nhịp tim chuyển động mờ */}
          <div className="footer-decor-svg">
            <svg viewBox="0 0 1440 200" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
              <path d="M0 100 H400 L430 40 L450 160 L470 100 H600 L620 70 L635 130 L650 100 H900 L920 20 L940 180 L960 100 H1440" stroke="url(#footerPulseGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <defs>
                <linearGradient id="footerPulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(13, 148, 136, 0.05)" />
                  <stop offset="50%" stopColor="rgba(16, 185, 129, 0.25)" />
                  <stop offset="100%" stopColor="rgba(13, 148, 136, 0.05)" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="container">
            <div className="footer-grid">
              {/* Cột 1: Thương hiệu & Giới thiệu */}
              <div className="footer-brand">
                <Link href="/" className="footer-logo">
                  <span className="logo-icon-pulse">
                    🩺
                    <span className="pulse-ring"></span>
                  </span>
                  <span className="footer-logo-text">HealthTech Portfolio</span>
                </Link>
                <p className="footer-description">
                  Portfolio cá nhân lưu trữ các bài thực hành và sự phát triển tư duy công nghệ, ứng dụng Trí tuệ nhân tạo (AI) trong môn học.
                </p>
                <div className="footer-socials">
                  <a href="mailto:vuminhdoanh044@gmail.com" className="social-icon" title="Email cho tôi">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </a>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon" title="Github">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                  </a>
                  <a href="#" className="social-icon" title="Website cá nhân">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Cột 2: Đường dẫn nhanh */}
              <div className="footer-links">
                <h4>Khám phá</h4>
                <ul className="footer-links-list">
                  <li>
                    <Link href="/">
                      <span className="bullet">✦</span> Giới Thiệu
                    </Link>
                  </li>
                  <li>
                    <Link href="/projects">
                      <span className="bullet">✦</span> Dự Án (6 Bài Tập)
                    </Link>
                  </li>
                  <li>
                    <Link href="/reflection">
                      <span className="bullet">✦</span> Tổng Kết Học Phần
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Cột 3: Thông tin học phần */}
              <div className="footer-info">
                <h4>Học phần & Đơn vị đào tạo</h4>
                <ul className="footer-info-list">
                  <li>
                    <div className="info-icon" title="Trường đào tạo">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
                      </svg>
                    </div>
                    <span className="info-text">
                      Trường Đại học Y Dược
                      <br />
                      <span className="info-subtext">Đại học Quốc gia Hà Nội</span>
                    </span>
                  </li>
                  <li>
                    <div className="info-icon" title="Môn học học phần">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="m9 12 2 2 4-4" />
                      </svg>
                    </div>
                    <span className="info-text">
                      Học phần môn học
                      <br />
                      <span className="info-subtext">Công nghệ số & Ứng dụng AI</span>
                    </span>
                  </li>
                  <li>
                    <div className="info-icon" title="Sinh viên">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                    <span className="info-text">
                      Sinh viên thực hiện
                      <br />
                      <span className="info-subtext">Vũ Minh Doanh (MSSV: 22100038)</span>
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Thanh bản quyền & Nút cuộn lên đầu */}
            <div className="footer-bottom">
              <p>Bản quyền nội dung © 2026 bởi sinh viên Vũ Minh Doanh. Mọi quyền được bảo lưu.</p>
              <a href="#" className="back-to-top" aria-label="Về đầu trang">
                <span>↑ Cuộn lên đầu</span>
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
