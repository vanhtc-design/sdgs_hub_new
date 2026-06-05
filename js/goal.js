// Goal Detail Subpage Logic - HUB Sustainability SDG Portal

// Helper color map to RGB values for transparent overlays
const colorRgbMap = {
    1: '229, 36, 59',    // #E5243B
    2: '221, 166, 58',   // #DDA63A
    3: '76, 159, 56',    // #4C9F38
    4: '197, 25, 45',    // #C5192D
    5: '255, 58, 33',    // #FF3A21
    6: '38, 189, 226',   // #26BDE2
    7: '252, 195, 11',   // #FCC30B
    8: '162, 25, 66',    // #A21942
    9: '253, 105, 37',   // #FD6925
    10: '221, 19, 103',  // #DD1367
    11: '253, 157, 36',  // #FD9D24
    12: '191, 139, 46',  // #BF8B2E
    13: '63, 126, 68',   // #3F7E44
    14: '10, 151, 217',  // #0A97D9
    15: '86, 192, 43',   // #56C02B
    16: '0, 104, 157',   // #00689D
    17: '25, 72, 106'    // #19486A
};

// Expanded Translation Dictionary for Detail subpage
const translations = {
    vi: {
        nav_about_hub: 'Về HUB',
        back_to_home: 'Quay Lại Trang Chủ',
        det_init_tag: 'SÁNG KIẾN CHIẾN LƯỢC',
        det_stats_tag: 'CHỈ SỐ TIÊU BIỂU',
        det_stats_title: 'Số Liệu Thực Thi & Kết Quả',
        det_stats_desc: 'Các chỉ số đo lường hiệu quả cụ thể thể hiện cam kết thực chất của HUB trong việc thực thi mục tiêu bền vững.',
        det_evidence_tag: 'MINH CHỨNG SỐ HÓA',
        det_evidence_title: 'Hồ Sơ & Tài Liệu Minh Chứng',
        det_evidence_desc: 'Bộ sưu tập các văn bản chính sách, quyết định ban hành và tài liệu chứng minh được công bố minh bạch.',
        det_rel_title: 'Khám Phá Các Mục Tiêu Khác',
        det_rel_desc: 'Di chuyển nhanh đến các chương trình phát triển bền vững (SDGs) liên quan.',
        det_rel_all: 'Xem Tất Cả',
        hubi_greeting: 'HUBI Xin Chào!',
        hubi_sub: 'Trợ lý xanh HUB sẵn sàng hỗ trợ bạn.',
        hubi_welcome_msg: 'Xin chào! Tôi là HUBI, trợ lý ảo về Phát triển Bền vững tại HUB. Bạn muốn tìm hiểu thông tin nào dưới đây?',
        opt_strategy: 'Chiến lược xanh là gì?',
        opt_join: 'Làm thế nào để sinh viên tham gia?',
        opt_canteen: 'Canteen xanh hoạt động ra sao?',
        opt_solar: 'Dự án Điện Mặt Trời Thủ Đức?',
        chatbot_placeholder: 'Nhập câu hỏi của bạn...',
        footer_brand: 'TRƯỜNG ĐẠI HỌC NGÂN HÀNG<br>THÀNH PHỐ HỒ CHÍ MINH',
        footer_hq: 'Trụ sở chính: 36 Tôn Thất Đạm, Q.1, TP.HCM',
        footer_campus1: 'Hàm Nghi: 39 Hàm Nghi, Q.1, TP.HCM',
        footer_campus2: 'Thủ Đức: 56 Hoàng Diệu 2, TP. Thủ Đức',
        footer_learners: 'NGƯỜI HỌC',
        footer_portal: 'Cổng thông tin đào tạo',
        footer_estudent: 'E-Student',
        footer_library: 'Thư viện số HUB',
        footer_staff: 'CBNV & CỰU SV',
        footer_eoffice: 'Hệ thống E-Office',
        footer_hrm: 'Hệ thống HRM',
        footer_alumni: 'HUB Alumni',
        footer_connect: 'KẾT NỐI',
        
        // Dynamic labels
        sdg_tag: 'MỤC TIÊU SỐ',
        btn_view_pdf: 'TẢI TÀI LIỆU',
        btn_evidence_label: 'XEM TÀI LIỆU MINH CHỨNG',
        budget_label: 'Ngân sách',
        target_label: 'Đối tượng',
        status_label: 'Trạng thái',
        active_status: 'Đang triển khai',
        completed_status: 'Hoàn thành',
        
        // Modal translations
        modal_header_title: 'BỘ MINH CHỨNG SỐ HÓA - MỤC TIÊU',
        doc_verified: 'Xác thực bởi Hội đồng HUB'
    },
    en: {
        nav_about_hub: 'About HUB',
        back_to_home: 'Back to Home',
        det_init_tag: 'STRATEGIC INITIATIVES',
        det_stats_tag: 'KEY INDICATORS',
        det_stats_title: 'Implementation Metrics & Results',
        det_stats_desc: 'Specific metrics demonstrating HUB\'s practical commitment to sustainable goal execution.',
        det_evidence_tag: 'DIGITAL EVIDENCES',
        det_evidence_title: 'Official Files & Policies',
        det_evidence_desc: 'Collection of transparently published policy documents, decisions, and proof guidelines.',
        det_rel_title: 'Explore Other SDGs',
        det_rel_desc: 'Quickly navigate to related UN sustainable development goals.',
        det_rel_all: 'View All',
        hubi_greeting: 'Hi from HUBI!',
        hubi_sub: 'HUB Green Assistant is online.',
        hubi_welcome_msg: 'Hello! I am HUBI, your virtual assistant on Sustainable Development at HUB. What would you like to explore today?',
        opt_strategy: 'What is the Green Strategy?',
        opt_join: 'How can students participate?',
        opt_canteen: 'How does Green Canteen work?',
        opt_solar: 'Thu Duc Rooftop Solar Project?',
        chatbot_placeholder: 'Type your question...',
        footer_brand: 'BANKING UNIVERSITY OF<br>HO CHI MINH CITY - HUB',
        footer_hq: 'Headquarters: 36 Ton That Dam, Dist.1, HCMC',
        footer_campus1: 'Ham Nghi Office: 39 Ham Nghi, Dist.1, HCMC',
        footer_campus2: 'Thu Duc Campus: 56 Hoang Dieu 2, Thu Duc, HCMC',
        footer_learners: 'LEARNERS',
        footer_portal: 'Academic Portal',
        footer_estudent: 'E-Student Services',
        footer_library: 'HUB Digital Library',
        footer_staff: 'STAFF & ALUMNI',
        footer_eoffice: 'E-Office System',
        footer_hrm: 'HRM Directory',
        footer_alumni: 'HUB Alumni Network',
        footer_connect: 'CONNECT',
        
        // Dynamic labels
        sdg_tag: 'UN SDG GOAL NO.',
        btn_view_pdf: 'DOWNLOAD FILE',
        btn_evidence_label: 'VIEW EVIDENCE DOCUMENT',
        budget_label: 'Budget',
        target_label: 'Target',
        status_label: 'Status',
        active_status: 'Active',
        completed_status: 'Completed',
        
        // Modal translations
        modal_header_title: 'DIGITAL DOSSIER - GOAL',
        doc_verified: 'Verified by HUB Academic Board'
    }
};

