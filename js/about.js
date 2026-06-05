// Dynamic Javascript Logic for About HUB Subpage - Premium Edition

// Bilingual Translation Dictionary for About subpage
const translations = {
    vi: {
        about_title_seo: 'Về HUB - Đại học Ngân hàng TP.HCM | Green & Digital Hub',
        back_to_home: 'Quay Lại Trang Chủ',
        about_hero_tag: 'VỀ CHÚNG TÔI',
        about_hero_title: 'Đại Học Ngân Hàng TP.HCM',
        about_hero_desc: '"Nâng tầm tài năng tỏa sáng" - HUB kiến tạo hệ sinh thái giáo dục toàn diện giúp người học khám phá nâng tầm tài năng riêng có của mình. Hướng tới Đại học đa lĩnh vực, liên ngành thông minh nằm trong nhóm 500 thế giới THE Impact Ranking.',
        
        tab_overview: 'Giới thiệu chung',
        tab_strategy: 'Chiến lược & Sứ mệnh',
        tab_leadership: 'Ban lãnh đạo',
        tab_history: 'Lịch sử phát triển',
        
        // Tab 1: Overview
        overview_tag: 'TỔNG QUAN HỆ SINH THÁI HUB',
        overview_heading: 'Môi Trường Học Tập Toàn Diện & Sáng Tạo',
        overview_p1: 'Trường Đại học Ngân hàng TP.HCM (HUB) được thành lập từ năm 1976. Với lịch sử gần 50 năm xây dựng và phát triển, HUB tự hào là một trong những trung tâm đào tạo nguồn nhân lực chất lượng cao hàng đầu cả nước trong lĩnh vực tài chính - ngân hàng, kinh tế, quản lý, luật, ngôn ngữ và công nghệ thông tin.',
        overview_p2: 'Thực hiện Chiến lược phát triển đến năm 2030 và tầm nhìn 2045, HUB chuyển mình mạnh mẽ sang mô hình đại học đa ngành, liên ngành thông minh. HUB cam kết kiến tạo một hệ sinh thái học tập hiện đại, lồng ghép tiêu chuẩn bền vững SDGs và số hóa toàn diện để chắp cánh cho tài năng của thế hệ trẻ tỏa sáng.',
        overview_stat_1: 'THE Impact Ranking thế giới về bền vững',
        overview_stat_2: 'Sinh viên & Học viên các bậc đào tạo',
        overview_stat_3: 'Tỷ lệ cử nhân có việc làm sau tốt nghiệp',
        overview_stat_4: 'Khuôn viên xanh, chuyển đổi số toàn diện',
        
        member_schools_subtitle: 'ĐỀ ÁN ĐƠN VỊ THÀNH VIÊN ĐẠI HỌC HUB',
        member_schools_title: 'Định Hướng Chiến Lược Mô Hình 03 Trường Trực Thuộc',
        
        school_1_title: 'Trường Tài chính - Ngân hàng HUB',
        school_1_sub: 'HUB School of Finance & Banking',
        school_1_desc: 'Đào tạo chuyên sâu và thực hiện nghiên cứu tiên phong trong lĩnh vực tài chính, ngân hàng, công nghệ tài chính (Fintech), bảo hiểm và quản trị rủi ro định lượng tích hợp.',
        
        school_2_title: 'Trường Kinh tế Luật - Ngôn ngữ HUB',
        school_2_sub: 'HUB School of Economics, Law & Languages',
        school_2_desc: 'Đào tạo kinh tế học ứng dụng, pháp luật kinh tế quốc tế và khối ngôn ngữ ứng dụng thương mại, rèn luyện tư duy liên ngành hội nhập và kỹ năng công dân toàn cầu.',
        
        school_3_title: 'Trường Kinh doanh Công nghệ số HUB',
        school_3_sub: 'HUB School of Digital Business & Technology',
        school_3_desc: 'Tiên phong đào tạo về khoa học máy tính, hệ thống thông tin quản lý, khoa học dữ liệu, quản trị kinh doanh, logistics thông minh và tinh thần khởi nghiệp đổi mới sáng tạo học đường.',
        
        campus_section_subtitle: 'HỆ THỐNG CƠ SỞ VẬT CHẤT XANH & THÔNG MINH CỦA HUB',
        campus_section_title: 'Hệ Thống 03 Cơ Sở Đào Tạo HUB',
        campus_section_desc: 'Hệ sinh thái cơ sở vật chất đồng bộ phục vụ đào tạo đa ngành và liên ngành tại 3 cơ sở (Quận 1 và TP. Thủ Đức), được quy hoạch hiện đại tích hợp các giải pháp phát triển bền vững.',
        campus_map_title: 'Tổng quan các cơ sở đào tạo HUB',
        campus_map_desc: 'Toàn cảnh tổ hợp các cơ sở đào tạo thông minh, xanh và hiện đại của HUB tại TP. Hồ Chí Minh, tích hợp các giải pháp phát triển bền vững và chuyển đổi số toàn diện.',
        building_sdg_square_title: 'Quảng trường SDGs Giảng đường A',
        building_sdg_square_desc: 'Tổ hợp khuôn viên xanh hiện đại trước Giảng đường A cơ sở Thủ Đức, nổi bật với biểu tượng HUB ở trung tâm và 17 khối tượng đại diện cho 17 Mục tiêu Phát triển Bền vững (SDGs) của Liên Hợp Quốc bao quanh.',
        building_hq_title: 'Cơ sở Quận 1',
        building_hq_desc: 'Trung tâm hành chính và đào tạo tại Quận 1, nổi bật với thiết kế tòa nhà 3D hình vòng cung đặc trưng, biểu tượng cho sự cởi mở, hội nhập và kết nối giáo dục toàn cầu.',
        building_library_title: 'Thư viện Trung tâm',
        building_library_desc: 'Không gian học tập hiện đại với thiết kế vòm kính tròn đặc trưng, trang bị hệ thống quản lý thư viện số thông minh, hàng ngàn đầu tài liệu và khu vực tự học tiện nghi.',
        building_hall_title: 'Hội trường Lớn',
        building_hall_desc: 'Tòa nhà đa năng thiết kế vòm bát giác xanh dương độc đáo, sức chứa hàng ngàn chỗ ngồi, nơi diễn ra các buổi lễ tốt nghiệp trọng đại, hội thảo quốc tế và sinh hoạt văn hóa lớn.',
        building_lecture_title: 'Phòng học thông minh',
        building_lecture_desc: 'Hệ thống phòng học thông minh (Smart Classrooms) hiện đại, trang bị màn hình tương tác đa điểm, bục giảng số hóa và bàn ghế di động linh hoạt hỗ trợ học tập tương tác.',
        building_dormitory_title: 'Ký túc xá',
        building_dormitory_desc: 'Khu nội trú hiện đại và văn minh, cung cấp không gian sinh hoạt, tự học và nghỉ ngơi tiện nghi, an toàn cho hàng ngàn sinh viên HUB học tập tại cơ sở Thủ Đức.',
        building_admin_title: 'Nhà Hiệu bộ',
        building_admin_desc: 'Trung tâm hành chính và điều hành các hoạt động của cơ sở 2 Thủ Đức, với thiết kế hiện đại, không gian làm việc chuyên nghiệp phục vụ công tác quản lý và hỗ trợ người học.',
        building_lecture_c_title: 'Giảng đường C',
        building_lecture_c_desc: 'Tòa nhà giảng đường thiết kế vòng cung uốn lượn hiện đại, trang bị các phòng học thông minh (Smart Classrooms), giảng đường lớn và sân thi đấu bóng chuyền ngoài trời.',
        building_guesthouse_title: 'Nhà nghỉ Giảng viên',
        building_guesthouse_desc: 'Khu nhà nghỉ mang phong cách kiến trúc Pháp cổ điển cao cấp, tạo không gian nghỉ ngơi yên tĩnh, tiện nghi và thư thái cho các giảng viên, chuyên gia đến làm việc và giảng dạy.',
        building_esport_title: 'Phòng thi đấu E-Sports',
        building_esport_desc: 'Không gian thi đấu thể thao điện tử hiện đại, trang bị cấu hình máy PC gaming cao cấp, ghế chuyên dụng và hệ thống cách âm đạt chuẩn thi đấu chuyên nghiệp.',
        building_stateroom_title: 'Phòng khánh tiết',
        building_stateroom_desc: 'Không gian hội họp cao cấp mang phong cách ấm cúng, sang trọng, nơi đón tiếp các nguyên thủ, đối tác quốc tế và tổ chức các cuộc họp học thuật cấp cao.',
        building_ilovehub_title: 'Khuôn viên giảng đường B',
        building_ilovehub_desc: 'Không gian khuôn viên xanh mát trước dãy giảng đường B hiện đại, nổi bật với biểu tượng chữ \'I [heart] HUB\' rực rỡ - điểm check-in và sinh hoạt ngoài trời yêu thích của sinh viên.',
        building_mblab_title: 'Phòng thực hành MB Lab',
        building_mblab_desc: 'Phòng mô phỏng ngân hàng thực tế do MB Bank tài trợ, trang bị bàn ghế thiết kế lục giác lắp ghép năng động và hệ thống phần mềm nghiệp vụ ngân hàng cốt lõi.',
        building_mootcourt_title: 'Phòng xử án giả định',
        building_mootcourt_desc: 'Không gian thực hành mô phỏng phòng xử án pháp lý chuyên nghiệp dành cho sinh viên ngành Luật Kinh tế rèn luyện kỹ năng tranh tụng thực chiến.',
        building_sports_arena_title: 'Nhà thi đấu đa năng',
        building_sports_arena_desc: 'Không gian luyện tập và thi đấu thể thao trong nhà hiện đại, trang bị sân bóng rổ, thảm đấu bóng chuyền, cầu lông và khán đài phục vụ các giải đấu học đường.',
        building_pickleball_title: 'Sân Pickleball & Tennis',
        building_pickleball_desc: 'Tổ hợp sân thể thao ngoài trời hiện đại bao gồm các sân Tennis chuyên dụng và cụm sân Pickleball HUB xanh mát phục vụ phong trào thể chất năng động.',
        building_blockchain_title: 'Phòng thực hành Machine Learning & Blockchain',
        building_blockchain_desc: 'Phòng nghiên cứu và thực hành chuyên sâu về học máy và công nghệ chuỗi khối, trang bị các trạm máy tính cấu hình cao hỗ trợ phát triển thuật toán và mô hình số hóa.',
        building_traditional_title: 'Phòng truyền thống HUB',
        building_traditional_desc: 'Không gian trưng bày lịch sử gần 50 năm phát triển chói lọi của HUB, nơi lưu giữ các hiện vật quý giá, huân chương danh giá và là nơi học tập của sinh viên.',
        building_defense_gate_title: 'Khu học tập Giáo dục Quốc phòng và An ninh',
        building_defense_gate_desc: 'Trung tâm đào tạo Giáo dục Quốc phòng và An ninh chuyên biệt trong khuôn viên, trang bị bảng chỉ dẫn trực quan lớn và các phòng học lý thuyết quân sự đồng bộ.',
        building_defense_obstacle_title: 'Bãi tập vật cản chiến thuật Quốc phòng và An ninh',
        building_defense_obstacle_desc: 'Khu vực huấn luyện thực địa trang bị các chướng ngại vật quân sự tiêu chuẩn như hàng rào dây kẽm gai, bia bắn bia và ụ đất phòng thủ chiến thuật.',
        building_defense_grenade_title: 'Bãi ném lựu đạn kỹ thuật Quốc phòng và An ninh',
        building_defense_grenade_desc: 'Sân tập ném lựu đạn ngoài trời với sơ đồ vạch thước đo kỹ thuật chuẩn xác, phục vụ môn học kỹ thuật chiến đấu bộ binh thực hành bài bản, an toàn.',

        // Tab 2: Strategy & Mission
        strat_phil_title: 'Triết lý giáo dục',
        strat_phil_desc: 'Khai phóng - Liên ngành - Trải nghiệm: Giúp người học tự khai phá tiềm năng cá nhân, đào tạo liên ngành ứng dụng công nghệ số và trưởng thành toàn diện qua các hoạt động trải nghiệm thực tế.',
        strat_val_title: 'Hệ giá trị cốt lõi',
        strat_val_desc: 'Toàn diện – Khác biệt – Đổi mới: Đặt sự phát triển toàn diện của người học làm trọng tâm, tôn trọng và nuôi dưỡng bản sắc khác biệt để vươn lên đỉnh cao, khuyến khích tinh thần đổi mới đột phá.',
        strat_mission_title: 'Sứ mệnh HUB',
        strat_mission_desc: 'Cung cấp nguồn nhân lực chất lượng cao đáp ứng tiêu chuẩn khu vực và toàn cầu, thực hiện nghiên cứu khoa học có sức ảnh học thuật và ảnh hưởng xã hội lớn, phục vụ đắc lực cộng đồng và chắp cánh tư duy sáng tạo đột phá.',
        strat_vision_title: 'Tầm nhìn HUB',
        strat_vision_desc: 'Đến năm 2030 trở thành đại học đa ngành, liên ngành thông minh, lọt Top 500 thế giới về tác động bền vững THE Impact Rankings. Tầm nhìn 2045 đạt uy tín học thuật hàng đầu Châu Á về phát triển bền vững và đổi mới sáng tạo.',
        
        strat_doc_tag: 'VĂN BẢN CHIẾN LƯỢC CHÍNH THỨC',
        strat_doc_heading: 'Quyết định 709/QĐ-ĐHNH phê duyệt Chiến lược phát triển đến năm 2030',
        strat_doc_body_1: 'Chiến lược phát triển Trường Đại học Ngân hàng TP.HCM đến năm 2030 và tầm nhìn đến năm 2045 (được phê duyệt theo Quyết định số 709/QĐ-ĐHNH) đánh dấu cột mốc chuyển dịch vĩ đại của nhà trường.',
        strat_doc_body_2: 'Chiến lược xác định rõ 5 trụ cột phát triển đột phá bao gồm: Đổi mới chương trình đào tạo tích hợp kinh tế số; Xây dựng khuôn viên thông minh (Smart Campus) kết hợp các sáng kiến học đường xanh (Green Initiatives); Đầu tư nghiên cứu khoa học chất lượng cao và chuyển giao tri thức thực tiễn; Đổi mới mô hình quản trị số tinh gọn; và Đẩy mạnh tác động cộng đồng bền vững hướng tới xếp hạng cao trong THE Impact Rankings thế giới.',
        strat_doc_badge: 'CHÍNH SÁCH BAN HÀNH',
        strat_doc_meta: 'Ký ban hành: Hội đồng Trường Đại học Ngân hàng TP.HCM',
        strat_doc_item_1: 'Định hướng mô hình đa ngành liên ngành thông minh',
        strat_doc_item_2: 'Đạt mục tiêu lọt Top 500 thế giới THE Impact Rankings',
        strat_doc_item_3: 'Lồng ghép sâu rộng tiêu chuẩn đào tạo kinh tế xanh SDGs',

        // Tab 3: Leadership
        leader_tag: 'BAN GIÁM HIỆU NHÀ TRƯỜNG',
        leader_heading: 'Đội Ngũ Lãnh Đạo Tiên Phong & Kiến Tạo',
        leader_1_name: 'NGƯT. PGS. TS. Đoàn Thanh Hà',
        leader_1_title: 'Chủ tịch Hội đồng Trường',
        leader_1_desc: 'Bí thư Đảng ủy, Chủ tịch Hội đồng Trường Đại học Ngân hàng TP.HCM. Định hướng, phê duyệt kế hoạch phát triển chiến lược dài hạn và các chính sách quản trị vĩ mô của nhà trường.',
        leader_2_name: 'GS. TS. Nguyễn Đức Trung',
        leader_2_title: 'Hiệu Trưởng',
        leader_2_desc: 'Phó Bí thư Đảng ủy, Hiệu trưởng. Chịu trách nhiệm quản lý, điều hành toàn diện các hoạt động đào tạo, nghiên cứu khoa học, hợp tác quốc tế và phát triển chiến lược số hóa.',
        leader_3_name: 'PGS. TS. Hạ Thị Thiều Dao',
        leader_3_title: 'Phó Hiệu Trưởng',
        leader_3_desc: 'Phó Hiệu trưởng nhà trường. Phụ trách công tác quản lý đào tạo, phát triển chương trình chất lượng cao, các hoạt động trao đổi học thuật và các dự án phát triển xã hội bền vững.',
        leader_4_name: 'TS. Nguyễn Trần Phúc',
        leader_4_title: 'Phó Hiệu Trưởng',
        leader_4_desc: 'Phó Hiệu trưởng nhà trường. Phụ trách công tác quản trị cơ sở vật chất, đầu tư công nghệ số, xây dựng hệ sinh thái thông minh (Smart Campus) và quan hệ doanh nghiệp.',

        // Tab 4: History & Milestones
        hist_tag: 'HÀNH TRÌNH KHÔNG NGỪNG PHÁT TRIỂN',
        hist_heading: 'Các Mốc Lịch Sử Phát Triển Chói Lọi',
        hist_1_title: 'Thành lập Cơ sở II và Trường Trung học Ngân hàng 3 TW',
        hist_1_desc: 'Ngày 16/12/1976, Tổng giám đốc NHNN ký Quyết định số 1229/NH-TCCB thành lập Cơ sở II Trường Cao cấp Nghiệp vụ Ngân hàng và Trường Trung học Ngân hàng 3 TW tại TP.HCM đào tạo hệ trung học chuyên nghiệp và nghiệp vụ ngắn hạn.',
        hist_2_title: 'Đào tạo Đại học chính quy chuyên ngành Ngân hàng',
        hist_2_desc: 'Quyết định số 149/TTg ngày 08/5/1980 của Thủ tướng Chính phủ cho phép Cơ sở II Trường Cao cấp Nghiệp vụ Ngân hàng được đào tạo hệ Đại học chính quy chuyên ngành Ngân hàng.',
        hist_3_title: 'Thành lập Trường Cao cấp nghiệp vụ Ngân hàng - TP.HCM',
        hist_3_desc: 'Quyết định số 169/NH-QĐ ngày 23/3/1986 của Tổng giám đốc NHNN chính thức thành lập Trường Cao cấp nghiệp vụ Ngân hàng TP.HCM độc lập.',
        hist_4_title: 'Thành lập Trung tâm Đào tạo và NCKH Ngân hàng - Chi nhánh TPHCM',
        hist_4_desc: 'Quyết định số 112/TTg ngày 23/3/1993 của Thủ tướng Chính phủ thành lập Trung tâm Đào tạo và NCKH Ngân hàng trực thuộc NHNN, sáp nhập hai trường ngân hàng tại TP.HCM thành một chi nhánh.',
        hist_5_title: 'Học viện Ngân hàng - Phân viện TP. Hồ Chí Minh',
        hist_5_desc: 'Quyết định số 30/1998/QĐ-TTg ngày 09/2/1998 của Thủ tướng Chính phủ tổ chức lại Trung tâm Đào tạo và NCKH Ngân hàng thành Học viện Ngân hàng trực thuộc NHNN, bao gồm Phân viện TP. Hồ Chí Minh.',
        hist_6_title: 'Thành lập Trường Đại học Ngân hàng TP. Hồ Chí Minh độc lập',
        hist_6_desc: 'Quyết định số 174/2003/QĐ-TTg ngày 20/8/2003 của Thủ tướng Chính phủ chính thức thành lập Trường Đại học Ngân hàng TP. Hồ Chí Minh độc lập trực thuộc Ngân hàng Nhà nước Việt Nam.',
        hist_7_title: 'Hoạt động theo mô hình quản trị đại học mới',
        hist_7_desc: 'Quyết định số 1068/QĐ-NHNN ngày 09/6/2020 của Thống đốc NHNN công nhận Hội đồng Trường nhiệm kỳ 2020 - 2025, bắt đầu hoạt động theo mô hình quản trị đại học Luật Giáo dục Đại học mới.',

        // Chatbot (HUBI)
        hubi_greeting: 'HUBI Xin Chào!',
        hubi_sub: 'Trợ lý xanh HUB sẵn sàng hỗ trợ bạn.',
        hubi_welcome_msg: 'Xin chào! Tôi là HUBI, trợ lý ảo về Phát triển Bền vững tại HUB. Bạn muốn tìm hiểu thông tin nào dưới đây?',
        opt_strategy: 'Chiến lược xanh là gì?',
        opt_join: 'Làm thế nào để sinh viên tham gia?',
        opt_canteen: 'Canteen xanh hoạt động ra sao?',
        opt_solar: 'Dự án Điện Mặt Trời Thủ Đức?',
        chatbot_placeholder: 'Nhập câu hỏi của bạn...',

        // Footer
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
        footer_connect: 'KẾT NỐI'
    },
    en: {
        about_title_seo: 'About HUB - Banking University of HCMC | Green & Digital Hub',
        back_to_home: 'Back to Home',
        about_hero_tag: 'ABOUT US',
        about_hero_title: 'Banking University of HCMC',
        about_hero_desc: '"Heightening Unique Brilliance" - HUB creates a holistic education ecosystem helping learners discover and elevate their unique brilliance, striving to be a multidisciplinary smart university in top 500 THE Impact Rankings.',
        
        tab_overview: 'Overview',
        tab_strategy: 'Strategy & Mission',
        tab_leadership: 'Leadership',
        tab_history: 'Milestones',
        
        // Tab 1: Overview
        overview_tag: 'HUB ECOSYSTEM OVERVIEW',
        overview_heading: 'Holistic & Innovative Learning Environment',
        overview_p1: 'Banking University of Ho Chi Minh City (HUB) was established in 1976. With a proud history of nearly 50 years, HUB stands as one of the leading centers for high-quality human resources training in banking, finance, economics, management, law, languages, and IT.',
        overview_p2: 'Under our Strategy up to 2030 and Vision 2045, HUB is transitioning rapidly into a multidisciplinary smart university. We commit to constructing a state-of-the-art learning ecosystem, integrating SDGs principles and digital operations to unleash young generations\' talents.',
        overview_stat_1: 'THE Impact Ranking globally for sustainability',
        overview_stat_2: 'Students & Postgraduates in all programs',
        overview_stat_3: 'Employment rate of bachelor graduates',
        overview_stat_4: 'Eco-Smart campuses, full digital transition',
        
        member_schools_subtitle: 'PROPOSED MEMBER UNITS OF HUB UNIVERSITY',
        member_schools_title: 'Strategic Direction of 03 Member Schools Model',
        
        school_1_title: 'HUB School of Finance & Banking',
        school_1_sub: 'HUB School of Finance & Banking',
        school_1_desc: 'Delivering professional education and high-impact research in finance, corporate finance, fintech, banking, insurance, and quantitative risk management.',
        
        school_2_title: 'HUB School of Economics, Law & Languages',
        school_2_sub: 'HUB School of Economics, Law & Languages',
        school_2_desc: 'Providing curricula in economics, business administration, economic law, and business languages, cultivating interdisciplinary international competencies.',
        
        school_3_title: 'HUB School of Digital Business & Technology',
        school_3_sub: 'HUB School of Digital Business & Technology',
        school_3_desc: 'Pioneering in computer science, business administration, data science, smart logistics, and school-wide entrepreneurial and innovation initiatives.',
        
        campus_section_subtitle: 'HUB GREEN & SMART CAMPUSES',
        campus_section_title: 'System of 03 HUB Training Campuses',
        campus_section_desc: 'A synchronized facility ecosystem supporting multidisciplinary training across 3 campuses (District 1 and Thu Duc City), integrated with sustainable development and modern digital transformation.',
        campus_map_title: 'Overall HUB Campuses Overview',
        campus_map_desc: 'A comprehensive view of the smart, green, and modern training campuses of HUB in Ho Chi Minh City, integrated with sustainable development and digital solutions.',
        building_sdg_square_title: 'SDGs Square - Lecture Hall A',
        building_sdg_square_desc: 'Modern green campus square in front of Lecture Hall A (Thu Duc Campus), specially designed with the central HUB logo shield surrounded by 17 pillars representing the 17 UN Sustainable Development Goals (SDGs).',
        building_hq_title: 'District 1 Campus',
        building_hq_desc: 'The administrative and training hub in District 1, highlighted by a unique 3D arc building model that symbolizes openness, international integration, and educational connections.',
        building_library_title: 'Central Library',
        building_library_desc: 'A modern learning commons with a circular glass dome structure, equipped with a smart digital library system, thousands of resources, and comfortable self-study zones.',
        building_hall_title: 'Grand Auditorium',
        building_hall_desc: 'A multi-purpose hall featuring a unique blue octagonal dome, hosting graduation ceremonies, international academic conferences, and large-scale cultural events.',
        building_lecture_title: 'Smart Classrooms',
        building_lecture_desc: 'State-of-the-art interactive classrooms equipped with multi-touch displays, digital podiums, and flexible mobile furniture to support collaborative learning.',
        building_dormitory_title: 'Student Dormitory',
        building_dormitory_desc: 'A modern and civilized residential complex providing comfortable, safe living spaces and study zones for thousands of HUB students at Thu Duc campus.',
        building_admin_title: 'Administration Building',
        building_admin_desc: 'The administrative and operational center of Thu Duc Campus 2, featuring modern architecture and professional workspaces to support management and students.',
        building_lecture_c_title: 'Lecture Hall Block C',
        building_lecture_c_desc: 'A modern lecture hall building with a unique curved façade, equipped with smart classrooms, large lecture theatres, and an outdoor volleyball court.',
        building_guesthouse_title: 'Lecturer Guesthouse',
        building_guesthouse_desc: 'A premium guesthouse featuring classical French architecture, providing a quiet, comfortable, and relaxing space for visiting lecturers and experts.',
        building_esport_title: 'E-Sports Arena',
        building_esport_desc: 'A state-of-the-art electronic sports arena equipped with high-end gaming PCs, specialized gaming chairs, and acoustic soundproofing for professional tournaments.',
        building_stateroom_title: 'State Room',
        building_stateroom_desc: 'A premium reception hall designed with warm and luxurious aesthetics, hosting international dignitaries, state guests, and high-level academic meetings.',
        building_ilovehub_title: 'Lecture Hall Block B Campus',
        building_ilovehub_desc: 'The lush green campus square in front of the modern Lecture Hall Block B, highlighted by the vibrant \'I [heart] HUB\' landmark - a popular spot for student photography and outdoor gatherings.',
        building_mblab_title: 'MB Bank Lab',
        building_mblab_desc: 'A simulated banking laboratory sponsored by MB Bank, featuring modular hexagonal desk setups and actual core banking software for hands-on practice.',
        building_mootcourt_title: 'Moot Court',
        building_mootcourt_desc: 'A professional simulated courtroom environment for Economic Law students to practice litigation skills, mock trials, and legal debates.',
        building_sports_arena_title: 'Multi-purpose Sports Arena',
        building_sports_arena_desc: 'A modern indoor sports and tournament facility equipped for basketball, volleyball, and badminton, complete with spectator stands for school tournaments.',
        building_pickleball_title: 'Pickleball & Tennis Courts',
        building_pickleball_desc: 'A modern outdoor sports complex featuring professional tennis courts and a vibrant HUB Pickleball play zone, promoting healthy and active physical education.',
        building_blockchain_title: 'Machine Learning & Blockchain Lab',
        building_blockchain_desc: 'An advanced research and practice laboratory for machine learning and blockchain technologies, equipped with high-performance workstations for algorithm development.',
        building_traditional_title: 'HUB Traditional Room',
        building_traditional_desc: 'A dedicated exhibition room showcasing HUB\'s nearly 50-year history of excellence, preserving historical artifacts and serving as an inspiring self-study space.',
        building_defense_gate_title: 'National Defense & Security Zone',
        building_defense_gate_desc: 'A specialized on-campus National Defense and Security Education center, featuring prominent directional signage and fully synchronized military theory lecture rooms.',
        building_defense_obstacle_title: 'Tactical Obstacle Course',
        building_defense_obstacle_desc: 'A field training area equipped with standard military obstacles including barbed-wire crawling lanes, trenches, and simulated target structures.',
        building_defense_grenade_title: 'Grenade Throwing Range',
        building_defense_grenade_desc: 'An outdoor grenade throwing range featuring precise technical distance markers for safe and structured infantry combat training classes.',

        // Tab 2: Strategy & Mission
        strat_phil_title: 'Educational Philosophy',
        strat_phil_desc: 'Liberal - Interdisciplinary - Experiential: Unlocking personal potentials, integrated digital multidisciplinary curricula, and growing through field experiences.',
        strat_val_title: 'Core Values',
        strat_val_desc: 'Holistic - Unique - Innovative: Placing human development at center, nurturing unique identity to reach the peak, and celebrating breakthrough innovations.',
        strat_mission_title: 'HUB Mission',
        strat_mission_desc: 'Providing high-quality human resources, conducting high-impact academic and social scientific research, serving the community, and nurturing breakthrough creativity in each unique individual.',
        strat_vision_title: 'HUB Vision',
        strat_vision_desc: 'Becoming a multidisciplinary smart university ranked in the top 500 globally for THE Impact Rankings by 2030, and reaching Asia\'s top academic reputation by 2045.',
        
        strat_doc_tag: 'OFFICIAL STRATEGIC DISCLOSURE',
        strat_doc_heading: 'Decision 709/QD-DHNH approving the 2030 Development Strategy',
        strat_doc_body_1: 'The Development Strategy of Banking University of HCMC up to 2030 and Vision 2045 (approved via Decision No. 709/QD-DHNH) marks a monumental transformation of the university.',
        strat_doc_body_2: 'The blueprint outlines 5 strategic breakthrough pillars: Innovative curriculum integrated with digital economics; Building a digital Smart Campus with active Green Initiatives; Investing in high-impact academic research; lean digitized management (E-Office); and accelerating sustainable community impacts.',
        strat_doc_badge: 'ENACTED POLICY',
        strat_doc_meta: 'Issued by: Board of Banking University of HCMC',
        strat_doc_item_1: 'Steering the smart multidisciplinary university model',
        strat_doc_item_2: 'Targeting world Top 500 THE Impact Rankings',
        strat_doc_item_3: 'Deeply embedding SDGs green economy training standards',

        // Tab 3: Leadership
        // Tab 3: Leadership
        leader_tag: 'BOARD OF MANAGEMENT',
        leader_heading: 'Visionary & Innovative Executive Team',
        leader_1_name: 'Prof. Dr. Doan Thanh Ha',
        leader_1_title: 'Chairman of the University Board',
        leader_1_desc: 'Secretary of the Party Committee, Chairman of the Board of Banking University of HCMC. Directing, steering and approving long-term development strategies and macro governance policies.',
        leader_2_name: 'Prof. Dr. Nguyen Duc Trung',
        leader_2_title: 'President / Rector',
        leader_2_desc: 'Deputy Secretary of the Party Committee, President. Responsible for overall operations management, academic programs, scientific research, international partnerships, and digitization policies.',
        leader_3_name: 'Assoc. Prof. Dr. Ha Thi Thieu Dao',
        leader_3_title: 'Vice President',
        leader_3_desc: 'Vice President of HUB. Supervising undergraduate programs, quality assurance, curriculum development, academic exchanges, and sustainable social impact projects.',
        leader_4_name: 'Dr. Nguyen Tran Phuc',
        leader_4_title: 'Vice President',
        leader_4_desc: 'Vice President of HUB. Supervising campus infrastructure assets, digital tech investments, smart eco-campus architecture, and corporate partnerships.',

        // Tab 4: History & Milestones
        hist_tag: 'UNSTOPPABLE JOURNEY OF GROWING',
        hist_heading: 'Historical Milestones of Banking University',
        hist_1_title: 'Establishment of Campus II and Central Banking Secondary School 3',
        hist_1_desc: 'On December 16, 1976, the Governor of SBV signed Decision No. 1229/NH-TCCB establishing Campus II of Banking Advanced Professional School and Central Banking Secondary School 3 in HCMC to train vocational and short-term banking officers.',
        hist_2_title: 'Official Launch of Undergraduate Banking Education',
        hist_2_desc: 'Decision No. 149/TTg dated May 8, 1980 of the Prime Minister permitted Campus II of Banking Advanced Professional School to offer undergraduate degree education in banking.',
        hist_3_title: 'Establishment of Banking Advanced Professional School in HCMC',
        hist_3_desc: 'Decision No. 169/NH-QD dated March 23, 1986 of the Governor of SBV established the independent Banking Advanced Professional School in HCMC.',
        hist_4_title: 'Erected as Banking Training and Scientific Research Center - HCMC Branch',
        hist_4_desc: 'Decision No. 112/TTg dated March 23, 1993 of the Prime Minister established the Banking Training and Scientific Research Center under SBV, merging HCMC banking institutions into a unified branch.',
        hist_5_title: 'Reorganized into HCMC Branch of Banking Academy',
        hist_5_desc: 'Decision No. 30/1998/QD-TTg dated February 9, 1998 of the Prime Minister reorganized the center into Banking Academy under SBV, including the HCMC Branch.',
        hist_6_title: 'Establishment of Banking University of Ho Chi Minh City as an Independent Institution',
        hist_6_desc: 'Decision No. 174/2003/QD-TTg dated August 20, 2003 of the Prime Minister established the Banking University of Ho Chi Minh City as an independent institution under the State Bank of Vietnam.',
        hist_7_title: 'Transitioning to the New University Governance Model',
        hist_7_desc: 'Decision No. 1068/QD-NHNN dated June 9, 2020 of the Governor of SBV confirmed the Board of Management for the 2020-2025 term, entering the era of operation under the amended Higher Education Law.',

        // Chatbot (HUBI)
        hubi_greeting: 'Hi from HUBI!',
        hubi_sub: 'HUB Green Assistant is online.',
        hubi_welcome_msg: 'Hello! I am HUBI, your virtual assistant on Sustainable Development at HUB. What would you like to explore today?',
        opt_strategy: 'What is the Green Strategy?',
        opt_join: 'How can students participate?',
        opt_canteen: 'How does Green Canteen work?',
        opt_solar: 'Thu Duc Rooftop Solar Project?',
        chatbot_placeholder: 'Type your question...',

        // Footer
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
        footer_connect: 'CONNECT'
    }
};

