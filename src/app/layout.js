// src/app/layout.js
import Link from "next/link";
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
        <header className="header">
          <div className="container nav-container">
            {/* Logo */}
            <Link href="/" className="logo-wrapper">
              <span className="logo-icon">🩺</span>
              <span>HealthTech Portfolio</span>
            </Link>

            {/* Navigation links */}
            <nav>
              <ul className="nav-links">
                <li>
                  <Link href="/" className="nav-link">
                    Giới Thiệu
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="nav-link">
                    Dự Án (6 Bài Tập)
                  </Link>
                </li>
                <li>
                  <Link href="/reflection" className="nav-link">
                    Tổng Kết
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        {/* --- MAIN CONTENT --- */}
        <main style={{ flex: 1 }}>{children}</main>

        {/* --- FOOTER --- */}
        <footer className="footer">
          <div className="container">
            <div className="footer-grid">
              {/* About column */}
              <div className="footer-about">
                <h4>Về Portfolio này</h4>
                <p>
                  Đây là sản phẩm học phần cuối khóa được thiết kế cho môn học "Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo". Website thể hiện năng lực thích ứng công nghệ số và kỹ năng ứng dụng AI trong học tập và định hướng nghề nghiệp.
                </p>
              </div>

              {/* Quick links column */}
              <div>
                <h4>Đường dẫn nhanh</h4>
                <ul className="footer-links-list">
                  <li>
                    <Link href="/">Trang Giới Thiệu</Link>
                  </li>
                  <li>
                    <Link href="/projects">Trang Dự Án (6 Bài Tập)</Link>
                  </li>
                  <li>
                    <Link href="/reflection">Trang Tổng Kết</Link>
                  </li>
                </ul>
              </div>

              {/* Contact column */}
              <div className="footer-contact">
                <h4>Thông tin học phần</h4>
                <p>🏫 Trường Đại học Y Dược - Đại học Quốc gia Hà Nội</p>
                <p>🎓 Môn: Nhập môn Công nghệ số & Ứng dụng AI</p>
                <p>📧 Email: vuminhdoanh044@gmail.com</p>
              </div>
            </div>

            {/* Copyright */}
            <div className="footer-copyright">
              <p>Bản quyền nội dung © 2026 bởi sinh viên Vũ Minh Doanh.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