// Dynamic database of detailed initiatives, stats, and evidence for each goal
const detailedData = {
    1: {
        initiatives: [
            {
                icon: 'fa-solid fa-graduation-cap',
                titleVi: 'Sáng kiến hỗ trợ học tập cho sinh viên nhóm 20% thu nhập thấp nhất',
                titleEn: 'Education support initiative for students from bottom 20% lowest income families',
                descVi: 'Chương trình trọng điểm hỗ trợ tài chính thực chất, miễn giảm học phí linh hoạt, cấp học bổng vượt khó và cung cấp ký túc xá an sinh nhằm giúp sinh viên vững bước hoàn thành chu trình đào tạo.',
                descEn: 'Key financial support program providing flexible tuition extensions, hardship scholarships, and subsidized dormitories to help disadvantaged students complete their studies.',
                meta: [
                    { labelVi: 'Học bổng', valVi: '5.2 Tỷ đồng / năm', valEn: '5.2 Billion VND / yr' },
                    { labelVi: 'Đối tượng', valVi: 'Hộ nghèo, cận nghèo', valEn: 'Poor, near-poor families' },
                    { labelVi: 'Phúc lợi', valVi: 'Cố vấn Mentoring 1-kèm-1', valEn: '1-on-1 Mentoring network' }
                ]
            },
            {
                icon: 'fa-solid fa-hand-holding-dollar',
                titleVi: 'Hệ thống Tín dụng học tập "Vay - Học - Trả" linh hoạt',
                titleEn: 'Flexible "Borrow - Learn - Repay" Student Credit System',
                descVi: 'Liên kết chặt chẽ với Ngân hàng Chính sách xã hội để triển khai các gói tín dụng học tập ưu đãi lãi suất thấp nhất nước cùng thủ tục duyệt tinh giản trực tuyến, hỗ trợ trả góp nới lỏng sau khi ra trường.',
                descEn: 'Cooperating closely with the Social Policy Bank to distribute low-interest student loans with simple digital approvals and loose post-graduation installment plans.',
                meta: [
                    { labelVi: 'Lãi suất', valVi: 'Ưu đãi đặc biệt', valEn: 'Special concession rate' },
                    { labelVi: 'Hình thức', valVi: 'Vay trả chậm sau tốt nghiệp', valEn: 'Deferred payment program' }
                ]
            },
            {
                icon: 'fa-solid fa-users-gear',
                titleVi: 'Mạng lưới Cố vấn học thuật & Huấn luyện kỹ năng hòa nhập',
                titleEn: 'Academic Mentoring & Integration Training Network',
                descVi: 'Mỗi sinh viên thuộc nhóm khó khăn được kết nối trực tiếp với 1 cựu sinh viên thành đạt hoặc giảng viên để hướng dẫn định hướng nghề nghiệp, kỹ năng mềm và giảm thiểu tỷ lệ bро học.',
                descEn: 'Each disadvantaged student is connected with an alumnus or lecturer to receive career coaching, soft-skills training, and minimize school dropout risks.',
                meta: [
                    { labelVi: 'Số lượng', valVi: '100% sinh viên được hỗ trợ', valEn: '100% students supported' },
                    { labelVi: 'Mạng lưới', valVi: '250+ Cựu sinh viên VIP', valEn: '250+ VIP Alumni' }
                ]
            }
        ],
        stats: [
            { num: '5.2B', labelVi: 'Tổng ngân sách học bổng (VND)', labelEn: 'Total Scholarship Budget' },
            { num: '100%', labelVi: 'Tỷ lệ được hỗ trợ gia hạn học phí', labelEn: 'Tuition Extension Rate' },
            { num: '165', labelVi: 'Suất học bổng tín dụng tân sinh viên', labelEn: 'Freshmen Credit Scholarships' },
            { num: '0%', labelVi: 'Tỷ lệ sinh viên bỏ học vì tài chính', labelEn: 'Dropout Rate Due to Finances' }
        ],
        evidences: [
            {
                titleVi: 'Quyết định số 1245/QĐ-ĐHNH về việc ban hành quy chế cấp học bổng hỗ trợ học tập cho sinh viên thuộc nhóm 20% thu nhập thấp.',
                titleEn: 'Decision No.1245/QD-DHNH on issuing regulations of scholarship grants for students from bottom 20% lowest income families.',
                ref: 'QĐ-ĐHNH-2025 | PDF',
                link: '#'
            },
            {
                titleVi: 'Báo cáo tổng kết thực thi chương trình Tín dụng học tập và an sinh xã hội sinh viên HUB niên khóa 2024-2025.',
                titleEn: 'Comprehensive report on implementation of HUB Student Credit and social security program for 2024-2025 academic year.',
                ref: 'BC-HUB-2025 | PDF',
                link: '#'
            },
            {
                titleVi: 'Hướng dẫn quy trình đăng ký mạng lưới Mentoring & Hỗ trợ kỹ năng nghề nghiệp HUB Green Career dành cho sinh viên vượt khó.',
                titleEn: 'Guidelines on registration process of HUB Green Career Mentoring & Skill support network for disadvantaged students.',
                ref: 'HD-HUB-2026 | PDF',
                link: '#'
            }
        ]
    }
};

