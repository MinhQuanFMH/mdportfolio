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

          {/* Cột phải: Khung thẻ ảnh chân dung sinh viên Y khoa & Y tế số */}
          <div className="hero-image-container">
            <div className="hero-image-decor"></div>
            <div className="profile-card-wrapper">
              <div className="profile-image-container">
                <img 
                  src="/vuminhdoanh.jpg" 
                  alt="Vũ Minh Doanh - Sinh viên Y khoa" 
                  className="profile-image"
                />
                <div className="profile-image-overlay"></div>
                
                {/* Nhãn trạng thái hoạt động y tế số */}
                <div className="status-badge floating-badge">
                  <span className="status-dot"></span>
                  <span>HealthTech Student</span>
                </div>
                
                {/* Nhãn thông tin MSSV */}
                <div className="mssv-badge floating-badge">
                  <span>ID: 22100038</span>
                </div>

                {/* Đường nhịp tim trang trí đè lên ảnh ở góc dưới */}
                <div className="profile-heartbeat-decor">
                  <svg viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
                    <path d="M0 20 H50 L60 10 L70 30 L80 20 H100 L110 5 L120 35 L130 20 H200" stroke="var(--secondary-color)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              
              {/* Thông tin nhanh của sinh viên bên dưới ảnh */}
              <div className="profile-card-info">
                <h3>Vũ Minh Doanh</h3>
                <p>🩺 Sinh viên Y khoa - ĐH Y Dược, ĐHQGHN</p>
              </div>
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
