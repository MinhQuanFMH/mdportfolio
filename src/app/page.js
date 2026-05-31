// src/app/page.js
import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* --- HERO SECTION --- */}
      <section className="hero-section">
        <div className="container grid-2">
          {/* Cột trái: Thông tin văn bản */}
          <div className="hero-content">
            <div className="hero-badge">
              <span>🩺</span>Học phần: Công nghệ số & Ứng dụng Trí tuệ nhân tạo
            </div>
            <h1 className="hero-title">
              Kiến tạo Tương lai <br />
              bằng <span>Y tế Số và AI</span>
            </h1>
            <p className="hero-subtitle">Vũ Minh Doanh | MSSV: 22100038</p>
            <p className="hero-desc">
              Chào mừng giảng viên và các bạn đã ghé thăm Digital Portfolio cá nhân của tôi. 
              Là một sinh viên ngành Y Khoa, 
              tôi luôn tin tưởng vào sức mạnh của công nghệ số trong việc định hình các giải pháp chăm sóc sức khỏe thông minh và quản lý dữ liệu y khoa chuẩn xác trong kỷ nguyên mới.
            </p>
            <div className="hero-buttons">
              <Link href="/projects" className="btn btn-primary">
                📊 Dự Án (6 Bài Tập)
              </Link>
              <Link href="/reflection" className="btn btn-secondary">
                💡 Tổng Kết Học Phần
              </Link>
            </div>
          </div>

          {/* Cột phải: Đồ họa y tế số tương tác SVG */}
          <div className="hero-image-container">
            <div className="hero-image-decor"></div>
            <div className="medical-graphic">
              {/* Vector SVG Mô phỏng bảng điện tâm đồ thông minh */}
              <svg viewBox="0 0 400 300" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Viền thiết bị y tế */}
                <rect x="10" y="10" width="380" height="280" rx="20" fill="#0f172a" stroke="#1e293b" strokeWidth="4"/>
                
                {/* Lưới đồ thị (Grid Lines) */}
                <g stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3">
                  <line x1="10" y1="50" x2="390" y2="50" />
                  <line x1="10" y1="100" x2="390" y2="100" />
                  <line x1="10" y1="150" x2="390" y2="150" />
                  <line x1="10" y1="200" x2="390" y2="200" />
                  <line x1="10" y1="250" x2="390" y2="250" />
                  
                  <line x1="70" y1="10" x2="70" y2="290" />
                  <line x1="130" y1="10" x2="130" y2="290" />
                  <line x1="190" y1="10" x2="190" y2="290" />
                  <line x1="250" y1="10" x2="250" y2="290" />
                  <line x1="310" y1="10" x2="310" y2="290" />
                </g>

                {/* Các chỉ số y tế số giả lập */}
                <text x="35" y="45" fill="#10b981" fontSize="12" fontWeight="bold" fontFamily="monospace">BPM 72 (NORMAL)</text>
                <circle cx="25" cy="40" r="4" fill="#10b981" />

                <text x="270" y="45" fill="#0d9488" fontSize="12" fontWeight="bold" fontFamily="monospace">SYS/DIA: 120/80</text>
                
                {/* Đường nhịp tim y tế (Heartbeat Animated Line) */}
                <path d="M 10 150 L 80 150 L 100 120 L 110 180 L 120 150 L 170 150 L 185 100 L 195 210 L 205 150 L 245 150 L 255 130 L 265 170 L 275 150 L 390 150" 
                      stroke="url(#pulseGrad)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="heartbeat-line"/>

                {/* Định nghĩa dải màu Gradient chuyển động cho nhịp tim */}
                <defs>
                  <linearGradient id="pulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0d9488" />
                    <stop offset="50%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#0d9488" />
                  </linearGradient>
                </defs>

                {/* Biểu tượng chữ thập đỏ / xanh y tế góc */}
                <g transform="translate(320, 210)">
                  <rect x="15" y="0" width="10" height="30" rx="3" fill="#0d9488" />
                  <rect x="5" y="10" width="30" height="10" rx="3" fill="#0d9488" />
                </g>
                
                <text x="30" y="260" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">Hệ thống Y tế AI hoạt động 100%</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* --- ĐỊNH HƯỚNG TƯƠNG LAI --- */}
      <section className="section" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Định hướng Tương lai</h2>
            <p className="section-subtitle">
              Sự kết hợp giữa tư duy học thuật y khoa và khả năng làm chủ các công cụ công nghệ số hiện đại.
            </p>
          </div>

          <div className="grid-2">
            {/* Card 1: Học tập */}
            <div className="card">
              <div className="card-icon">🎯</div>
              <h3>Mục tiêu học tập học phần</h3>
              <p className="card-desc">
                Nắm vững phương pháp luận và kỹ năng ứng dụng các công cụ kỹ thuật số trong nghiên cứu y khoa, học thuật. 
                Đạt điểm số xuất sắc và hiểu rõ cách dùng công nghệ để tối ưu hóa quá trình thu thập, thẩm định thông tin sức khỏe trực tuyến.
              </p>
            </div>

            {/* Card 2: Phát triển */}
            <div className="card">
              <div className="card-icon">🚀</div>
              <h3>Định hướng phát triển cá nhân</h3>
              <p className="card-desc">
                Nhận thức được tầm quan trọng của chuyển đổi số trong y học, mục tiêu của em là kết hợp kiến thức y khoa cốt lõi với các công cụ trí tuệ nhân tạo (AI). Điều này sẽ giúp em tối ưu hóa độ chính xác trong tra cứu tài liệu học thuật, hỗ trợ chẩn đoán và nâng cao hiệu quả quản trị lâm sàng, hướng tới một nền y tế thông minh và phát triển toàn diện hơn. 
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- MỤC TIÊU PORTFOLIO --- */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Mục tiêu của Portfolio</h2>
            <p className="section-subtitle">Vì sao tôi xây dựng portfolio cá nhân này?</p>
          </div>

          <div className="callout-box">
            <p>
              Website này không chỉ đơn thuần là một trang sản phẩm cuối khóa của học phần 
              <strong> "Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo"</strong>, mà còn đóng vai trò là một 
              <strong> "Hồ sơ y tế số"</strong> về tiến trình phát triển tư duy của tôi. Nó minh chứng cụ thể cho năng lực thực hành 
              qua 6 bài tập thực tiễn cốt lõi từ cơ bản đến nâng cao. Qua đó, thể hiện cam kết của bản thân trong việc 
              học tập chủ động, ứng dụng AI thông minh và có tinh thần trách nhiệm với xã hội.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