// Global subpage state
let currentLang = 'vi';

// Initialize language and theme on page load
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    initTabNavigation();
    initChatbot();
    initQd709Modal();
    initCampusSlider();
});

// Horizontal Campus Slider Navigation
function initCampusSlider() {
    const slider = document.querySelector('.campus-slider');
    const arrowLeft = document.querySelector('.arrow-left');
    const arrowRight = document.querySelector('.arrow-right');
    const wrapper = document.querySelector('.campus-slider-wrapper');

    if (!slider) return;

    // Scroll amount is one card width + gap
    const getScrollAmount = () => {
        const firstCard = slider.querySelector('.campus-slide-item');
        if (!firstCard) return 300;
        return firstCard.offsetWidth + 24; // 24px is 1.5rem gap
    };

    const updateArrows = () => {
        const scrollLeft = slider.scrollLeft;
        const maxScrollLeft = slider.scrollWidth - slider.clientWidth;
        
        if (arrowLeft) {
            if (scrollLeft <= 5) {
                arrowLeft.classList.add('disabled');
                arrowLeft.setAttribute('disabled', 'true');
            } else {
                arrowLeft.classList.remove('disabled');
                arrowLeft.removeAttribute('disabled');
            }
        }
        
        if (arrowRight) {
            if (scrollLeft >= maxScrollLeft - 5) {
                arrowRight.classList.add('disabled');
                arrowRight.setAttribute('disabled', 'true');
            } else {
                arrowRight.classList.remove('disabled');
                arrowRight.removeAttribute('disabled');
            }
        }

        // Toggle fade gradients
        if (wrapper) {
            if (scrollLeft <= 5) {
                wrapper.classList.add('at-start');
            } else {
                wrapper.classList.remove('at-start');
            }
            if (scrollLeft >= maxScrollLeft - 5) {
                wrapper.classList.add('at-end');
            } else {
                wrapper.classList.remove('at-end');
            }
        }
    };

    if (arrowLeft) {
        arrowLeft.addEventListener('click', () => {
            slider.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
        });
    }

    if (arrowRight) {
        arrowRight.addEventListener('click', () => {
            slider.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
        });
    }

    // Mouse Drag to Scroll
    let isDown = false;
    let startX;
    let scrollLeftStart;

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.classList.add('grabbing');
        slider.style.scrollBehavior = 'auto';
        startX = e.pageX - slider.offsetLeft;
        scrollLeftStart = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => {
        if (!isDown) return;
        isDown = false;
        slider.classList.remove('grabbing');
        slider.style.scrollBehavior = 'smooth';
    });

    slider.addEventListener('mouseup', () => {
        if (!isDown) return;
        isDown = false;
        slider.classList.remove('grabbing');
        slider.style.scrollBehavior = 'smooth';
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 1.5; // Scroll speed multiplier
        slider.scrollLeft = scrollLeftStart - walk;
    });

    // Prevent default browser dragging inside the slider (e.g. ghost images)
    slider.addEventListener('dragstart', (e) => {
        e.preventDefault();
    });

    slider.addEventListener('scroll', updateArrows);
    // Initial call and resize/load buffers
    updateArrows();
    window.addEventListener('resize', updateArrows);
    // Extra timeout to ensure DOM layout has rendered
    setTimeout(updateArrows, 300);
}

