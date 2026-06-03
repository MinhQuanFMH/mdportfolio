// src/app/projects/page.js

export default function Projects() {
  return (
    <div style={{ paddingBottom: '5rem' }}>
      {/* --- SECTION HEADER --- */}
      <section className="section" style={{ paddingBottom: '2rem' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Hồ Sơ Dự Án Số</h2>
            <p className="section-subtitle">
              Nơi hệ thống hóa và minh chứng cho 6 bài tập thành phần nâng cao năng lực công nghệ và thích ứng AI.
            </p>
          </div>

          {/* Thanh điều hướng nhanh (Subnav) */}
          <div className="projects-subnav">
            <a href="#bai1" className="subnav-btn">📁 Bài 1: Quản lý Tệp</a>
            <a href="#bai2" className="subnav-btn">🔍 Bài 2: Tin Học Thuật</a>
            <a href="#bai3" className="subnav-btn">💬 Bài 3: Prompt AI</a>
            <a href="#bai4" className="subnav-btn">👥 Bài 4: Hợp Tác Nhóm</a>
            <a href="#bai5" className="subnav-btn">🎨 Bài 5: Sáng Tạo AI</a>
            <a href="#bai6" className="subnav-btn">⚖️ Bài 6: Trách nhiệm AI</a>
          </div>
        </div>
      </section>

      <div className="container">
        {/* --- BÀI 1 --- */}
        <section id="bai1" className="project-card">
          <div className="project-header-meta">
            <span className="project-badge">Chương 1</span>
            <span className="project-number">Bài tập thực hành 1.4</span>
          </div>
          <h3 className="project-title">Thao tác cơ bản với tệp tin và thư mục</h3>
          
          <div className="project-grid">
            {/* Cột trái: Mục tiêu và Quá trình */}
            <div className="project-content-left">
              <div>
                <h4 className="project-section-title">🎯 1. Mục tiêu bài tập</h4>
                <p className="project-desc-text">
                  Rèn luyện kỹ năng tạo, đổi tên, sao chép, di chuyển, xóa tệp tin và thư mục một cách thành thạo trên hệ điều hành Windows (có thể điều chỉnh cho macOS/Linux).
                </p>
              </div>

              <div>
                <h4 className="project-section-title">📝 2. Tóm tắt quá trình thực hiện</h4>
                <ul className="project-steps">
                  <li><strong>Phân tích nhu cầu:</strong> Xác định các loại dữ liệu học tập cá nhân phát sinh trong học kỳ (bài giảng, tài liệu nghiên cứu y khoa, bài tập cá nhân/nhóm).</li>
                  <li><strong>Thiết lập cấu trúc:</strong> Tổ chức thư mục được phân chia chia rõ ràng lưu trữ trên máy tính cá nhân.</li>
                  <li><strong>Quy chuẩn hóa:</strong> Áp dụng quy tắc đặt tên tệp tin (Naming Convention) không dấu, phân tách bằng dấu gạch dưới, để quản lý lịch sử chỉnh sửa tài liệu.</li>
                </ul>
              </div>
            </div>

            {/* Cột phải: Đính kèm & Minh chứng */}
            <div className="project-content-right">
              <h4 className="project-section-title">📂 3. Minh chứng & Sản phẩm đính kèm</h4>
              
              
              <div>
                <p className="attachment-title" style={{ fontSize: '0.85rem' }}>Quy tắc đặt tên file đã áp dụng:</p>
                <p className="project-desc-text" style={{ fontSize: '0.85rem', fontStyle: 'italic' }}>
                  Cú pháp: [TenBaiTap]_[HoTen]<br />
                  Ví dụ: <strong>ThucHanh_VuMinhDoanh.pdf</strong>
                </p>
              </div>

              {/* Thẻ liên kết PDF trực tuyến */}
              <a 
                href="/ThucHanh_VuMinhDoanh.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="pdf-download-card"
                title="Mở tệp PDF báo cáo trong tab mới"
              >
                <div className="pdf-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 15h6"/><path d="M9 11h6"/>
                  </svg>
                </div>
                <div className="pdf-info">
                  <span className="pdf-title">ThucHanh_VuMinhDoanh.pdf</span>
                  <span className="pdf-size">Xem tệp báo cáo chi tiết về kỹ năng quản lý tệp cơ bản (PDF)</span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* --- BÀI 2 --- */}
        <section id="bai2" className="project-card">
          <div className="project-header-meta">
            <span className="project-badge">Chương 2</span>
            <span className="project-number">Bài tập thực hành 2.4</span>
          </div>
          <h3 className="project-title">Tìm kiếm và đánh giá thông tin học thuật</h3>
          
          <div className="project-grid">
            <div className="project-content-left">
              <div>
                <h4 className="project-section-title">🎯 1. Mục tiêu bài tập</h4>
                <p className="project-desc-text">
                  Phát triển kỹ năng tìm kiếm và đánh giá thông tin học thuật từ các nguồn đáng tin cậy ví dụ như Google Scholar, Microsoft Academic, CSDL của thư viện trường và các nguồn mở trên internet.
                </p>
              </div>

              <div>
                <h4 className="project-section-title">📝 2. Tóm tắt quá trình thực hiện</h4>
                <ul className="project-steps">
                  <li><strong>Xác định đề tài:</strong> Lựa chọn chủ đề "Ứng dụng Trí tuệ nhân tạo trong chẩn đoán hình ảnh y khoa".</li>
                  <li><strong>Truy vấn nâng cao:</strong> Phối hợp các từ khóa tìm kiếm nâng cao để lọc bỏ thông tin báo chí phổ thông, giữ lại các báo cáo khoa học chính thống.</li>
                  <li><strong>Đánh giá tài liệu:</strong> Đánh giá độ tin cậy của mỗi nguồn thông tin dựa trên các tiêu chí: tác giả, cơ quan xuất bản, phương pháp nghiên cứu, trích dẫn, tính cập nhật.</li>
                </ul>
              </div>
            </div>

            <div className="project-content-right">
              <h4 className="project-section-title">🔍 3. Minh chứng & Sản phẩm đính kèm</h4>

              {/* Bảng đánh giá nguồn tin học thuật */}
              <div style={{ overflowX: 'auto' }}>
                <p className="attachment-title" style={{ fontSize: '0.85rem', marginBottom: '0.3rem' }}>Bảng đánh giá tài liệu tham khảo chính:</p>
                <table className="project-table">
                  <thead>
                    <tr>
                      <th>Tiêu chí</th>
                      <th>Phân tích thực tế nguồn tin thu thập</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Tài liệu tham khảo</td>
                      <td>Centers for Disease Control and Prevention (CDC) (2026) RSV in infants and young children</td>
                    </tr>
                    <tr>
                      <td>Tác giả & Uy tín</td>
                      <td>Centers for Disease Control and Prevention (CDC) (Uy tín cao)</td>
                    </tr>
                    <tr>
                      <td>Tính cập nhật</td>
                      <td>Xuất bản năm 2026 (Cực kỳ cập nhật trong mảng y tế)</td>
                    </tr>
                    <tr>
                      <td>Độ chính xác</td>
                      <td>Dữ liệu nghiên cứu lâm sàng có trích dẫn từ nhiều nguồn tin cậy</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Thẻ liên kết PDF trực tuyến */}
              <a 
                href="/timkiemvadanhgiathongtinhocthuat.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="pdf-download-card"
                title="Mở tài liệu Tìm kiếm và đánh giá thông tin học thuật trong tab mới"
              >
                <div className="pdf-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 15h6"/><path d="M9 11h6"/>
                  </svg>
                </div>
                <div className="pdf-info">
                  <span className="pdf-title">timkiemvadanhgiathongtinhocthuat.pdf</span>
                  <span className="pdf-size">Xem tệp báo cáo tìm kiếm & đánh giá (PDF)</span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* --- BÀI 3 --- */}
        <section id="bai3" className="project-card">
          <div className="project-header-meta">
            <span className="project-badge">Chương 3</span>
            <span className="project-number">Bài tập thực hành 3.4</span>
          </div>
          <h3 className="project-title">Viết Prompt hiệu quả cho các tác vụ học tập</h3>
          
          <div className="project-grid">
            <div className="project-content-left">
              <div>
                <h4 className="project-section-title">🎯 1. Mục tiêu bài tập</h4>
                <p className="project-desc-text">
                  Phát triển kỹ năng viết prompt hiệu quả để tận dụng tối đa khả năng của các mô hình ngôn ngữ lớn trong học tập.
                </p>
              </div>

              <div>
                <h4 className="project-section-title">📝 2. Tóm tắt quá trình thực hiện</h4>
                <ul className="project-steps">
                  <li><strong>Đặt vấn đề học tập:</strong> Thiết lập một tác vụ thực tế.</li>
                  <li><strong>Thử nghiệm Prompt sơ khởi:</strong> Ghi nhận chất lượng đầu ra khi ra lệnh sơ sài để phân tích hạn chế.</li>
                  <li><strong>Tối ưu hóa cấu trúc:</strong> Soạn thảo Prompt cải tiến áp dụng công thức đầy đủ (Vai trò, Bối cảnh, Nhiệm vụ cụ thể, Ràng buộc định dạng).</li>
                  <li><strong>Đối chiếu kết quả:</strong> So sánh chiều sâu và độ chuẩn xác của hai phản hồi từ AI.</li>
                </ul>
              </div>
            </div>

            <div className="project-content-right">
              <h4 className="project-section-title">💬 3. Minh chứng & Sản phẩm đính kèm</h4>
              
              <div style={{ overflowX: 'auto' }}>
                <p className="attachment-title" style={{ fontSize: '0.85rem', marginBottom: '0.3rem' }}>So sánh sự cải tiến cấu trúc câu lệnh:</p>
                <table className="project-table">
                  <thead>
                    <tr>
                      <th>Prompt Sơ Khởi (Chưa cải tiến)</th>
                      <th>Prompt Chuyên Nghiệp (Đã tối ưu hóa)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontSize: '0.8rem', verticalAlign: 'top' }}>
                        "Hãy giải thích khái niệm phân tâm học trong tâm lý học"
                      </td>
                      <td style={{ fontSize: '0.8rem', verticalAlign: 'top', color: '#0d9488', fontWeight: '500' }}>
                        "Phần lớn những hành vi, cảm xúc và suy nghĩ của chúng ta đều bị chi phối bởi những thế lực ẩn sâu trong tâm trí mà chính chúng ta cũng không nhận thức được — gọi là Vô thức"
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Thẻ liên kết PDF trực tuyến */}
              <a 
                href="/baocaosudungprompt.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="pdf-download-card"
                title="Mở tài liệu Báo cáo sử dụng Prompt hiệu quả trong tab mới"
              >
                <div className="pdf-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 15h6"/><path d="M9 11h6"/>
                  </svg>
                </div>
                <div className="pdf-info">
                  <span className="pdf-title">baocaosudungprompt.pdf</span>
                  <span className="pdf-size">Xem tệp báo cáo kỹ thuật Prompt (PDF)</span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* --- BÀI 4 --- */}
        <section id="bai4" className="project-card">
          <div className="project-header-meta">
            <span className="project-badge">Chương 4</span>
            <span className="project-number">Bài tập thực hành 4.4</span>
          </div>
          <h3 className="project-title">Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm</h3>
          
          <div className="project-grid">
            <div className="project-content-left">
              <div>
                <h4 className="project-section-title">🎯 1. Mục tiêu bài tập</h4>
                <p className="project-desc-text">
                  Thành thạo các công cụ hợp tác trực tuyến và thể hiện năng lực quản lý, điều phối cá nhân trong dự án nhóm.
                </p>
              </div>

              <div>
                <h4 className="project-section-title">📝 2. Tóm tắt quá trình thực hiện</h4>
                <ul className="project-steps">
                  <li><strong>Phân công nhiệm vụ:</strong> Thiết lập nhóm gồm 5 thành viên để làm tiểu luận. Bản thân đảm nhận vai trò trưởng nhóm điều phối chung và tổng hợp báo cáo.</li>
                  <li><strong>Ứng dụng công nghệ:</strong> Sử dụng Trello để tạo bảng quản lý công việc (Cần làm - Đang làm - Đang duyệt - Đã xong).</li>
                  <li><strong>Hợp tác thời gian thực:</strong> Sử dụng tài liệu dùng chung trên Google Drive để các thành viên đồng thời biên tập nội dung, loại bỏ hoàn toàn việc gửi file đính kèm email lỗi thời.</li>
                </ul>
              </div>
            </div>

            <div className="project-content-right">
              <h4 className="project-section-title">👥 3. Minh chứng & Sản phẩm đính kèm</h4>
              
              <div>
                <p className="attachment-title" style={{ fontSize: '0.85rem' }}>Các công cụ đã phối hợp hiệu quả:</p>
                <ul className="project-steps" style={{ fontSize: '0.85rem', marginTop: '0.3rem' }}>
                  <li><strong>Quản lý tiến độ:</strong> Bảng trên Trello.</li>
                  <li><strong>Giao tiếp đồng bộ:</strong> Google Meet họp thảo luận nhóm.</li>
                  <li><strong>Kho lưu trữ:</strong> Google Drive chia sẻ dữ liệu nghiên cứu.</li>
                </ul>
              </div>

              {/* Thẻ liên kết PDF trực tuyến */}
              <a 
                href="/baocaocongngheso.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="pdf-download-card"
                title="Mở tài liệu Báo cáo công nghệ số trong tab mới"
              >
                <div className="pdf-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 15h6"/><path d="M9 11h6"/>
                  </svg>
                </div>
                <div className="pdf-info">
                  <span className="pdf-title">baocaocongngheso.pdf</span>
                  <span className="pdf-size">Xem tệp báo cáo công nghệ số nhóm (PDF)</span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* --- BÀI 5 --- */}
        <section id="bai5" className="project-card">
          <div className="project-header-meta">
            <span className="project-badge">Chương 5</span>
            <span className="project-number">Bài tập thực hành 5.4</span>
          </div>
          <h3 className="project-title">Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung</h3>
          
          <div className="project-grid">
            <div className="project-content-left">
              <div>
                <h4 className="project-section-title">🎯 1. Mục tiêu bài tập</h4>
                <p className="project-desc-text">
                  Thành thạo việc sử dụng các công cụ AI tạo sinh để hỗ trợ quá trình sáng tạo nội dung số.
                </p>
              </div>

              <div>
                <h4 className="project-section-title">📝 2. Tóm tắt quá trình thực hiện</h4>
                <ul className="project-steps">
                  <li><strong>Lên ý tưởng sản phẩm:</strong>Ứng dụng trí tuệ nhân tạo AI trong việc học ngoại ngữ.</li>
                  <li><strong>Sử dụng AI hỗ trợ:</strong> Dùng ChatGPT để xây dựng một bài thuyết trình về việc học tiếng Pháp hiệu quả, các kiến thức bổ ích khi học tiếng Pháp.</li>
                  <li><strong>Biên tập & Hoàn thiện:</strong> Trực tiếp xử lý kỹ thuật, phối màu, chèn chữ và đóng gói thành sản phẩm đồ họa hoàn chỉnh trên Canva để đảm bảo tính thực tiễn và thẩm mỹ cá nhân.</li>
                </ul>
              </div>
            </div>

            <div className="project-content-right">
              <h4 className="project-section-title">🎨 3. Minh chứng & Sản phẩm đính kèm</h4>
              
              {/* Minh chứng tệp trình chiếu */}
              <div className="project-image-wrapper">
                <p className="attachment-title" style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>Tài liệu thuyết trình hoàn thiện:</p>
                <a href="/bt05_presentation.jpg" target="_blank" rel="noopener noreferrer" className="evidence-link-wrapper" title="Click để xem ảnh kích thước lớn đầy đủ">
                  <div className="evidence-image-container">
                    <img 
                      src="/bt05_presentation.jpg" 
                      alt="Bài thuyết trình: Học tiếng Pháp hiệu quả cùng AI" 
                      className="evidence-image-img"
                    />
                    <div className="evidence-image-hover-overlay">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '6px' }}>
                        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/>
                      </svg>
                      <span>Xem ảnh chi tiết</span>
                    </div>
                  </div>
                </a>
                <p className="attachment-title" style={{ fontSize: '0.9rem', marginTop: '0.5rem', marginBottom: '0.15rem' }}>Bài thuyết trình: "Học tiếng Pháp hiệu quả cùng AI"</p>
                <p className="attachment-subtitle" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Sản phẩm thiết kế phối hợp hỗ trợ từ Generative AI</p>
              </div>

              {/* Thẻ liên kết PDF trực tuyến */}
              <a 
                href="/baocaosudungai.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="pdf-download-card"
                title="Mở tài liệu Báo cáo sử dụng AI tạo sinh trong tab mới"
              >
                <div className="pdf-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 15h6"/><path d="M9 11h6"/>
                  </svg>
                </div>
                <div className="pdf-info">
                  <span className="pdf-title">baocaosudungai.pdf</span>
                  <span className="pdf-size">Xem tệp báo cáo sử dụng AI tạo sinh (PDF)</span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* --- BÀI 6 --- */}
        <section id="bai6" className="project-card">
          <div className="project-header-meta">
            <span className="project-badge">Chương 6</span>
            <span className="project-number">Bài tập thực hành 6.4</span>
          </div>
          <h3 className="project-title">Sử dụng AI có trách nhiệm trong học tập và nghiên cứu</h3>
          
          <div className="project-grid">
            <div className="project-content-left">
              <div>
                <h4 className="project-section-title">🎯 1. Mục tiêu bài tập</h4>
                <p className="project-desc-text">
                  Phát triển kỹ năng sử dụng AI có trách nhiệm và đạo đức trong học tập và nghiên cứu.
                </p>
              </div>

              <div>
                <h4 className="project-section-title">📝 2. Tóm tắt quá trình thực hiện</h4>
                <ul className="project-steps">
                  <li><strong>Phân tích đề tài:</strong> Tìm kiếm tài liệu, lập dàn ý và viết phần mở đầu cho tiểu luận môn 
