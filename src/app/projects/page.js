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
            <a href="#bai6" className="subnav-btn">⚖️ Bài 6: Đạo Đức AI</a>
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
          <h3 className="project-title">Thao tác cơ bản với Tệp tin và Thư mục trên Không gian lưu trữ số</h3>
          
          <div className="project-grid">
            {/* Cột trái: Mục tiêu và Quá trình */}
            <div className="project-content-left">
              <div>
                <h4 className="project-section-title">🎯 1. Mục tiêu bài tập</h4>
                <p className="project-desc-text">
                  Xây dựng tư duy quản trị tài nguyên số có hệ thống. Thiết kế một cấu trúc cây thư mục logic, khoa học và áp dụng quy chuẩn đặt tên tệp tin chuyên nghiệp để tối ưu hóa thời gian tìm kiếm dữ liệu học thuật, ngăn ngừa thất lạc tài liệu trong suốt quá trình học tập đại học.
                </p>
              </div>

              <div>
                <h4 className="project-section-title">📝 2. Tóm tắt quá trình thực hiện</h4>
                <ul className="project-steps">
                  <li><strong>Phân tích nhu cầu:</strong> Xác định các loại dữ liệu học tập cá nhân phát sinh trong học kỳ (bài giảng, tài liệu nghiên cứu y khoa, bài tập cá nhân/nhóm).</li>
                  <li><strong>Thiết lập cấu trúc:</strong> Tổ chức sơ đồ cây thư mục chia thành 3 cấp logic rõ ràng trên đám mây lưu trữ đám mây.</li>
                  <li><strong>Quy chuẩn hóa:</strong> Áp dụng quy tắc đặt tên tệp tin (Naming Convention) không dấu, phân tách bằng dấu gạch dưới, bao gồm phiên bản (v1.0, v2.0) để quản lý lịch sử chỉnh sửa tài liệu nhóm.</li>
                </ul>
              </div>
            </div>

            {/* Cột phải: Đính kèm & Minh chứng */}
            <div className="project-content-right">
              <h4 className="project-section-title">📂 3. Minh chứng & Sản phẩm đính kèm</h4>
              
              {/* Sơ đồ cây thư mục mẫu */}
              <div>
                <p className="attachment-title" style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>Sơ đồ cây thư mục tối ưu hóa:</p>
                <pre className="project-code-box">
{`[📁 o2026_Y_Te_So_FTU]
 ├── 📁 01_Ly_Thuyet_Giao_Trinh
 ├── 📁 02_Bai_Tap_Ca_Nhan
 │    ├── 📁 BT01_Quan_Ly_Thu_Muc
 │    └── 📁 BT03_Ky_Nghe_Prompt
 └── 📁 03_Nghien_Cuu_Nhom
      ├── 📁 01_Du_Lieu_Lam_Lam_Sang
      └── 📁 02_Slide_Bao_Cao`}
                </pre>
              </div>

              <div>
                <p className="attachment-title" style={{ fontSize: '0.85rem' }}>Quy tắc đặt tên file đã áp dụng:</p>
                <p className="project-desc-text" style={{ fontSize: '0.85rem', fontStyle: 'italic' }}>
                  Cú pháp: [MonHoc]_[TenBaiTap]_[HoTen]_[Version] <br />
                  Ví dụ: <strong>NMCNSo_BT01_QuanLyThuMuc_NguyenVanA_v1.0.pdf</strong>
                </p>
              </div>

              {/* Box đính kèm ảnh */}
              <div className="project-attachment-box">
                <div className="attachment-icon">🖼️</div>
                <p className="attachment-title">Ảnh chụp giao diện lưu trữ thực tế</p>
                <p className="attachment-subtitle">[Click để chèn ảnh chụp màn hình Drive của bạn]</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- BÀI 2 --- */}
        <section id="bai2" className="project-card">
          <div className="project-header-meta">
            <span className="project-badge">Chương 2</span>
            <span className="project-number">Bài tập thực hành 2.4</span>
          </div>
          <h3 className="project-title">Tìm kiếm nâng cao và Thẩm định nguồn Thông tin học thuật</h3>
          
          <div className="project-grid">
            <div className="project-content-left">
              <div>
                <h4 className="project-section-title">🎯 1. Mục tiêu bài tập</h4>
                <p className="project-desc-text">
                  Hình thành năng lực nghiên cứu khoa học chuyên sâu thông qua kỹ năng khai thác các công cụ tìm kiếm dữ liệu học thuật (Google Scholar, PubMed). Học cách sử dụng toán tử Boolean và áp dụng mô hình tiêu chuẩn để thẩm định, lựa chọn nguồn tài liệu y sinh học tin cậy.
                </p>
              </div>

              <div>
                <h4 className="project-section-title">📝 2. Tóm tắt quá trình thực hiện</h4>
                <ul className="project-steps">
                  <li><strong>Xác định đề tài:</strong> Lựa chọn chủ đề "Ứng dụng Trí tuệ nhân tạo trong chẩn đoán hình ảnh y khoa".</li>
                  <li><strong>Truy vấn nâng cao:</strong> Phối hợp các toán tử tìm kiếm chuyên biệt để lọc bỏ thông tin báo chí phổ thông, giữ lại các báo cáo khoa học chính thống.</li>
                  <li><strong>Đánh giá tài liệu:</strong> Sử dụng bộ tiêu chí đánh giá nguồn tin để kiểm chứng độ chính xác, uy tín tác giả và tính cập nhật của tài liệu.</li>
                </ul>
              </div>
            </div>

            <div className="project-content-right">
              <h4 className="project-section-title">🔍 3. Minh chứng & Sản phẩm đính kèm</h4>
              
              <div>
                <p className="attachment-title" style={{ fontSize: '0.85rem' }}>Cú pháp toán tử nâng cao đã dùng:</p>
                <p className="project-desc-text" style={{ fontSize: '0.85rem', fontStyle: 'italic', backgroundColor: '#e0f2fe', padding: '0.5rem', borderRadius: '4px', borderLeft: '3px solid #0284c7' }}>
                  "artificial intelligence" AND "medical imaging" AND "diagnosis" filetype:pdf site:.edu
                </p>
              </div>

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
                      <td>Tên bài báo</td>
                      <td>"AI-based Diagnosis in Radiology: A Review"</td>
                    </tr>
                    <tr>
                      <td>Tác giả & Uy tín</td>
                      <td>GS. Đỗ Hoàng Long (Đại học Y Dược, uy tín cao)</td>
                    </tr>
                    <tr>
                      <td>Tính cập nhật</td>
                      <td>Xuất bản năm 2025 (Cực kỳ cập nhật trong mảng công nghệ)</td>
                    </tr>
                    <tr>
                      <td>Độ chính xác</td>
                      <td>Dữ liệu nghiên cứu lâm sàng có trích dẫn từ 45 nguồn tin cậy</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="project-attachment-box" style={{ padding: '1rem' }}>
                <div className="attachment-icon" style={{ fontSize: '1.5rem' }}>🔗</div>
                <p className="attachment-title">Đường dẫn tới Báo cáo Nghiên cứu gốc (PDF)</p>
                <p className="attachment-subtitle">[Click để đính kèm link bài viết học thuật của bạn]</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- BÀI 3 --- */}
        <section id="bai3" className="project-card">
          <div className="project-header-meta">
            <span className="project-badge">Chương 3</span>
            <span className="project-number">Bài tập thực hành 3.4</span>
          </div>
          <h3 className="project-title">Ứng dụng Kỹ nghệ Gợi ý (Prompt Engineering) trong giải quyết Tác vụ học tập</h3>
          
          <div className="project-grid">
            <div className="project-content-left">
              <div>
                <h4 className="project-section-title">🎯 1. Mục tiêu bài tập</h4>
                <p className="project-desc-text">
                  Làm chủ tư duy tương tác với AI tạo sinh (LLMs). Học cách chuyển đổi từ các câu hỏi ngắn, mơ hồ sang các câu lệnh có cấu trúc chuyên sâu để AI trở thành trợ lý học tập có tư duy phản biện cao, hỗ trợ đắc lực cho các bài luận cuối khóa.
                </p>
              </div>

              <div>
                <h4 className="project-section-title">📝 2. Tóm tắt quá trình thực hiện</h4>
                <ul className="project-steps">
                  <li><strong>Đặt vấn đề học tập:</strong> Thiết lập một tác vụ thực tế (Ví dụ: Tóm tắt bài báo khoa học y tế phức tạp và trích xuất từ khóa chuyên ngành).</li>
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
                        "Hãy tóm tắt bài báo y khoa này cho tôi."
                      </td>
                      <td style={{ fontSize: '0.8rem', verticalAlign: 'top', color: '#0d9488', fontWeight: '500' }}>
                        "Bạn là một bác sĩ tim mạch giàu kinh nghiệm. Hãy đọc tài liệu này và viết tóm tắt dưới dạng 3 luận điểm lâm sàng chính dành cho bệnh nhân. Yêu cầu tránh dùng biệt ngữ y tế quá phức tạp, mỗi luận điểm có giải thích lý do ngắn gọn."
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="project-attachment-box">
                <div className="attachment-icon">📝</div>
                <p className="attachment-title">Xem toàn văn lịch sử chat cùng AI</p>
                <p className="attachment-subtitle">[Đính kèm link cuộc hội thoại chia sẻ từ ChatGPT/Claude tại đây]</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- BÀI 4 --- */}
        <section id="bai4" className="project-card">
          <div className="project-header-meta">
            <span className="project-badge">Chương 4</span>
            <span className="project-number">Bài tập thực hành 4.4</span>
          </div>
          <h3 className="project-title">Sử dụng Công cụ Hợp tác trực tuyến để tối ưu hóa hiệu quả Dự án nhóm</h3>
          
          <div className="project-grid">
            <div className="project-content-left">
              <div>
                <h4 className="project-section-title">🎯 1. Mục tiêu bài tập</h4>
                <p className="project-desc-text">
                  Phát triển năng lực làm việc nhóm trong môi trường số hóa (Digital Collaboration). Nắm vững kỹ thuật lập bảng phân phối tác vụ trực quan, chia sẻ tài nguyên đồng bộ và kiểm soát tiến độ công việc để hoàn thành dự án nghiên cứu y khoa nhóm đúng hạn.
                </p>
              </div>

              <div>
                <h4 className="project-section-title">📝 2. Tóm tắt quá trình thực hiện</h4>
                <ul className="project-steps">
                  <li><strong>Phân công nhiệm vụ:</strong> Thiết lập nhóm gồm 5 thành viên để làm tiểu luận. Bản thân đảm nhận vai trò trưởng nhóm điều phối chung và tổng hợp báo cáo.</li>
                  <li><strong>Ứng dụng công nghệ:</strong> Sử dụng Trello/Notion để tạo bảng Kanban quản lý tác vụ (Cần làm - Đang làm - Đang duyệt - Đã xong).</li>
                  <li><strong>Hợp tác thời gian thực:</strong> Sử dụng tài liệu dùng chung trên đám mây để các thành viên đồng thời biên tập nội dung, loại bỏ hoàn toàn việc gửi file đính kèm email lỗi thời.</li>
                </ul>
              </div>
            </div>

            <div className="project-content-right">
              <h4 className="project-section-title">👥 3. Minh chứng & Sản phẩm đính kèm</h4>
              
              <div>
                <p className="attachment-title" style={{ fontSize: '0.85rem' }}>Các công cụ đã phối hợp hiệu quả:</p>
                <ul className="project-steps" style={{ fontSize: '0.85rem', marginTop: '0.3rem' }}>
                  <li><strong>Quản lý tiến độ:</strong> Bảng Kanban trên Notion.</li>
                  <li><strong>Giao tiếp đồng bộ:</strong> MS Teams họp thảo luận tuần.</li>
                  <li><strong>Kho lưu trữ:</strong> Google Drive chia sẻ dữ liệu nghiên cứu y học lâm sàng.</li>
                </ul>
              </div>

              <div className="project-attachment-box">
                <div className="attachment-icon">📊</div>
                <p className="attachment-title">Ảnh chụp Bảng quản lý tiến độ Trello/Notion</p>
                <p className="attachment-subtitle">[Click để chèn ảnh chụp màn hình phân công công việc của nhóm bạn]</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- BÀI 5 --- */}
        <section id="bai5" className="project-card">
          <div className="project-header-meta">
            <span className="project-badge">Chương 5</span>
            <span className="project-number">Bài tập thực hành 5.4</span>
          </div>
          <h3 className="project-title">Đồng sáng tạo nội dung Truyền thông số cùng Generative AI</h3>
          
          <div className="project-grid">
            <div className="project-content-left">
              <div>
                <h4 className="project-section-title">🎯 1. Mục tiêu bài tập</h4>
                <p className="project-desc-text">
                  Khai thác tiềm năng sáng tạo của Trí tuệ nhân tạo để tăng tốc độ sản xuất nội dung số. Hiểu cách phối hợp giữa khả năng sinh ý tưởng của AI và kỹ năng thẩm mỹ, biên tập cá nhân để tạo ra các ấn phẩm truyền thông y tế cộng đồng độc đáo, chất lượng cao.
                </p>
              </div>

              <div>
                <h4 className="project-section-title">📝 2. Tóm tắt quá trình thực hiện</h4>
                <ul className="project-steps">
                  <li><strong>Lên ý tưởng sản phẩm:</strong> Thiết kế một bộ Poster tuyên truyền về "Tầm quan trọng của việc bảo vệ sức khỏe tâm thần trong môi trường học đường".</li>
                  <li><strong>Sử dụng AI hỗ trợ:</strong> Dùng ChatGPT lên cấu trúc kịch bản nội dung thông điệp; dùng AI tạo ảnh (Leonardo.ai/DALL-E) để tạo các hình nền mang phong cách nghệ thuật trừu tượng.</li>
                  <li><strong>Biên tập & Hoàn thiện:</strong> Trực tiếp xử lý kỹ thuật, phối màu, chèn chữ và đóng gói thành sản phẩm đồ họa hoàn chỉnh trên Canva để đảm bảo tính thực tiễn và thẩm mỹ cá nhân.</li>
                </ul>
              </div>
            </div>

            <div className="project-content-right">
              <h4 className="project-section-title">🎨 3. Phòng trưng bày ấn phẩm nghệ thuật số</h4>
              
              <div className="project-attachment-box" style={{ borderStyle: 'solid', borderWidth: '1px', padding: '1rem', background: '#f8fafc' }}>
                <div style={{ width: '100%', height: '140px', backgroundColor: '#e2e8f0', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                  [Khu vực hiển thị Poster truyền thông hoàn thiện]
                </div>
                <p className="attachment-title">Ấn phẩm: "Tâm Trí Khỏe - Học Tập Vui"</p>
                <p className="attachment-subtitle" style={{ fontSize: '0.75rem' }}>Sản phẩm đồng sáng tạo giữa tư duy thiết kế cá nhân và Generative AI</p>
              </div>

              <div className="project-attachment-box" style={{ padding: '1rem' }}>
                <div className="attachment-icon" style={{ fontSize: '1.5rem' }}>🎬</div>
                <p className="attachment-title">Xem Video Thuyết minh Quá trình thiết kế</p>
                <p className="attachment-subtitle">[Đính kèm link YouTube / Google Drive thuyết trình của bạn]</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- BÀI 6 --- */}
        <section id="bai6" className="project-card">
          <div className="project-header-meta">
            <span className="project-badge">Chương 6</span>
            <span className="project-number">Bài tập thực hành 6.4</span>
          </div>
          <h3 className="project-title">Kiến tạo Bộ quy tắc sử dụng AI có Trách nhiệm trong học đường</h3>
          
          <div className="project-grid">
            <div className="project-content-left">
              <div>
                <h4 className="project-section-title">🎯 1. Mục tiêu bài tập</h4>
                <p className="project-desc-text">
                  Nhận thức rõ nét về đạo đức công nghệ và tính liêm chính học thuật. Xác lập ranh giới rõ ràng giữa việc ứng dụng AI như một trợ lý thông minh (Co-pilot) và hành vi gian lận học tập (lạm dụng AI sao chép nguyên văn), xây dựng ý thức trách nhiệm cho công dân số tương lai.
                </p>
              </div>

              <div>
                <h4 className="project-section-title">📝 2. Tóm tắt quá trình thực hiện</h4>
                <ul className="project-steps">
                  <li><strong>Phân tích rủi ro:</strong> Nghiên cứu các vấn đề về lỗi ảo tưởng của AI (Hallucination), vi phạm bản quyền hình ảnh, rò rỉ dữ liệu cá nhân khi đăng tải thông tin riêng tư lên các chatbot.</li>
                  <li><strong>Đối chiếu quy định học thuật:</strong> Tra cứu nội quy của trường Đại học về tính chính thực của các sản phẩm nghiên cứu khoa học sinh viên.</li>
                  <li><strong>Xây dựng Hiến chương:</strong> Tự đúc kết và viết ra bộ nguyên tắc cá nhân gồm 5 quy tắc ứng xử cốt lõi khi sử dụng trí tuệ nhân tạo.</li>
                </ul>
              </div>
            </div>

            <div className="project-content-right">
              <h4 className="project-section-title">⚖️ 3. Tuyên ngôn Đạo đức AI cá nhân</h4>
              
              <div style={{ backgroundColor: '#fff7ed', borderLeft: '4px solid #ea580c', padding: '1rem', borderRadius: '4px' }}>
                <p style={{ fontSize: '0.85rem', color: '#c2410c', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                  📜 CAM KẾT VÀNG: "AI hỗ trợ gợi ý - Bộ não quyết định"
                </p>
                <p style={{ fontSize: '0.8rem', color: '#9a3412', lineHeight: '1.6', fontStyle: 'italic' }}>
                  "Tôi cam kết tuyệt đối minh bạch trong việc sử dụng AI. Mọi ý tưởng hay dàn ý do AI gợi ý đều được tôi trực tiếp kiểm chứng chéo số liệu thông qua các tài liệu y học chính thống và biên tập lại bằng giọng văn tư duy độc lập của chính mình."
                </p>
              </div>

              <div className="project-code-box" style={{ fontSize: '0.8rem' }}>
                <p style={{ fontWeight: 'bold', color: '#10b981', marginBottom: '0.5rem' }}>5 Quy Tắc Ứng Xử Của Bản Thân:</p>
                1. 📢 LUÔN KHAI BÁO trung thực việc dùng AI. <br />
                2. 🔍 KÌM CHỨNG CHÉO (Fact-checking) mọi số liệu.<br />
                3. 🛡️ BẢO MẬT DỮ LIỆU cá nhân, không up thông tin nhạy cảm.<br />
                4. 🎨 TÔN TRỌNG BẢN QUYỀN phong cách nghệ thuật.<br />
                5. 🧠 PHÁT TRIỂN TƯ DUY GỐC, tuyệt đối không chép nguyên văn.
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