// Forced Default Light Theme (Dark mode toggle disabled)
function initTheme() {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('hub_sdg_theme', 'light');
}

function updateThemeIcon(theme) {
    // No-op since theme toggle is removed
}

// Language Logic
function initLanguage() {
    const storedLang = localStorage.getItem('hub_sdg_lang') || 'vi';
    setLanguage(storedLang);

    const langSwitchBtn = document.getElementById('lang-switch-btn');
    if (langSwitchBtn) {
        langSwitchBtn.addEventListener('click', () => {
            const newLang = currentLang === 'vi' ? 'en' : 'vi';
            setLanguage(newLang);
        });
    }
}

function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('hub_sdg_lang', lang);
    document.documentElement.lang = lang;

    // Translate all elements with data-i18n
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

    // Update language switch button text
    const langSwitchBtn = document.getElementById('lang-switch-btn');
    if (langSwitchBtn) {
        langSwitchBtn.textContent = currentLang === 'vi' ? 'EN' : 'VI';
    }

    // Update strategy document view if modal is active
    renderQd709Document();
}

// Tab Navigation Logic (VCB subpage style)
function initTabNavigation() {
    const tabButtons = document.querySelectorAll('.about-tab-btn');
    const tabPanels = document.querySelectorAll('.about-content-section');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            // Deactivate all buttons
            tabButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });

            // Activate current button
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            // Hide all tab panels
            tabPanels.forEach(panel => {
                panel.classList.remove('active');
            });

            // Show active tab panel with fade-in effect
            const activePanel = document.getElementById(`${targetTab}-section`);
            if (activePanel) {
                activePanel.classList.add('active');
            }
        });
    });
}

