// src/app/reflection/page.js

export default function Reflection() {
  return (
    <div style={{ paddingBottom: '5rem' }}>
      {/* --- SECTION HEADER --- */}
      <section className="section" style={{ paddingBottom: '2rem' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Nhật Ký Học Tập</h2>
            <p className="section-subtitle">
              Nơi nhìn lại hành trình tự học, những bước chuyển mình trong tư duy số và kinh nghiệm sáng tạo cùng công nghệ AI.
            </p>
          </div>
        </div>
      </section>

      <div className="container">
        {/* --- CẢM NHẬN CÁ NHÂN --- */}
        <section style={{ marginBottom: '4rem' }}>
          <h3 className="project-section-title" style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>
            💬 1. Trải nghiệm & Cảm nhận cá nhân về quá trình thực hiện Portfolio
          </h3>
          <div className="reflection-quote-card">
            <p className="reflection-quote-text">
              "Khi mới bắt đầu môn học 'Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo', tôi từng có cảm giác lo lắng trước tốc độ phát triển nhanh chóng của công nghệ số và y học thông minh. Tuy nhiên, hành trình tự tay xây dựng Digital Portfolio này giống như một cuộc cách mạng tư duy nhỏ của riêng tôi. Nó giúp tôi nhìn nhận lại cách mình làm việc, cách mình lưu trữ dữ liệu và đặc biệt là cách mình giao tiếp với các thuật toán AI. Từng dòng chữ, từng bảng biểu và từng hình ảnh minh chứng đính kèm trong portfolio này chính là cột mốc đánh dấu sự chuyển mình từ một người dùng thụ động trở thành một công dân số tự tin, làm chủ công nghệ một cách thông minh."
            </p>
          </div>
        </section>

        {/* --- KIẾN THỨC & KỸ NĂNG ĐÚC KẾT --- */}
        <section className="reflection-skills-grid">
          <h3 className="project-section-title" style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>
            💡 2. Kiến thức & Kỹ năng số quan trọng nhất đã đúc kết được
          </h3>

          <div className="grid-3">
            {/* Kỹ năng 1 */}
            <div className="card">
              <div className="card-icon">🧠</div>
              <h3>Kỹ thuật gợi ý (Prompt Engineering)</h3>
              <p className="card-desc" style={{ fontSize: '0.85rem' }}>
                Học cách định hình vai trò, thiết lập bối cảnh rõ ràng và đặt ra các ràng buộc thông minh khi giao tiếp với AI. 
                Đây không chỉ là kỹ năng gõ câu lệnh mà thực chất là tư duy logic hóa vấn đề để tận dụng tối đa trí tuệ nhân tạo làm trợ lý nghiên cứu đắc lực.
              </p>
            </div>

            {/* Kỹ năng 2 */}
            <div className="card">
              <div className="card-icon">📁</div>
              <h3>Tổ chức tri thức số (Information Literacy)</h3>
              <p className="card-desc" style={{ fontSize: '0.85rem' }}>
                Khả năng phân loại và sắp xếp dữ liệu học tập khoa học theo sơ đồ và chuẩn hóa quy tắc đặt tên. 
                Giúp tôi loại bỏ hoàn toàn sự lộn xộn trong quản lý tài liệu, nâng cao 200% hiệu suất tìm kiếm và truy xuất thông tin học tập.
              </p>
            </div>

            {/* Kỹ năng 3 */}
            <div className="card">
              <div className="card-icon">🛡️</div>
              <h3>Trách nhiệm khi sử dụng AI & liêm chính học thuật</h3>
              <p className="card-desc" style={{ fontSize: '0.85rem' }}>
                Xác lập rõ ràng ranh giới đạo đức số. Luôn minh bạch khai báo nguồn lực hỗ trợ từ công nghệ, 
                luôn thực hiện kiểm chứng chéo (Fact-checking) các dữ liệu do AI kết xuất trước khi áp dụng vào các bài viết học thuật y khoa chuyên sâu.
              </p>
            </div>
          </div>
        </section>

        {/* --- TÂM ĐẮC & THÁCH THỨC --- */}
        <section>
          <h3 className="project-section-title" style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>
            📊 3. Đối chiếu: Điểm tâm đắc nhất và Thách thức đã vượt qua
          </h3>

          <div className="reflection-compare-grid">
            {/* Tâm đắc nhất */}
            <div className="reflection-compare-card">
              <h4>
                <span className="compare-card-heart">💖</span> Những điểm tôi tâm đắc nhất
              </h4>
              <ul className="compare-list">
                <li>
                  <strong>Làm chủ công nghệ chủ động:</strong>
                  Vượt qua nỗi sợ công nghệ, tôi đã biến AI thành một người bạn đồng hành đắc lực thay vì phụ thuộc một cách thụ động.
                </li>
                <li>
                  <strong>Tính cá nhân hóa sâu sắc:</strong>
                  Portfolio này mang đậm màu sắc cá tính thẩm mỹ và thể hiện tiến trình nỗ lực học tập thực chất qua từng tuần học của tôi.
                </li>
                <li>
                  <strong>Tư duy phản biện y khoa:</strong>
                  Biết chắt lọc đối với thông tin do AI cung cấp, rèn luyện thói quen tra cứu chéo PubMed/Google Scholar để tìm kiếm thông tin y tế hữu ích.
                </li>
              </ul>
            </div>

            {/* Thách thức & Khắc phục */}
            <div className="reflection-compare-card warning">
              <h4>
                <span className="compare-card-warning">⚠️</span> Thách thức & Cách tôi vượt qua
              </h4>
              <ul className="compare-list">
                <li>
                  <strong>Thách thức về sự không đồng bộ:</strong>
                  Khi làm việc nhóm trực tuyến (Bài 4), các thành viên ban đầu trễ tiến độ do thói quen gửi file qua lại rời rạc.
                  <br />
                  <span style={{ color: '#0d9488', fontWeight: '500', fontSize: '0.85rem' }}>
                    ✔ Khắc phục: Tôi đã thiết lập bảng Kanban Trello và quy định họp Google Meet định kỳ để theo dõi chặt chẽ.
                  </span>
                </li>
                <li>
                  <strong>Thách thức về lỗi ảo tưởng của AI (Hallucination):</strong>
                  Khi thực hiện kỹ thuật Prompt (Bài 3), AI đôi khi tự sáng tạo ra các nghiên cứu y khoa không có thật.
                  <br />
                  <span style={{ color: '#0d9488', fontWeight: '500', fontSize: '0.85rem' }}>
                    ✔ Khắc phục: Tôi đã áp dụng nguyên tắc kiểm chứng chéo, đối chiếu mọi thuật ngữ y học với cơ sở dữ liệu PubMed chính thống.
                  </span>
                </li>
                <li>
                  <strong>Thách thức về quản lý thời gian học tập:</strong>
                  Phải vừa hoàn thành bài tập thực hành số vừa đảm bảo tiến độ các môn học chuyên ngành y khoa.
                  <br />
                  <span style={{ color: '#0d9488', fontWeight: '500', fontSize: '0.85rem' }}>
                    ✔ Khắc phục: Tôi đã phân chia thời gian biểu chi tiết, áp dụng phương pháp quả cà chua Pomodoro để tập trung làm bài tập số.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