// Database of high-fidelity simulated A4 printed documents
const simulatedDocuments = {
    1: [
        {
            id: 'doc1',
            titleVi: 'Quyết định số 1245/QĐ-ĐHNH về học bổng an sinh vượt khó',
            titleEn: 'Decision 1245/QD-DHNH on Hardship Social Scholarships',
            noVi: 'Số: 1245/QĐ-ĐHNH',
            noEn: 'No. 1245/QD-DHNH',
            dateVi: 'TP. Hồ Chí Minh, ngày 12 tháng 02 năm 2025',
            dateEn: 'Ho Chi Minh City, February 12, 2025',
            subjectVi: 'QUYẾT ĐỊNH<br>Về việc ban hành Quy chế hỗ trợ học tập đối với sinh viên thuộc nhóm 20% hộ gia đình có thu nhập thấp nhất cả nước hoàn thành khóa học tại HUB',
            subjectEn: 'DECISION<br>On issuing regulations on academic support for students from the bottom 20% lowest-income household group in Vietnam completing studies at HUB',
            bodyVi: `
                <p style="text-align: center; font-weight: bold; margin-bottom: 1.2rem;">HIỆU TRƯỞNG TRƯỜNG ĐẠI HỌC NGÂN HÀNG TP. HỒ CHÍ MINH</p>
                <p><i>- Căn cứ Luật Giáo dục Đại học năm 2012 và Luật sửa đổi, bổ sung năm 2018;<br>
                - Căn cứ Chiến lược phát triển bền vững SDGs của HUB giai đoạn 2025 - 2030;<br>
                - Xét đề nghị của Trưởng phòng Công tác sinh viên và Trưởng phòng Tài chính - Kế hoạch.</i></p>
                
                <p style="text-align: center; font-weight: bold; margin-top: 1.5rem; margin-bottom: 1.2rem;">QUYẾT ĐỊNH:</p>
                
                <p><b>Điều 1.</b> Ban hành Quy chế hỗ trợ học tập cho sinh viên thuộc nhóm 20% hộ gia đình có thu nhập thấp nhất cả nước hoàn thành chương trình học tại HUB.</p>
                
                <p><b>Điều 2. Các chính sách hỗ trợ cốt lõi bao gồm:</b><br>
                1. <b>Học bổng an sinh vượt khó:</b> Ngân sách thường niên 5,2 tỷ đồng, hỗ trợ 100% học phí cho các trường hợp đặc biệt khó khăn.<br>
                2. <b>Tín dụng học tập "Vay - Học - Trả" linh hoạt:</b> Hợp tác Ngân hàng Chính sách xã hội cho sinh viên vay vốn lãi suất ưu đãi nhất, gia hạn thời gian trả góp nới lỏng sau tốt nghiệp lên đến 5 năm.<br>
                3. <b>Mạng lưới Cố vấn học thuật HUB Green Career:</b> Mỗi sinh viên được ghép cặp 1-kèm-1 với 1 giảng viên hoặc cựu sinh viên thành đạt hỗ trợ học vụ và định hướng nghề nghiệp, giảm thiểu tỷ lệ bо học vì lý do kinh tế.<br>
                4. <b>Ưu tiên lưu trú ký túc xá:</b> Miễn giảm từ 50% đến 100% chi phí lưu trú tại ký túc xá cơ sở Thủ Đức cho sinh viên thuộc diện chính sách.</p>
                
                <p><b>Điều 3.</b> Quyết định này có hiệu lực kể từ ngày ký. Các phòng, khoa, đơn vị trực thuộc và sinh viên liên quan chịu trách nhiệm thi hành quyết định này./.</p>
            `,
            bodyEn: `
                <p style="text-align: center; font-weight: bold; margin-bottom: 1.2rem;">THE PRESIDENT OF BANKING UNIVERSITY OF HO CHI MINH CITY</p>
                <p><i>- Pursuant to the Law on Higher Education 2012 and the Amended Law 2018;<br>
                - Pursuant to HUB\'s SDGs sustainable development strategy 2025 - 2030;<br>
                - Considering the proposals of the Head of Student Affairs and the Head of Finance & Planning.</i></p>
                
                <p style="text-align: center; font-weight: bold; margin-top: 1.5rem; margin-bottom: 1.2rem;">DECIDES:</p>
                
                <p><b>Article 1.</b> To issue the Regulations on Academic Support for Students from the bottom 20% lowest-income household group in Vietnam completing studies at HUB.</p>
                
                <p><b>Article 2. Key support policies include:</b><br>
                1. <b>Hardship Social Scholarship:</b> Annual budget of 5.2 Billion VND, covering 100% tuition fees for extremely difficult cases.<br>
                2. <b>Flexible "Borrow - Learn - Repay" Student Credit:</b> Cooperating with the Social Policy Bank to offer concession loans with extended repayment schedules up to 5 years post-graduation.<br>
                3. <b>HUB Green Career Mentoring Network:</b> Assigning a 1-on-1 advisor (lecturer or alumnus) to guide students through academics and careers, minimizing dropout rates due to financial struggles.<br>
                4. <b>Subsidized Housing:</b> 50% to 100% discount on Thu Duc dormitory fees for eligible students.</p>
                
                <p><b>Article 3.</b> This Decision takes effect from the date of signing. All departments, faculties, and relevant students are responsible for implementing this Decision./.</p>
            `,
            signerVi: 'HIỆU TRƯỞNG',
            signerEn: 'THE PRESIDENT',
            signerNameVi: 'GS.TS. Nguyễn Văn HUB',
            signerNameEn: 'Prof. Dr. Nguyen Van HUB'
        },
        {
            id: 'doc2',
            titleVi: 'Báo cáo tổng kết thực thi Tín dụng và An sinh 2024-2025',
            titleEn: 'Annual report on Student Credit & Social Security 2024-2025',
            noVi: 'Số: 45/BC-ĐHNH',
            noEn: 'No. 45/BC-DHNH',
            dateVi: 'TP. Hồ Chí Minh, ngày 05 tháng 05 năm 2025',
            dateEn: 'Ho Chi Minh City, May 05, 2025',
            subjectVi: 'BÁO CÁO TỔNG KẾT<br>Kết quả triển khai Chương trình Tín dụng học tập và các sáng kiến hỗ trợ sinh viên thu nhập thấp năm học 2024-2025',
            subjectEn: 'ANNUAL REPORT<br>Results of Student Credit Program and Low-Income Student Initiatives for the 2024-2025 Academic Year',
            bodyVi: `
                <p style="text-align: center; font-weight: bold; margin-bottom: 1.2rem;">Kính gửi: Hội đồng Trường Đại học Ngân hàng TP.HCM</p>
                
                <p>Trường Đại học Ngân hàng TP.HCM báo cáo kết quả thực hiện các chương trình an sinh xã hội hỗ trợ sinh viên nghèo vượt khó trong năm học 2024-2025 như sau:</p>
                
                <p><b>1. Học bổng an sinh vượt khó:</b><br>
                - Đã giải ngân tổng cộng <b>5.215.000.000 đồng</b> tiền học bổng vượt khó trực tiếp cho 425 sinh viên thuộc nhóm 20% thu nhập thấp nhất cả nước.<br>
                - 100% sinh viên thuộc diện nghèo, cận nghèo được gia hạn học phí linh hoạt, không phát sinh bất kỳ trường hợp nào phải dừng học vì học phí.</p>
                
                <p><b>2. Chương trình Tín dụng học tập ưu đãi:</b><br>
                - Phối hợp thành công cùng Ngân hàng Chính sách xã hội giải ngân <b>165 suất vay tín dụng</b> cho tân sinh viên nhập học khó khăn với tổng số tiền cam kết tài trợ đạt 1,8 tỷ đồng.<br>
                - Lãi suất vay ưu đãi đặc biệt hỗ trợ 100% cho đến khi sinh viên ra trường.</p>
                
                <p><b>3. Hiệu quả triển khai:</b><br>
                - Tỷ lệ sinh viên thuộc nhóm hỗ trợ tốt nghiệp đúng hạn đạt 94.5%.<br>
                - Tỷ lệ sinh viên bỏ học vì lý do tài chính duy trì ở mức <b>0%</b> tuyệt đối, khẳng định tính thực chất và nhân văn của chương trình.</p>
            `,
            bodyEn: `
                <p style="text-align: center; font-weight: bold; margin-bottom: 1.2rem;">To: The Board of Trustees of Banking University of HCMC</p>
                
                <p>Banking University of HCMC reports the results of social security programs supporting poor students in the 2024-2025 academic year as follows:</p>
                
                <p><b>1. Hardship Scholarships:</b><br>
                - Successfully disbursed <b>5,215,000,000 VND</b> of direct scholarships to 425 students in the bottom 20% lowest-income group nationwide.<br>
                - 100% of poor and near-poor students received flexible tuition extensions. No student dropped out due to tuition struggles.</p>
                
                <p><b>2. Concessional Student Credit Program:</b><br>
                - Disbursed <b>165 credit slots</b> for freshmen with a total commitment of 1.8 Billion VND in partnership with the Social Policy Bank.<br>
                - Interest rate fully subsidized until graduation.</p>
                
                <p><b>3. Program Efficiency:</b><br>
                - Graduation rate on schedule for supported students reached 94.5%.<br>
                - Dropout rate due to financial reasons was maintained at absolute <b>0%</b>, confirming the practical impact of our initiatives.</p>
            `,
            signerVi: 'HIỆU TRƯỞNG',
            signerEn: 'THE PRESIDENT',
            signerNameVi: 'GS.TS. Nguyễn Văn HUB',
            signerNameEn: 'Prof. Dr. Nguyen Van HUB'
        },
        {
            id: 'doc3',
            titleVi: 'Hướng dẫn tham gia Mạng lưới Mentoring HUB Green Career',
            titleEn: 'HUB Green Career Mentoring Network Guidelines',
            noVi: 'Số: 34/HD-ĐHNH',
            noEn: 'No. 34/HD-DHNH',
            dateVi: 'TP. Hồ Chí Minh, ngày 10 tháng 01 năm 2026',
            dateEn: 'Ho Chi Minh City, January 10, 2026',
            subjectVi: 'HƯỚNG DẪN<br>Quy trình đăng ký và vận hành Mạng lưới Mentoring & Hỗ trợ kỹ năng nghề nghiệp HUB Green Career',
            subjectEn: 'GUIDELINES<br>Registration and Operation Process of HUB Green Career Mentoring & Skill Support Network',
            bodyVi: `
                <p>Nhằm đồng hành lâu dài cùng sinh viên nghèo vượt khó, HUB ban hành Hướng dẫn đăng ký tham gia mạng lưới Mentoring 1-kèm-1 năm học 2025-2026:</p>
                
                <p><b>1. Đối tượng đăng ký:</b><br>
                - Sinh viên thuộc diện hộ nghèo, cận nghèo hoặc có hoàn cảnh gia đình đặc biệt khó khăn đang theo học tại HUB.<br>
                - Sinh viên có mong muốn học tập kỹ năng mềm, kỹ năng nghề nghiệp thực tế từ các chuyên gia.</p>
                
                <p><b>2. Quyền lợi của sinh viên (Mentee):</b><br>
                - Được ghép cặp 1-kèm-1 trực tiếp với 1 cựu sinh viên thành đạt hoặc giảng viên giàu kinh nghiệm trong lĩnh vực Tài chính, Ngân hàng, CNTT.<br>
                - Tham gia miễn phí các lớp học kỹ năng làm việc thực tế, tiếng Anh giao tiếp chuyên ngành.<br>
                - Được ưu tiên giới thiệu cơ hội thực tập và việc làm sau khi ra trường tại các doanh nghiệp đối tác lớn.</p>
                
                <p><b>3. Quy trình đăng ký:</b><br>
                - Bước 1: Sinh viên nộp đơn trực tuyến thông qua cổng thông tin E-Student của HUB.<br>
                - Bước 2: Phòng Công tác sinh viên xét duyệt hồ sơ hoàn cảnh và ghép cặp cố vấn.<br>
                - Bước 3: Tổ chức lễ kết nghĩa cố vấn và khởi động hành trình đồng hành định kỳ hàng tháng.</p>
            `,
            bodyEn: `
                <p>To support disadvantaged students in the long run, HUB issues the registration process for the 1-on-1 Mentoring network for the 2025-2026 academic year:</p>
                
                <p><b>1. Eligibility:</b><br>
                - Students from poor, near-poor, or extremely difficult family backgrounds studying at HUB.<br>
                - Students eager to acquire soft skills and practical career skills from professional coaches.</p>
                
                <p><b>2. Student Benefits (Mentee):</b><br>
                - Paired 1-on-1 with a successful alumnus or experienced lecturer in Finance, Banking, or IT fields.<br>
                - Free access to soft skills courses and business English communication workshops.<br>
                - Priority referrals for internship and job opportunities post-graduation at major partner corporations.</p>
                
                <p><b>3. Registration Process:</b><br>
                - Step 1: Submit online application through HUB\'s E-Student portal.<br>
                - Step 2: The Student Affairs office reviews applications and pairs students with mentors.<br>
                - Step 3: Hosting pairing ceremonies and starting monthly coaching sessions.</p>
            `,
            signerVi: 'PHÒNG CÔNG TÁC SINH VIÊN',
            signerEn: 'STUDENT AFFAIRS OFFICE',
            signerNameVi: 'TRƯỞNG PHÒNG',
            signerNameEn: 'HEAD OF AFFAIRS'
        }
    ]
};