// Chatbot Mascot (HUBI) Logic
function initChatbot() {
    const chatbotMascotBtn = document.getElementById('chatbot-mascot-btn');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotCloseBtn = document.getElementById('chatbot-close-btn');
    const chatbotSendBtn = document.getElementById('chatbot-send-btn');
    const chatbotInput = document.getElementById('chatbot-input');

    if (chatbotMascotBtn && chatbotWindow) {
        // Toggle chatbot window
        chatbotMascotBtn.addEventListener('click', () => {
            chatbotWindow.classList.toggle('open');
        });

        // Close chatbot window
        if (chatbotCloseBtn) {
            chatbotCloseBtn.addEventListener('click', () => {
                chatbotWindow.classList.remove('open');
            });
        }

        // Send message triggers
        if (chatbotSendBtn && chatbotInput) {
            chatbotSendBtn.addEventListener('click', () => {
                handleUserMessage();
            });

            chatbotInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    handleUserMessage();
                }
            });
        }
    }
}

// Pre-defined replies database for chatbot
const chatbotReplies = {
    vi: {
        opt_strategy: 'Chiến lược phát triển 2030 của HUB định hướng xây dựng Đại học đa ngành, liên ngành thông minh, lồng ghép sâu rộng các sáng kiến Xanh học đường và Net-Zero, hướng tới lọt Top 500 thế giới THE Impact Rankings!',
        opt_join: 'Sinh viên có thể tham gia thông qua: 1. Đăng ký đề tài NCKH tài chính xanh; 2. Tham gia biệt đội HUB Green Mentoring túc trực hỗ trợ học tập; 3. Tham gia ngày hội trao đổi sách cũ và gom pin cũ định kỳ.',
        opt_canteen: 'Canteen xanh Thủ Đức áp dụng: 100% không sử dụng túi nilon và hộp xốp dùng 1 lần. Khuyến khích giảm 2,000đ cho sinh viên tự mang bình cá nhân đựng nước giải khát.',
        opt_solar: 'Dự án Điện mặt trời áp mái tại cơ sở Thủ Đức có quy mô 150kWp tự sản xuất điện sạch, giúp giảm phát thải rác CO2 tương đương trồng mới 1,200 cây xanh mỗi năm.',
        unknown: 'Cảm ơn bạn đã hỏi! Câu hỏi liên quan đến chiến lược Xanh & Số của HUB. Tôi sẽ ghi nhận để hoàn thiện tri thức trả lời tốt hơn nhé!'
    },
    en: {
        opt_strategy: 'HUB\'s 2030 strategy guides the building of a multidisciplinary smart university, deeply integrating school Green & Net-Zero initiatives, aiming to enter the world Top 500 of THE Impact Rankings!',
        opt_join: 'Students can participate by: 1. Registering for green finance scientific research; 2. Joining the HUB Green Mentoring squad for academic support; 3. Participating in book swap and battery recycling events.',
        opt_canteen: 'Thu Duc Green Canteen implements: 100% ban on single-use plastic bags and boxes. Offering a 2,000 VND discount for students bringing their own cups/flasks.',
        opt_solar: 'The rooftop solar project at Thu Duc campus has a capacity of 150kWp producing clean energy, abating CO2 equivalent to planting 1,200 new trees annually.',
        unknown: 'Thank you for asking! For specific questions regarding HUB Green & Smart strategies, I will save it to enrich my knowledge database!'
    }
};