học: "Tác động của trí tuệ nhân tạo đến thị trường lao động Việt Nam". </li>
                  <li><strong>Đối chiếu quy định học thuật:</strong> Tra cứu nội quy của trường Đại học về tính chính thực của các sản phẩm nghiên cứu khoa học sinh viên.</li>
                  <li><strong>Bộ nguyên tắc cá nhân:</strong>  tôi tự xây dựng bộ "6 Nguyên tắc 3T - 3K" để áp 
dụng cho bản thân trong suốt quá trình học tập.</li>
                </ul>
              </div>
            </div>

            <div className="project-content-right">
              <h4 className="project-section-title">⚖️ 3. Minh chứng & Sản phẩm đính kèm</h4>
              
              <div style={{ backgroundColor: '#fff7ed', borderLeft: '4px solid #ea580c', padding: '1rem', borderRadius: '4px' }}>
                <p style={{ fontSize: '0.85rem', color: '#c2410c', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                  📜 CAM KẾT VÀNG: "AI hỗ trợ gợi ý - Bộ não quyết định"
                </p>
                <p style={{ fontSize: '0.8rem', color: '#9a3412', lineHeight: '1.6', fontStyle: 'italic' }}>
                  "Tôi cam kết tuyệt đối minh bạch trong việc sử dụng AI. Mọi ý tưởng hay dàn ý do AI gợi ý đều được tôi trực tiếp kiểm chứng chéo số liệu thông qua các tài liệu chính thống và biên tập lại bằng giọng văn tư duy độc lập của chính mình."
                </p>
              </div>

              <div className="project-code-box" style={{ fontSize: '0.8rem' }}>
                <p style={{ fontWeight: 'bold', color: '#10b981', marginBottom: '0.5rem' }}>6 Nguyên tắc 3T-3K cho bản thân:</p>
                1. 📢 T - Trung thực tuyệt đối (Minh bạch) <br />
                2. 🔍 T - Tư duy làm chủ (Con người là trung tâm)<br />
                3. 🛡️ T - Thẩm định thông tin (Fact-check)<br />
                4. 🎨 K - Không Copy-Paste mù quáng<br />
                5. 🧠 K - Không chia sẻ dữ liệu nhạy cảm<br />
                6. 🔒 K - Không ỷ lại để bảo vệ kỹ năng
              </div>

              {/* Thẻ liên kết PDF trực tuyến */}
              <a 
                href="/baocaobaitap.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="pdf-download-card"
                title="Mở tài liệu Báo cáo sử dụng AI có trách nhiệm trong tab mới"
              >
                <div className="pdf-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 15h6"/><path d="M9 11h6"/>
                  </svg>
                </div>
                <div className="pdf-info">
                  <span className="pdf-title">baocaobaitap.pdf</span>
                  <span className="pdf-size">Xem tệp báo cáo sử dụng AI có trách nhiệm (PDF)</span>
                </div>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