// Global State
let currentLang = 'vi';
let activeSdgId = 1;

// Read Query parameter
function getQueryParam() {
    const params = new URLSearchParams(window.location.search);
    let id = parseInt(params.get('id')) || 1;
    if (id < 1 || id > 17) id = 1;
    activeSdgId = id;
}

// Forced Default Light Theme (Dark mode toggle disabled)
function initTheme() {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('hub_sdg_theme', 'light');
}

function updateThemeIcon(theme) {
    // No-op since theme toggle is removed
}

// Render dynamic goal details
function renderGoalDetail() {
    const sdg = sdgData[activeSdgId];
    if (!sdg) return;

    // Apply color CSS variables dynamically
    document.documentElement.style.setProperty('--primary-sdg-color', sdg.color);
    document.documentElement.style.setProperty('--primary-sdg-color-rgb', colorRgbMap[activeSdgId] || '155, 27, 34');

    // Title & Headers
    const pageTitle = document.getElementById('page-title');
    if (pageTitle) {
        pageTitle.textContent = `${currentLang === 'vi' ? 'Chi Tiết Mục Tiêu' : 'Goal Details'} ${activeSdgId} - HUB Sustainability`;
    }

    const heroTag = document.getElementById('hero-sdg-tag');
    if (heroTag) {
        heroTag.textContent = `${translations[currentLang]['sdg_tag']} ${activeSdgId}`;
    }

    const heroTitle = document.getElementById('hero-sdg-title');
    if (heroTitle) {
        heroTitle.textContent = currentLang === 'vi' ? sdg.titleVi.toUpperCase() : sdg.titleEn.toUpperCase();
    }

    const heroDesc = document.getElementById('hero-sdg-desc');
    if (heroDesc) {
        heroDesc.textContent = currentLang === 'vi' ? sdg.descVi : sdg.descEn;
    }
    
    const heroIcon = document.getElementById('hero-sdg-icon');
    if (heroIcon) {
        heroIcon.src = `assets/sdg-${activeSdgId}.png`;
        heroIcon.onerror = function() {
            this.src = `https://raw.githubusercontent.com/UNStats/SDGs-Images/master/sdg-${activeSdgId}.png`;
        };
    }

    // Set document cabinet actions
    const evBtn = document.getElementById('evidence-cabinet-btn');
    if (evBtn) {
        // Points to our beautiful local Evidence Modal!
        evBtn.href = `#`;
        const evBtnSpan = evBtn.querySelector('span');
        if (evBtnSpan) {
            evBtnSpan.textContent = translations[currentLang]['btn_evidence_label'];
        }
    }

    // Fetch dynamic database (detailedData) or fallback to data.js evidences
    const details = detailedData[activeSdgId] || generateFallbackDetails(sdg);

    // 1. Render Initiatives list
    renderInitiatives(details.initiatives);

    // 2. Render Counters list
    renderStats(details.stats);

    // 3. Render Evidences list
    renderEvidences(details.evidences);

    // 4. Render Related Goals sidebar
    renderRelatedSdgButtons();
}