// Global chat function for pre-defined option clicks
window.askHubi = function(optionKey) {
    const chatBody = document.getElementById('chatbot-body');
    if (!chatBody) return;

    // 1. Add user bubble matching the option text
    const optionText = translations[currentLang][optionKey] || optionKey;
    appendBubble('user', optionText);

    // 2. Add bot replying bubble after brief delay
    setTimeout(() => {
        const replyText = chatbotReplies[currentLang][optionKey] || chatbotReplies[currentLang]['unknown'];
        appendBubble('bot', replyText);
    }, 450);
};

// Handle free input text from chat window
function handleUserMessage() {
    const inputEl = document.getElementById('chatbot-input');
    const chatBody = document.getElementById('chatbot-body');
    if (!inputEl || !chatBody) return;

    const userText = inputEl.value.trim();
    if (!userText) return;

    // Append user bubble
    appendBubble('user', userText);
    inputEl.value = '';

    // Generate response bubble
    setTimeout(() => {
        let matchedKey = 'unknown';
        const lowerText = userText.toLowerCase();

        // Simple fuzzy keywords matching
        if (lowerText.includes('chiến lược') || lowerText.includes('strategy') || lowerText.includes('sứ mệnh') || lowerText.includes('tầm nhìn')) {
            matchedKey = 'opt_strategy';
        } else if (lowerText.includes('sinh viên') || lowerText.includes('student') || lowerText.includes('tham gia') || lowerText.includes('mentoring')) {
            matchedKey = 'opt_join';
        } else if (lowerText.includes('canteen') || lowerText.includes('ăn uống') || lowerText.includes('nhựa')) {
            matchedKey = 'opt_canteen';
        } else if (lowerText.includes('điện mặt trời') || lowerText.includes('solar') || lowerText.includes('năng lượng')) {
            matchedKey = 'opt_solar';
        }

        const replyText = chatbotReplies[currentLang][matchedKey];
        appendBubble('bot', replyText);
    }, 500);
}

// Utility function to append visual chat bubble
function appendBubble(sender, text) {
    const chatBody = document.getElementById('chatbot-body');
    if (!chatBody) return;

    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.textContent = text;

    chatBody.appendChild(bubble);

    // Scroll chat window to bottom
    chatBody.scrollTop = chatBody.scrollHeight;
}

// Quyết định 709/QĐ-ĐHNH Offline simulated A4 modal controller
function initQd709Modal() {
    const viewBtn = document.getElementById('view-qd709-btn');
    const modal = document.getElementById('qd709Modal');
    const closeModal = document.getElementById('closeQd709Modal');
    const printBtn = document.getElementById('printQd709Modal');

    if (viewBtn && modal) {
        viewBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('open');
            renderQd709Document();
        });
    }

    if (closeModal && modal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('open');
        });

        // Close modal when clicking outside viewport
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('open');
            }
        });
    }

    if (printBtn) {
        printBtn.addEventListener('click', () => {
            const paperContent = document.getElementById('qd709-paper-content');
            if (!paperContent) return;
            const printContent = paperContent.innerHTML;
            
            // Create a temporary hidden iframe for clean printing
            let iframe = document.getElementById('qd709-print-iframe');
            if (!iframe) {
                iframe = document.createElement('iframe');
                iframe.id = 'qd709-print-iframe';
                iframe.style.position = 'fixed';
                iframe.style.right = '0';
                iframe.style.bottom = '0';
                iframe.style.width = '0';
                iframe.style.height = '0';
                iframe.style.border = 'none';
                document.body.appendChild(iframe);
            }
            
            const doc = iframe.contentWindow.document;
            doc.open();
            doc.write('<html><head><title>Quyet dinh 709/QD-DHNH - Chien luoc phat trien HUB</title>');
            // Inject Bootstrap and Custom style.css
            doc.write('<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">');
            doc.write('<link rel="stylesheet" href="css/style.css?v=8">');
            doc.write('<style>');
            doc.write('body { background: white !important; color: #000 !important; padding: 40px !important; font-family: "Times New Roman", Times, serif; }');
            doc.write('.document-paper { box-shadow: none !important; border: none !important; padding: 0 !important; width: 100% !important; max-width: 100% !important; min-height: auto !important; }');
            doc.write('.official-seal { opacity: 1 !important; }');
            doc.write('</style>');
            doc.write('</head><body>');
            doc.write('<div class="document-paper">');
            doc.write(printContent);
            doc.write('</div>');
            doc.write('</body></html>');
            doc.close();
            
            // Wait for styles/images to load in iframe, then print
            setTimeout(() => {
                iframe.contentWindow.focus();
                iframe.contentWindow.print();
            }, 600);
        });
    }
}