// Generate fallback populated details for other 16 SDGs to look absolutely stunning
function generateFallbackDetails(sdg) {
    const listItems = sdg.evidence['Nghiên cứu'].concat(sdg.evidence['Giảng dạy'], sdg.evidence['Quản trị'], sdg.evidence['Cộng đồng']);
    
    const initiatives = [
        {
            icon: 'fa-solid fa-bookmark',
            titleVi: 'Chương trình hành động lồng ghép giáo trình xanh & nghiên cứu khoa học',
            titleEn: 'Academic green curriculum & scientific research integration program',
            descVi: `Tập trung tích hợp các chỉ tiêu bền vững của ${sdg.titleVi} vào 100% học phần nghiên cứu lý thuyết, tổ chức các cuộc thảo luận chuyên sâu liên ngành học vụ.`,
            descEn: `Focusing on integrating sustainable metrics of ${sdg.titleEn} into 100% of theoretical research courses and hosting interdisciplinary seminars.`,
            meta: [
                { labelVi: 'Học phần', valVi: 'Tích hợp toàn diện', valEn: 'Fully integrated' },
                { labelVi: 'Định hướng', valVi: 'Thực hành xanh', valEn: 'Green practices' }
            ]
        },
        {
            icon: 'fa-solid fa-people-carry-box',
            titleVi: 'Chuỗi sáng kiến hành động thực tế & phục vụ cộng đồng địa phương',
            titleEn: 'Practical field action & local outreach community campaigns',
            descVi: `Phát động các đợt ra quân tình nguyện, phổ biến kiến thức chuyên ngành liên quan đến ${sdg.titleVi} hỗ trợ trực tiếp cho đời sống người dân vùng khó khăn.`,
            descEn: `Launching volunteer field missions, distributing specialized knowledge relating to ${sdg.titleEn} to support locals in difficult regions.`,
            meta: [
                { labelVi: 'Trạng thái', valVi: 'Đang hoạt động', valEn: 'Currently active' },
                { labelVi: 'Đối tượng', valVi: 'Sinh viên & Xã hội', valEn: 'Students & Society' }
            ]
        }
    ];

    const stats = [
        { num: '85%', labelVi: 'Mức độ lồng ghép trong đào tạo', labelEn: 'Curriculum Integration level' },
        { num: '10+', labelVi: 'Đề tài khoa học/năm được công bố', labelEn: 'Scientific Research papers / yr' },
        { num: '1.200+', labelVi: 'Sinh viên tham gia thực hành', labelEn: 'Active student practitioners' },
        { num: '100%', labelVi: 'Tỷ lệ kiểm định đạt chuẩn', labelEn: 'Standard Accreditation Rate' }
    ];

    const evidences = [];
    listItems.slice(0, 3).forEach((item, index) => {
        evidences.push({
            titleVi: `Báo cáo thực thi minh chứng số ${index + 1}: ${item.vi}`,
            titleEn: `Implementation evidence document No.${index + 1}: ${item.en}`,
            ref: `BC-HUB-${2024 + index} | PDF`,
            link: `#`
        });
    });

    return { initiatives, stats, evidences };
}