function renderQd709Document() {
    const paper = document.getElementById('qd709-paper-content');
    if (!paper) return;

    if (currentLang === 'vi') {
        paper.innerHTML = `
            <div class="document-header-official">
                TRƯỜNG ĐẠI HỌC NGÂN HÀNG TP.HCM<br>HỘI ĐỒNG TRƯỜNG & BAN CHIẾN LƯỢC SDGs
            </div>
            <div class="d-flex justify-content-between small text-muted mb-3" style="font-family: Arial, sans-serif; font-size: 0.75rem; font-weight: 600;">
                <span>Số: 709/QĐ-ĐHNH</span>
                <span>TP. Hồ Chí Minh, ngày 24 tháng 03 năm 2026</span>
            </div>
            <div class="document-title-official">
                QUYẾT ĐỊNH<br>Về việc ban hành Chiến lược phát triển Trường Đại học Ngân hàng TP.HCM đến năm 2030 và tầm nhìn đến năm 2045
            </div>
            <div class="document-body-content" style="font-size: 0.88rem; text-align: justify; font-family: 'Times New Roman', Times, serif; color: #111;">
                <p style="text-align: center; font-weight: bold; margin-bottom: 1rem;">HỘI ĐỒNG TRƯỜNG ĐẠI HỌC NGÂN HÀNG TP. HỒ CHÍ MINH</p>
                <p><i>- Căn cứ Luật Giáo dục Đại học và Luật sửa đổi, bổ sung một số điều của Luật Giáo dục Đại học;<br>
                - Căn cứ Quyết định thành lập Trường Đại học Ngân hàng TP.HCM;<br>
                - Xét đề nghị của Hiệu trưởng và Ban soạn thảo Chiến lược phát triển HUB.</i></p>
                
                <p style="text-align: center; font-weight: bold; margin-top: 1.2rem; margin-bottom: 1rem;">QUYẾT ĐỊNH:</p>
                
                <p><b>Điều 1. Phê duyệt 5 Trụ cột Chiến lược đột phá đến năm 2030 của HUB:</b></p>
                <p>1. <b>Smart Governance (Quản trị số)</b>: Chuyển đổi số 100% quy trình làm việc (áp dụng E-Office), tối ưu hóa các thủ tục học đường tinh gọn và bảo đảm tính minh bạch cao.</p>
                <p>2. <b>Green Finance Education (Tiên phong giảng dạy)</b>: Lồng ghép tiêu chí phát triển bền vững SDGs vào giáo án, chính thức khai mở chuyên ngành đào tạo Tài chính Xanh.</p>
                <p>3. <b>Impact Research (Nghiên cứu vị xã hội)</b>: Thúc đẩy các công trình nghiên cứu khoa học bền vững, đề án Net-Zero, tài chính vi mô hỗ trợ xã hội.</p>
                <p>4. <b>Eco-Smart Campus (Trường học Xanh thông minh)</b>: Xây dựng khuôn viên 11ha không rác thải nhựa, phủ xanh 45%, vận hành trạm điện mặt trời áp mái 150kWp Thủ Đức.</p>
                <p>5. <b>Community Service (Phụng sự cộng đồng)</b>: Cam kết ngân sách an sinh học đường 5,2 tỷ/năm hỗ trợ sinh viên nghèo và thực hiện tín dụng học tập ưu đãi.</p>
                
                <p><b>Điều 2. Tầm nhìn chiến lược:</b> Đến năm 2030 trở thành đại học đa ngành, liên ngành thông minh, lọt Top 500 thế giới về tác động bền vững (THE Impact Rankings). Tầm nhìn 2045 đạt uy tín học thuật hàng đầu Châu Á về phát triển bền vững.</p>
                
                <p><b>Điều 3.</b> Quyết định này có hiệu lực kể từ ngày ký ban hành. Hội đồng trường, Ban giám hiệu và các đơn vị trực thuộc chịu trách nhiệm thi hành quyết định này./.</p>
            </div>
            <div class="signature-block" style="margin-top: 2.5rem;">
                <div class="signature-content">
                    <span class="signer-title" style="text-transform: uppercase; font-size: 0.82rem; font-weight: bold;">CHỦ TỊCH HỘI ĐỒNG TRƯỜNG</span>
                    <div style="height: 60px; position: relative; margin-top: 15px;">
                        <!-- Vector seal stamp styled overlapping signature -->
                        <div class="official-seal">
                            <span style="font-size: 0.42rem;">TRƯỜNG ĐẠI HỌC</span>
                            <div class="official-seal-center">NGÂN HÀNG</div>
                            <span style="font-size: 0.42rem;">TP. HỒ CHÍ MINH</span>
                        </div>
                    </div>
                    <span class="signer-name" style="font-size: 0.88rem; font-weight: bold; text-decoration: underline;">PGS.TS. Nguyễn Văn Sĩ</span>
                </div>
            </div>
        `;
    } else {
        paper.innerHTML = `
            <div class="document-header-official">
                BANKING UNIVERSITY OF HO CHI MINH CITY<br>BOARD OF TRUSTEES & SDGs STRATEGY BOARD
            </div>
            <div class="d-flex justify-content-between small text-muted mb-3" style="font-family: Arial, sans-serif; font-size: 0.75rem; font-weight: 600;">
                <span>No: 709/QD-DHNH</span>
                <span>Ho Chi Minh City, March 24, 2026</span>
            </div>
            <div class="document-title-official">
                DECISION<br>On promulgating the Development Strategy of Banking University of HCMC up to 2030 and Vision 2045
            </div>
            <div class="document-body-content" style="font-size: 0.88rem; text-align: justify; font-family: 'Times New Roman', Times, serif; color: #111;">
                <p style="text-align: center; font-weight: bold; margin-bottom: 1rem;">THE BOARD OF TRUSTEES OF BANKING UNIVERSITY OF HCMC</p>
                <p><i>- Pursuant to the Law on Higher Education and its amendment decrees;<br>
                - Pursuant to the Decision on establishing Banking University of HCMC;<br>
                - Considering the proposals of the President and the Draft Committee of HUB Strategy.</i></p>
                
                <p style="text-align: center; font-weight: bold; margin-top: 1.2rem; margin-bottom: 1rem;">DECIDES:</p>
                
                <p><b>Article 1. Approving the 5 Strategic Pillars of HUB Development to 2030:</b></p>
                <p>1. <b>Smart Governance</b>: 100% digitization of administrative procedures (E-Office deployment), optimizing lean school management with high transparency.</p>
                <p>2. <b>Green Finance Education</b>: Integrating SDGs indicators into curricula, and formally launching the Green Finance training specialization.</p>
                <p>3. <b>Impact Research</b>: Boosting academic works on circular economy, Net-Zero blueprints, and microfinance supporting local communities.</p>
                <p>4. <b>Eco-Smart Campus</b>: Creating a 11ha plastic-free green zone, 45% vegetation coverage, and operating a 150kWp Thu Duc campus solar grid.</p>
                <p>5. <b>Community Service</b>: Committing 5.2 Billion VND/yr scholarship fund supporting disadvantaged students and concessional loans.</p>
                
                <p><b>Article 2. Strategic Vision:</b> By 2030, becoming a smart, digitized multidisciplinary university ranked in the World Top 500 in THE Impact Rankings. By 2045, gaining Asia\'s top academic reputation in sustainable growth and innovation.</p>
                
                <p><b>Article 3.</b> This Decision takes effect from the signing date. Board of Trustees, Management Board, and all departments are responsible for implementation./.</p>
            </div>
            <div class="signature-block" style="margin-top: 2.5rem;">
                <div class="signature-content">
                    <span class="signer-title" style="text-transform: uppercase; font-size: 0.82rem; font-weight: bold;">CHAIRMAN OF THE BOARD</span>
                    <div style="height: 60px; position: relative; margin-top: 15px;">
                        <!-- Vector seal stamp styled overlapping signature -->
                        <div class="official-seal">
                            <span style="font-size: 0.42rem;">TRƯỜNG ĐẠI HỌC</span>
                            <div class="official-seal-center">NGÂN HÀNG</div>
                            <span style="font-size: 0.42rem;">TP. HỒ CHÍ MINH</span>
                        </div>
                    </div>
                    <span class="signer-name" style="font-size: 0.88rem; font-weight: bold; text-decoration: underline;">Assoc. Prof. Dr. Nguyen Van Sy</span>
                </div>
            </div>
        `;
    }
}