function renderInitiatives(list) {
    const container = document.getElementById('initiatives-container');
    if (!container) return;
    container.innerHTML = '';

    list.forEach(item => {
        const title = currentLang === 'vi' ? item.titleVi : item.titleEn;
        const desc = currentLang === 'vi' ? item.descVi : item.descEn;

        let metaHtml = '';
        if (item.meta && item.meta.length > 0) {
            item.meta.forEach(m => {
                const val = currentLang === 'vi' ? m.valVi : m.valEn;
                metaHtml += `<span class="initiative-meta-badge"><strong>${m.labelVi}:</strong> ${val}</span>`;
            });
        }

        const div = document.createElement('div');
        div.className = 'col-lg-6 mb-2';
        div.innerHTML = `
            <div class="glass-card initiative-card">
                <div class="initiative-icon">
                    <i class="${item.icon}"></i>
                </div>
                <h4>${title}</h4>
                <p class="mb-0" style="font-size: 0.88rem; line-height: 1.6; color: var(--text-body); opacity: 0.85;">${desc}</p>
                <div class="initiative-meta">
                    ${metaHtml}
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function renderStats(list) {
    const container = document.getElementById('stats-container');
    if (!container) return;
    container.innerHTML = '';

    list.forEach(stat => {
        const label = currentLang === 'vi' ? stat.labelVi : stat.labelEn;
        const col = document.createElement('div');
        col.className = 'col-xl-3 col-md-6';
        col.innerHTML = `
            <div class="glass-card counter-card text-center p-4">
                <div class="counter-number text-gradient-red" style="font-size: 2.5rem; font-weight: 800;">${stat.num}</div>
                <div class="counter-label mt-2" style="font-size: 0.78rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">${label}</div>
            </div>
        `;
        container.appendChild(col);
    });
}

function renderEvidences(list) {
    const container = document.getElementById('evidence-list-container');
    if (!container) return;
    container.innerHTML = '';

    list.forEach((item, index) => {
        const title = currentLang === 'vi' ? item.titleVi : item.titleEn;
        const col = document.createElement('div');
        col.className = 'col-12';
        col.innerHTML = `
            <div class="d-flex align-items-center justify-content-between p-3" style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: 12px; transition: all 0.3s ease;">
                <div class="d-flex align-items-center gap-3">
                    <i class="bi bi-file-earmark-pdf-fill" style="color: var(--primary-sdg-color); font-size: 1.4rem;"></i>
                    <div>
                        <h5 class="mb-1" style="font-size: 0.85rem; font-weight: 700; color: var(--text-heading);">${title}</h5>
                        <span class="text-muted small" style="font-size: 0.7rem; font-weight: 600;">${item.ref}</span>
                    </div>
                </div>
                <button class="btn-premium-outline btn-sm px-3 py-1 trigger-doc-modal-btn" data-doc-index="${index}" style="font-size: 0.7rem; font-weight: 700; border-radius: 20px;">
                    <i class="bi bi-eye-fill"></i> ${currentLang === 'vi' ? 'XEM VĂN BẢN' : 'VIEW DOCUMENT'}
                </button>
            </div>
        `;
        container.appendChild(col);
    });

    // Bind triggers to open modal and load specific doc index
    document.querySelectorAll('.trigger-doc-modal-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.getAttribute('data-doc-index')) || 0;
            openOfflineEvidenceModal(idx);
        });
    });
}

function renderRelatedSdgButtons() {
    const container = document.getElementById('related-sdgs-container');
    if (!container) return;
    container.innerHTML = '';

    for (let i = 1; i <= 17; i++) {
        if (i === activeSdgId) continue;
        const btn = document.createElement('a');
        btn.className = 'related-sdg-btn';
        btn.href = `goal.html?id=${i}`;
        btn.title = currentLang === 'vi' ? sdgData[i].titleVi : sdgData[i].titleEn;
        
        btn.innerHTML = `<img src="assets/sdg-${i}.png" alt="SDG ${i}" onerror="this.src='https://raw.githubusercontent.com/UNStats/SDGs-Images/master/sdg-${i}.png'">`;
        container.appendChild(btn);
    }
}

// INTERACTIVE OFFLINE EVIDENCE MODAL FUNCTIONALITY
function initOfflineEvidenceModal() {
    const evBtn = document.getElementById('evidence-cabinet-btn');
    const modal = document.getElementById('evidenceModal');
    const closeModal = document.getElementById('closeEvidenceModal');

    if (evBtn && modal) {
        evBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openOfflineEvidenceModal(0); // Open with first document by default
        });
    }

    if (closeModal && modal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('open');
        });
        
        // Close modal when clicking outside the modal viewport
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('open');
            }
        });
    }
}

function openOfflineEvidenceModal(activeDocIndex) {
    const modal = document.getElementById('evidenceModal');
    if (!modal) return;

    modal.classList.add('open');

    // Set Modal Header
    const modalTitle = document.getElementById('modal-sdg-title');
    if (modalTitle) {
        modalTitle.textContent = `${translations[currentLang]['modal_header_title']} ${activeSdgId}`;
    }

    // Load available documents for this Goal (simulated or fallback generated)
    let docs = simulatedDocuments[activeSdgId];
    if (!docs) {
        // Generate dynamic mock documents for other goals
        docs = generateFallbackSimulatedDocs();
    }

    // Render Document tabs list on sidebar
    const tabsContainer = document.getElementById('modal-tabs-container');
    if (tabsContainer) {
        tabsContainer.innerHTML = '';
        docs.forEach((doc, idx) => {
            const docTitle = currentLang === 'vi' ? doc.titleVi : doc.titleEn;
            const tabBtn = document.createElement('button');
            tabBtn.className = `list-group-item list-group-item-action ${idx === activeDocIndex ? 'active' : ''}`;
            tabBtn.innerHTML = `<i class="bi bi-file-earmark-pdf-fill"></i> <span>${docTitle}</span>`;
            
            tabBtn.addEventListener('click', () => {
                document.querySelectorAll('#modal-tabs-container button').forEach(b => b.classList.remove('active'));
                tabBtn.classList.add('active');
                renderActiveDocument(doc);
            });

            tabsContainer.appendChild(tabBtn);
        });
    }

    // Render initial document content
    if (docs[activeDocIndex]) {
        renderActiveDocument(docs[activeDocIndex]);
    }
}

function renderActiveDocument(doc) {
    const paper = document.getElementById('document-paper-content');
    if (!paper) return;

    const no = currentLang === 'vi' ? doc.noVi : doc.noEn;
    const date = currentLang === 'vi' ? doc.dateVi : doc.dateEn;
    const subject = currentLang === 'vi' ? doc.subjectVi : doc.subjectEn;
    const body = currentLang === 'vi' ? doc.bodyVi : doc.bodyEn;
    const signer = currentLang === 'vi' ? doc.signerVi : doc.signerEn;
    const signerName = currentLang === 'vi' ? doc.signerNameVi : doc.signerNameEn;

    paper.innerHTML = `
        <div class="document-header-official">
            ${currentLang === 'vi' ? 'TRƯỜNG ĐẠI HỌC NGÂN HÀNG TP.HCM<br>BAN GIÁM HIỆU & HỘI ĐỒNG SDGs' : 'BANKING UNIVERSITY OF HCMC<br>BOARD OF MANAGEMENT & SDGs COUNCIL'}
        </div>
        <div class="d-flex justify-content-between small text-muted mb-3" style="font-family: Arial, sans-serif; font-size: 0.75rem; font-weight: 600;">
            <span>${no}</span>
            <span>${date}</span>
        </div>
        <div class="document-title-official">
            ${subject}
        </div>
        <div class="document-body-content" style="font-size: 0.88rem; text-align: justify;">
            ${body}
        </div>
        <div class="signature-block">
            <div class="signature-content">
                <span class="signer-title" style="text-transform: uppercase; font-size: 0.82rem;">${signer}</span>
                <div style="height: 60px; position: relative; margin-top: 15px;">
                    <!-- Vector seal stamp styled overlapping signature -->
                    <div class="official-seal">
                        <span style="font-size: 0.42rem;">TRƯỜNG ĐẠI HỌC</span>
                        <div class="official-seal-center">NGÂN HÀNG</div>
                        <span style="font-size: 0.42rem;">TP. HỒ CHÍ MINH</span>
                    </div>
                </div>
                <span class="signer-name" style="font-size: 0.88rem;">${signerName}</span>
            </div>
        </div>
    `;
}

function generateFallbackSimulatedDocs() {
    const sdg = sdgData[activeSdgId];
    const listItems = sdg.evidence['Nghiên cứu'].concat(sdg.evidence['Giảng dạy'], sdg.evidence['Quản trị'], sdg.evidence['Cộng đồng']);
    
    const docs = [];
    listItems.slice(0, 3).forEach((item, index) => {
        docs.push({
            id: `mock_doc_${index}`,
            titleVi: `Quyết định số ${1024 + index}/QĐ-ĐHNH về việc phê duyệt ${item.vi.substring(0, 30)}...`,
            titleEn: `Decision No.${1024 + index}/QD-DHNH approving ${item.en.substring(0, 30)}...`,
            noVi: `Số: ${1024 + index}/QĐ-ĐHNH`,
            noEn: `No. ${1024 + index}/QD-DHNH`,
            dateVi: `TP. Hồ Chí Minh, ngày 15 tháng 06 năm ${2024 + index}`,
            dateEn: `Ho Chi Minh City, June 15, ${2024 + index}`,
            subjectVi: `QUYẾT ĐỊNH<br>Về việc ban hành tài liệu minh chứng phát triển bền vững cho mục tiêu ${sdg.titleVi}`,
            subjectEn: `DECISION<br>On issuing sustainable development proof dossier for goal: ${sdg.titleEn}`,
            bodyVi: `
                <p><b>HIỆU TRƯỞNG TRƯỜNG ĐẠI HỌC NGÂN HÀNG TP.HCM</b></p>
                <p>Căn cứ chiến lược số hóa an sinh và phát triển bền vững, HUB ban hành các quyết định thực thi sau:</p>
                <p><b>Điều 1.</b> Phê duyệt chính sách thực tế về: <b>${item.vi}</b>.</p>
                <p><b>Điều 2.</b> Giao Phòng Công tác học đường phối hợp với các Ban liên quan để phân bổ ngân sách, nhân lực và đo lường kết quả thực thi định kỳ.</p>
                <p><b>Điều 3.</b> Các đơn vị liên quan chịu trách nhiệm thực thi quyết định này./.</p>
            `,
            bodyEn: `
                <p><b>THE PRESIDENT OF BANKING UNIVERSITY OF HO CHI MINH CITY</b></p>
                <p>Pursuant to HUB\'s digital social security and sustainable growth strategy:</p>
                <p><b>Article 1.</b> To approve the active policy regarding: <b>${item.en}</b>.</p>
                <p><b>Article 2.</b> Tasking the Student Affairs Office and SDGs Council to allocate budgets, allocate human resources, and measure execution periodic indicators.</p>
                <p><b>Article 3.</b> All relevant departments are responsible for implementing this Decision./.</p>
            `,
            signerVi: 'HIỆU TRƯỞNG',
            signerEn: 'THE PRESIDENT',
            signerNameVi: 'GS.TS. Nguyễn Văn HUB',
            signerNameEn: 'Prof. Dr. Nguyen Van HUB'
        });
    });
    return docs;
}

// Global language switcher
function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('hub_sdg_lang', lang);
    document.documentElement.lang = lang;

    // Apply i18n translates
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.innerHTML = translations[currentLang][key];
        }
    });

    // Translate elements with placeholder attribute
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[currentLang][key]) {
            el.setAttribute('placeholder', translations[currentLang][key]);
        }
    });

    const langBtn = document.getElementById('lang-switch-btn');
    if (langBtn) {
        langBtn.textContent = currentLang === 'vi' ? 'EN' : 'VI';
    }

    // Rerender subpage parameters
    renderGoalDetail();
}

// Interactive Mascot Helper (Hubi Chatbot Widget)
const hubiFAQs = {
    'opt_strategy': {
        vi: 'Chiến lược HUB Bền vững định hình 5 trụ cột phát triển: Smart Governance (Quản trị đại học số hóa), Green Finance Education (Tiên phong giảng dạy SDGs), Impact Research (Nghiên cứu vị xã hội), Eco-Smart Campus (Môi trường 11ha xanh rác thải bằng không) và Community Service (Trách nhiệm và phổ cập tài chính toàn diện).',
        en: 'HUB Sustainable Strategy builds on 5 core pillars: Smart Governance (digitized operations), Green Finance Education (fintech & SDGs courses), Impact Research (societal problem-solving), Eco-Smart Campus (11ha zero-waste area), and Community Service (financial inclusion).'
    },
    'opt_join': {
        vi: 'Sinh viên có rất nhiều cơ hội tham gia phát triển bền vững cùng HUB như: Gom chai nhựa tái chế tại máy Ve Chai AI đặt trước canteen để đổi điểm rèn luyện, đăng ký đề án startup xanh tại Vườn ươm, hoặc tham gia chiến dịch trồng rừng Cần Giờ, Mùa hè xanh và Hiến máu nhân đạo.',
        en: 'Students can participate in various green actions at HUB: Exchange plastic bottles for training points at AI recycling machines, pitch eco-startups at the Incubator, or join tree-planting campaigns, Green Summer, and humanitarian blood donations.'
    },
    'opt_canteen': {
        vi: 'Hệ thống canteen xanh tại HUB cam kết ngưng hoàn toàn việc sử dụng hộp xốp, ly nhựa dùng một lần. Thay vào đó, 100% ly dĩa được đổi sang chất liệu bã mía sinh học tự hủy. Ngoài ra, canteen có chính sách giảm giá 2.000đ khi sinh viên mang theo bình giữ nhiệt cá nhân.',
        en: 'HUB Green Canteens commit to zero single-use plastic waste. 100% of boxes and cups are replaced with sugarcane bagasse compostable products. Students also receive a 2,000 VND discount when bringing their own reusable tumblers.'
    },
    'opt_solar': {
        vi: 'HUB đã chính thức lắp đặt và đưa vào vận hành trạm điện mặt trời áp mái 150kWp tại cơ sở Thủ Đức và Quận 1. Dự án này tự sản xuất hơn 30% lượng điện sạch tiêu thụ tại giảng đường, giúp giảm thiểu đến 45 tấn khí thải Carbon nhà kính mỗi năm.',
        en: 'HUB has officially operating rooftop solar panel system with 150kWp capacity across Thu Duc and District 1 campuses. This project supplies over 30% of lecture halls electricity consumption, saving up to 45 tons of CO2 greenhouse emissions yearly.'
    }
};

function initChatbot() {
    const mascotBtn = document.getElementById('mascotBtn');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatBody = document.getElementById('chatBody');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');

    if (!mascotBtn || !chatbotWindow) return;

    mascotBtn.addEventListener('click', () => {
        chatbotWindow.classList.toggle('open');
        if (chatBody && chatBody.children.length === 0) {
            appendChatMsg(translations[currentLang]['hubi_welcome_msg'], 'bot');
            renderChatOptions();
        }
    });

    if (chatbotClose) {
        chatbotClose.addEventListener('click', () => {
            chatbotWindow.classList.remove('open');
        });
    }

    function appendChatMsg(text, sender) {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${sender} animate-in`;
        bubble.textContent = text;
        chatBody.appendChild(bubble);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function renderChatOptions() {
        const optionsBox = document.createElement('div');
        optionsBox.className = 'chat-options-box animate-in';

        const keys = ['opt_strategy', 'opt_join', 'opt_canteen', 'opt_solar'];
        keys.forEach(key => {
            const btn = document.createElement('button');
            btn.className = 'chat-opt-btn';
            btn.textContent = translations[currentLang][key];
            btn.addEventListener('click', () => {
                appendChatMsg(translations[currentLang][key], 'user');
                optionsBox.remove();
                
                setTimeout(() => {
                    appendChatMsg(hubiFAQs[key][currentLang], 'bot');
                    setTimeout(renderChatOptions, 400);
                }, 400);
            });
            optionsBox.appendChild(btn);
        });

        chatBody.appendChild(optionsBox);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function handleUserInput() {
        const text = chatInput.value.trim();
        if (text === '') return;

        appendChatMsg(text, 'user');
        chatInput.value = '';

        setTimeout(() => {
            let response = currentLang === 'vi' 
                ? 'Cảm ơn bạn đã quan tâm. Hãy thử nhấn các phím tùy chọn nhanh để tìm hiểu nhanh các hoạt động phát triển bền vững tại HUB nhé!'
                : 'Thank you for your question. Please use the quick action buttons to explore HUB sustainable strategies!';
            
            const lowerText = text.toLowerCase();
            if (lowerText.includes('chiến lược') || lowerText.includes('strategy')) {
                response = hubiFAQs['opt_strategy'][currentLang];
            } else if (lowerText.includes('sinh viên') || lowerText.includes('tham gia') || lowerText.includes('student')) {
                response = hubiFAQs['opt_join'][currentLang];
            } else if (lowerText.includes('canteen') || lowerText.includes('ăn')) {
                response = hubiFAQs['opt_canteen'][currentLang];
            } else if (lowerText.includes('điện') || lowerText.includes('mặt trời') || lowerText.includes('solar')) {
                response = hubiFAQs['opt_solar'][currentLang];
            }

            appendChatMsg(response, 'bot');
            setTimeout(renderChatOptions, 400);
        }, 500);
    }

    if (chatSendBtn) {
        chatSendBtn.addEventListener('click', handleUserInput);
    }

    if (chatInput) {
        chatInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') handleUserInput();
        });
    }
}

// Initializer
document.addEventListener('DOMContentLoaded', () => {
    // 1. Read parameters
    getQueryParam();

    // 2. Theme setup
    initTheme();

    // 3. Chatbot
    initChatbot();

    // 4. Set Language state
    const storedLang = localStorage.getItem('hub_sdg_lang') || 'vi';
    setLanguage(storedLang);

    // 5. Initialize Evidence Modal
    initOfflineEvidenceModal();

    // Lang toggle switch btn bind
    const langBtn = document.getElementById('lang-switch-btn');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const nextLang = currentLang === 'vi' ? 'en' : 'vi';
            setLanguage(nextLang);
        });
    }

    // 6. Detect query param to automatically trigger the simulated offline A4 document reader modal
    const params = new URLSearchParams(window.location.search);
    if (params.get('openEvidence') === 'true') {
        setTimeout(() => {
            openOfflineEvidenceModal(0);
        }, 300); // 300ms transition buffer for elegance
    }
});
