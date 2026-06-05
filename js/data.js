// Database cho 17 Mục tiêu Phát triển Bền vững (SDGs) tại HUB
const sdgData = {
    1: {
        color: '#E5243B',
        icon: '1',
        titleVi: 'Xóa nghèo',
        titleEn: 'No Poverty',
        descVi: 'Xóa nghèo dưới mọi hình thức, đảm bảo an sinh xã hội cho sinh viên khó khăn và phổ cập tài chính toàn diện.',
        descEn: 'End poverty in all its forms, support disadvantaged students, and promote comprehensive financial inclusion.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Nghiên cứu về vai trò của Tài chính vi mô trong việc giảm nghèo bền vững tại Việt Nam.', en: 'Research on the role of Microfinance in sustainable poverty reduction in Vietnam.' },
                { vi: 'Đánh giá tác động của Tín dụng chính sách xã hội đối với các hộ nghèo vùng đồng bào dân tộc.', en: 'Impact assessment of social policy credit on poor ethnic minority households.' }
            ],
            'Giảng dạy': [
                { vi: 'Tích hợp học phần "Kinh tế công cộng và An sinh xã hội" vào chuyên ngành Kinh tế học.', en: 'Integrating "Public Economics and Social Security" course into Economics major.' },
                { vi: 'Môn học "Tài chính toàn diện" trang bị kỹ năng tài chính cơ bản chống bẫy tín dụng đen.', en: '"Financial Inclusion" course equipping students with financial skills to prevent illegal credit traps.' }
            ],
            'Quản trị': [
                { vi: 'Quỹ học bổng HUB hỗ trợ học phí hơn 5 tỷ đồng mỗi năm cho sinh viên nghèo vượt khó.', en: 'HUB scholarship fund supporting tuition fees with over 5 billion VND annually for poor students.' },
                { vi: 'Chính sách miễn giảm học phí và gia hạn đóng học phí linh hoạt cho sinh viên vùng thiên tai.', en: 'Flexible tuition waiver and deferral policies for students from natural disaster areas.' }
            ],
            'Cộng đồng': [
                { vi: 'Chiến dịch Mùa hè xanh: Khảo sát và hỗ trợ người dân thủ tục vay vốn ưu đãi phát triển kinh tế.', en: 'Green Summer Campaign: Surveying and assisting locals with preferential economic development loan procedures.' },
                { vi: 'Phối hợp với Ngân hàng Chính sách xã hội tổ chức tập huấn kỹ năng quản lý tài chính cho bà con vùng khó khăn.', en: 'Cooperating with the Social Policy Bank to organize financial management skills training for people in difficult areas.' }
            ]
        }
    },
    2: {
        color: '#DDA63A',
        icon: '2',
        titleVi: 'Xóa đói',
        titleEn: 'Zero Hunger',
        descVi: 'Đảm bảo an ninh lương thực, cải thiện dinh dưỡng và thúc đẩy nông nghiệp bền vững, tài trợ canteen xanh.',
        descEn: 'Ensure food security, improve nutrition, and promote sustainable campus dining options.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Đề tài khoa học: Ứng dụng chuỗi cung ứng Blockchain cho nông nghiệp công nghệ cao tại ĐBSCL.', en: 'Scientific topic: Applying Blockchain supply chain for high-tech agriculture in the Mekong Delta.' },
                { vi: 'Nghiên cứu giải pháp bảo hiểm nông nghiệp chỉ số thời tiết hỗ trợ người nông dân.', en: 'Research on weather index-based agricultural insurance solutions supporting farmers.' }
            ],
            'Giảng dạy': [
                { vi: 'Chuyên đề "Quản trị chuỗi cung ứng nông sản xuất khẩu" trong ngành Kinh doanh quốc tế.', en: 'Seminar on "Agricultural Export Supply Chain Management" in International Business major.' },
                { vi: 'Bài học thực tiễn về "Kinh tế nông nghiệp bền vững" tích hợp trong môn học Kinh tế vĩ mô.', en: 'Practical lessons on "Sustainable Agricultural Economics" integrated in Macroeconomics course.' }
            ],
            'Quản trị': [
                { vi: 'Canteen HUB đạt chuẩn vệ sinh an toàn thực phẩm 100%, có chính sách giá bình ổn hỗ trợ sinh viên.', en: 'HUB canteens achieve 100% food safety standards, with price stabilization policies to support students.' },
                { vi: 'Đảm bảo phân tách rác thực phẩm và chuyển giao cho đơn vị tái chế làm phân hữu cơ.', en: 'Ensure food waste segregation and transfer to organic composting recycling units.' }
            ],
            'Cộng đồng': [
                { vi: 'Hoạt động "Gian hàng 0 đồng" và chương trình "Bữa ăn ấm lòng" hỗ trợ hàng ngàn suất ăn miễn phí.', en: '"0-VND Stall" activity and "Warming Meal" program supporting thousands of free meals.' },
                { vi: 'Chiến dịch chống lãng phí thực phẩm "Save Food, Save Life" phát động tại khu nội trú sinh viên.', en: '"Save Food, Save Life" anti-food waste campaign launched at student dormitories.' }
            ]
        }
    },
    3: {
        color: '#4C9F38',
        icon: '3',
        titleVi: 'Sức khỏe và Hạnh phúc',
        titleEn: 'Good Health and Well-being',
        descVi: 'Đảm bảo cuộc sống khỏe mạnh và nâng cao phúc lợi cho toàn thể cán bộ, giảng viên và sinh viên HUB.',
        descEn: 'Ensure healthy lives and promote well-being for all HUB staff, lecturers, and students.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Nghiên cứu tác động của áp lực học tập và các giải pháp chăm sóc sức khỏe tinh thần trực tuyến cho sinh viên.', en: 'Research on academic pressure impacts and online mental health care solutions for students.' },
                { vi: 'Khảo sát lối sống xanh, vận động thể chất ảnh hưởng tích cực đến kết quả học tập của người học.', en: 'Surveying green lifestyle and physical activities positively affecting learners\' academic results.' }
            ],
            'Giảng dạy': [
                { vi: 'Học phần Giáo dục thể chất đa dạng: Yoga, Bơi lội, Khiêu vũ thể thao, Cầu lông giúp sinh viên giảm stress.', en: 'Diverse Physical Education courses: Yoga, Swimming, Sports Dance, Badminton helping students relieve stress.' },
                { vi: 'Lồng ghép nội dung kỹ năng sống và tâm lý học đường vào chuỗi tuần sinh hoạt công dân đầu năm.', en: 'Integrating life skills and school psychology into the citizen activity week at the beginning of the year.' }
            ],
            'Quản trị': [
                { vi: 'Phòng y tế HUB trang bị đầy đủ thuốc men, thiết bị sơ cứu và có bác sĩ trực 24/7.', en: 'HUB health room fully equipped with medicines, first-aid kits, and doctors on duty 24/7.' },
                { vi: 'Chương trình khám sức khỏe định kỳ miễn phí và mua bảo hiểm y tế 100% cho viên chức và người lao động.', en: 'Free periodic health checkups and 100% health insurance sponsorship for staff and employees.' }
            ],
            'Cộng đồng': [
                { vi: 'Thành lập Trạm tham vấn tâm lý HUB - nơi sinh viên được chuyên gia lắng nghe và gỡ rối miễn phí.', en: 'Establishing HUB Psychological Counseling Station - where students get free support from experts.' },
                { vi: 'Ngày hội hiến máu nhân đạo thường niên thu hút hơn 1.000 lượt hiến máu cứu người mỗi năm.', en: 'Annual Humanitarian Blood Donation Day attracting over 1,000 donors every year.' }
            ]
        }
    },
    4: {
        color: '#C5192D',
        icon: '4',
        titleVi: 'Giáo dục chất lượng',
        titleEn: 'Quality Education',
        descVi: 'Đảm bảo chất lượng giáo dục toàn diện, công bằng, nâng cao cơ hội học tập suốt đời cho mọi đối tượng.',
        descEn: 'Ensure inclusive, equitable, and quality education, promoting lifelong learning opportunities for all.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Xây dựng mô hình ứng dụng Trí tuệ Nhân tạo (AI) nâng cao hiệu quả giảng dạy trực tuyến đại học.', en: 'Building an AI application model to enhance online teaching efficiency in higher education.' },
                { vi: 'Đánh giá tác động chất lượng đào tạo chuẩn AUN-QA đến khả năng hội nhập của sinh viên sau tốt nghiệp.', en: 'Evaluating AUN-QA training quality impact on the integration capability of graduates.' }
            ],
            'Giảng dạy': [
                { vi: '100% chương trình đào tạo chính quy được kiểm định chất lượng trong nước và khu vực (AUN-QA).', en: '100% of regular training programs accredited by national and regional standards (AUN-QA).' },
                { vi: 'Tiên phong mở chuyên ngành "Tài chính Xanh" và môn học "Đạo đức kinh doanh & Trách nhiệm xã hội".', en: 'Pioneering in opening "Green Finance" major and "Business Ethics & Social Responsibility" course.' }
            ],
            'Quản trị': [
                { vi: 'Số hóa thư viện với hơn 50.000 đầu sách điện tử, kết nối kho dữ liệu học thuật quốc tế.', en: 'Library digitization with over 50,000 e-books, connecting to international academic databases.' },
                { vi: 'Hệ thống E-learning hiện đại hỗ trợ lớp học thông minh và đánh giá năng lực người học tự động.', en: 'Modern E-learning system supporting smart classrooms and automated learner competency assessment.' }
            ],
            'Cộng đồng': [
                { vi: 'Tổ chức các khóa đào tạo ngắn hạn, bài giảng công chúng miễn phí về quản lý tài chính cá nhân.', en: 'Organizing free short-term training courses and public lectures on personal financial management.' },
                { vi: 'Dự án "Mang tri thức về vùng cao": Tặng sách vở, xây dựng tủ sách thông minh cho trẻ em nghèo.', en: '"Bring Knowledge to Highlands" project: Donating books, building smart bookshelves for poor kids.' }
            ]
        }
    },
    5: {
        color: '#FF3A21',
        icon: '5',
        titleVi: 'Bình đẳng giới',
        titleEn: 'Gender Equality',
        descVi: 'Thúc đẩy bình đẳng giới, nâng cao vị thế và quyền năng của nữ giới trong môi trường giáo dục và quản trị.',
        descEn: 'Promote gender equality, empower women and girls in education and administrative leadership.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Nghiên cứu vai trò của phụ nữ trong Ban kiểm soát và Hội đồng Quản trị các ngân hàng thương mại Việt Nam.', en: 'Research on the role of women in the Board of Directors and Supervisory Board of Vietnamese commercial banks.' },
                { vi: 'Khảo sát rào cản giới đối với cơ hội thăng tiến của giảng viên nữ trong khối ngành kinh tế.', en: 'Surveying gender barriers to career advancement opportunities of female lecturers in economics.' }
            ],
            'Giảng dạy': [
                { vi: 'Tích hợp nội dung Giới và Phát triển vào các chuyên đề nghiên cứu kinh tế - xã hội.', en: 'Integrating Gender and Development content into socio-economic research seminars.' },
                { vi: 'Tổ chức các buổi tọa đàm về kỹ năng lãnh đạo dành riêng cho nữ sinh viên ưu tú của HUB.', en: 'Organizing leadership skills workshops exclusively for outstanding female students at HUB.' }
            ],
            'Quản trị': [
                { vi: 'Tỷ lệ giảng viên, cán bộ nữ tại HUB đạt trên 55%, đảm nhiệm nhiều chức vụ quản lý chủ chốt.', en: 'The percentage of female lecturers and staff at HUB reaches over 55%, holding key management roles.' },
                { vi: 'Chính sách bảo đảm phúc lợi thai sản ưu việt, trang bị phòng vắt sữa riêng cho giảng viên nữ tại nơi làm việc.', en: 'Superior maternity welfare policies, equipping dedicated lactation rooms for female lecturers at work.' }
            ],
            'Cộng đồng': [
                { vi: 'Phối hợp với Hội Liên hiệp Phụ nữ tổ chức cuộc thi "Nữ khởi nghiệp sáng tạo" cấp khu vực.', en: 'Cooperating with the Women\'s Union to organize regional "Female Creative Entrepreneurship" competition.' },
                { vi: 'Tuyên truyền phòng chống quấy rối học đường và bạo lực giới qua các chiến dịch truyền thông sáng tạo.', en: 'Preventing school harassment and gender-based violence through creative communication campaigns.' }
            ]
        }
    },
    6: {
        color: '#26BDE2',
        icon: '6',
        titleVi: 'Nước sạch và Vệ sinh',
        titleEn: 'Clean Water and Sanitation',
        descVi: 'Đảm bảo sự sẵn có, quản lý bền vững tài nguyên nước sạch và vệ sinh học đường đạt chuẩn quốc tế.',
        descEn: 'Ensure availability and sustainable management of clean water and sanitation on campus.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Nghiên cứu giải pháp kinh tế tuần hoàn trong tái sử dụng nước xám tại cơ sở Thủ Đức.', en: 'Research on circular economy solutions in graywater reuse at Thu Duc campus.' },
                { vi: 'Đánh giá chất lượng nước ngầm quanh các khu công nghiệp lân cận và giải pháp đề xuất.', en: 'Evaluating groundwater quality around nearby industrial zones and proposing solutions.' }
            ],
            'Giảng dạy': [
                { vi: 'Giáo dục ý thức tiết kiệm tài nguyên nước qua các hoạt động nhóm môn học Kỹ năng mềm.', en: 'Educating on water resource saving consciousness through group activities in Soft Skills course.' },
                { vi: 'Thực hành ngoại khóa tìm hiểu quy trình quản lý chất thải lỏng công nghiệp.', en: 'Extra-curricular practice exploring industrial liquid waste management processes.' }
            ],
            'Quản trị': [
                { vi: 'Lắp đặt hệ thống 50 trụ nước sạch uống tại vòi miễn phí đạt chuẩn Pasteur tại tất cả hành lang giảng đường.', en: 'Installing 50 Pasteur-standard free drinking water fountains in all lecture hall corridors.' },
                { vi: 'Nâng cấp toàn bộ nhà vệ sinh thông minh, áp dụng vòi nước cảm biến tiết kiệm nước 30%.', en: 'Upgrading all toilets into smart restrooms, applying sensor faucets that save 30% of water.' }
            ],
            'Cộng đồng': [
                { vi: 'Chiến dịch "Làm sạch nguồn nước xanh" dọn dẹp các dòng kênh đen xung quanh khu vực trường đóng quân.', en: '"Clean Blue Water" campaign cleaning polluted canals around the university campus.' },
                { vi: 'Hỗ trợ lắp đặt hệ thống lọc nước phèn cho bà con nghèo tại địa bàn Mùa hè xanh.', en: 'Supporting the installation of water filtration systems for poor households in Green Summer campaign areas.' }
            ]
        }
    },
    7: {
        color: '#FCC30B',
        icon: '7',
        titleVi: 'Năng lượng sạch',
        titleEn: 'Affordable and Clean Energy',
        descVi: 'Tăng cường sử dụng năng lượng tái tạo, tiết kiệm điện năng và hướng tới trung hòa Carbon.',
        descEn: 'Promote clean energy usage, improve energy efficiency, and work towards Carbon neutrality.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Nghiên cứu mô hình tài chính xanh cho các dự án Điện mặt trời áp mái tại Việt Nam.', en: 'Research on green finance models for rooftop solar power projects in Vietnam.' },
                { vi: 'Giải pháp tối ưu hóa việc phân phối điện năng thông minh tại Eco-Smart Campus HUB.', en: 'Solutions for optimizing smart electricity distribution at HUB Eco-Smart Campus.' }
            ],
            'Giảng dạy': [
                { vi: 'Tích hợp chuyên đề "Kinh tế năng lượng và phát triển bền vững" vào khung đào tạo ngành Kinh tế.', en: 'Integrating "Energy Economics and Sustainable Development" seminar into Economics curriculum.' },
                { vi: 'Bài học thực hành: Thiết kế phương án tiết kiệm năng lượng cho doanh nghiệp sản xuất vừa và nhỏ.', en: 'Practical lesson: Designing energy-saving plans for small and medium manufacturing enterprises.' }
            ],
            'Quản trị': [
                { vi: 'Hệ thống pin mặt trời áp mái cung cấp hơn 30% lượng điện sạch phục vụ vận hành giảng đường.', en: 'Rooftop solar panel system providing over 30% of clean electricity for lecture hall operations.' },
                { vi: '100% bóng đèn hành lang và phòng học được chuyển sang đèn LED thông minh cảm biến chuyển động.', en: '100% of corridor and classroom lights converted to intelligent motion-sensor LEDs.' }
            ],
            'Cộng đồng': [
                { vi: 'Chiến dịch "Giờ Trái Đất HUB": Tuyên truyền tiết kiệm điện và tổ chức đêm nhạc Acoustic thắp nến.', en: '"HUB Earth Hour" campaign: Promoting electricity saving and organizing a candlelit Acoustic concert.' },
                { vi: 'Hỗ trợ lắp đặt hệ thống đèn năng lượng mặt trời công cộng cho các tuyến đường nông thôn khó khăn.', en: 'Supporting the installation of public solar streetlights for rural roads in difficult areas.' }
            ]
        }
    },
    8: {
        color: '#A21942',
        icon: '8',
        titleVi: 'Việc làm và Tăng trưởng',
        titleEn: 'Decent Work and Economic Growth',
        descVi: 'Thúc đẩy việc làm bền vững cho sinh viên tốt nghiệp, bảo vệ quyền lợi người lao động và kích cầu sáng tạo.',
        descEn: 'Promote sustainable employment for graduates, protect labor rights, and support innovation.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Nghiên cứu chất lượng việc làm của sinh viên khối ngành Tài chính - Ngân hàng trong kỷ nguyên số.', en: 'Research on employment quality of Finance - Banking graduates in the digital era.' },
                { vi: 'Đánh giá mối quan hệ giữa bảo vệ quyền lợi người lao động và sự phát triển bền vững của doanh nghiệp.', en: 'Evaluating relationship between protecting labor rights and sustainable business growth.' }
            ],
            'Giảng dạy': [
                { vi: 'Trang bị kỹ năng viết CV, phỏng vấn và các kỹ năng nghề nghiệp thực chiến trong môn học Khởi nghiệp.', en: 'Equipping with CV writing, interviewing, and practical career skills in Entrepreneurship course.' },
                { vi: 'Học phần "Luật Lao động" trang bị kiến thức tự bảo vệ quyền lợi hợp pháp cho sinh viên.', en: '"Labor Law" course equipping students with knowledge to protect their legal rights.' }
            ],
            'Quản trị': [
                { vi: 'Đảm bảo môi trường làm việc an toàn, bình đẳng, không phân biệt đối xử và trả lương công bằng cho giảng viên.', en: 'Ensuring a safe, equitable, non-discriminatory working environment and fair compensation for lecturers.' },
                { vi: 'Vườn ươm Khởi nghiệp HUB (HUB Startup Incubator) hỗ trợ tư vấn pháp lý và kết nối vốn đầu tư.', en: 'HUB Startup Incubator supporting legal advice and connecting venture capital.' }
            ],
            'Cộng đồng': [
                { vi: 'Ngày hội việc làm HUB Job Fair quy tụ hơn 100 doanh nghiệp uy tín, cung cấp hơn 5.000 cơ hội việc làm mỗi năm.', en: 'HUB Job Fair gathering over 100 reputable enterprises, offering over 5,000 jobs annually.' },
                { vi: 'Chương trình huấn luyện khởi nghiệp xanh cho thanh niên địa phương phát triển kinh tế bền vững.', en: 'Green entrepreneurship training program for local youth to develop sustainable economies.' }
            ]
        }
    },
    9: {
        color: '#FD6925',
        icon: '9',
        titleVi: 'Công nghiệp và Đổi mới',
        titleEn: 'Industry, Innovation and Infrastructure',
        descVi: 'Xây dựng hạ tầng số hiện đại, nâng cấp năng lực nghiên cứu ứng dụng công nghệ tài chính FinTech.',
        descEn: 'Build resilient infrastructure, promote inclusive innovation, and expand FinTech research.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Nghiên cứu ứng dụng Blockchain, AI và Big Data nâng cao hiệu quả thanh toán ngân hàng bán lẻ.', en: 'Research on Blockchain, AI, and Big Data applications to enhance retail banking payment efficiency.' },
                { vi: 'Báo cáo xu hướng chuyển đổi số của hệ thống ngân hàng thương mại Việt Nam.', en: 'Report on digital transformation trends in the Vietnamese commercial banking system.' }
            ],
            'Giảng dạy': [
                { vi: 'Mở chuyên ngành đào tạo Công nghệ tài chính (FinTech) đón đầu xu hướng chuyển đổi số toàn cầu.', en: 'Opening Financial Technology (FinTech) major to lead global digital transformation trends.' },
                { vi: 'Thực hành mô phỏng giao dịch chứng khoán, tiền tệ ngay tại phòng máy Lab hiện đại HUB.', en: 'Simulated stock and currency trading practices right at HUB\'s modern Lab room.' }
            ],
            'Quản trị': [
                { vi: 'Số hóa 100% quy trình hành chính (E-Office), ứng dụng chữ ký số giảm thiểu hoàn toàn giấy tờ.', en: 'Digitizing 100% administrative procedures (E-Office), applying digital signatures to eliminate paper.' },
                { vi: 'Nâng cấp phủ sóng Wifi tốc độ cao miễn phí tại toàn bộ 11ha Eco-Smart Campus phục vụ học tập.', en: 'Upgrading high-speed free Wifi coverage across all 11 hectares of Eco-Smart Campus for learning.' }
            ],
            'Cộng đồng': [
                { vi: 'Hợp tác chuyển giao giải pháp chuyển đổi số cho các doanh nghiệp vừa và nhỏ địa phương.', en: 'Cooperating in transferring digital transformation solutions to local SMEs.' },
                { vi: 'Tổ chức Cuộc thi "FinTech Challenge" toàn quốc tạo sân chơi công nghệ lớn cho sinh viên cả nước.', en: 'Organizing the national "FinTech Challenge" creating a major tech playground for students nationwide.' }
            ]
        }
    },
    10: {
        color: '#DD1367',
        icon: '10',
        titleVi: 'Giảm bất bình đẳng',
        titleEn: 'Reduced Inequality',
        descVi: 'Đảm bảo sự công bằng, hòa nhập giáo dục cho sinh viên khuyết tật, dân tộc thiểu số và có hoàn cảnh đặc biệt.',
        descEn: 'Ensure equality, educational inclusion for disabled, ethnic minority, and disadvantaged students.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Nghiên cứu giải pháp chính sách giảm chênh lệch phát triển kinh tế giữa vùng biên giới và nội địa.', en: 'Research on policy solutions to reduce economic development gaps between border and inland areas.' },
                { vi: 'Khảo sát tính bình đẳng trong tiếp cận dịch vụ ngân hàng trực tuyến của nhóm người yếu thế.', en: 'Surveying equity in online banking service access among vulnerable groups.' }
            ],
            'Giảng dạy': [
                { vi: 'Tổ chức các lớp học bổ trợ tiếng Anh miễn phí cho sinh viên vùng cao khó thích nghi học đại học.', en: 'Organizing free supplementary English classes for highland students struggling with university adaptation.' },
                { vi: 'Thiết lập nội dung đào tạo đa văn hóa, giáo dục tôn trọng sự khác biệt trong tuần công dân.', en: 'Establishing multicultural training content and education on respecting diversity during citizen week.' }
            ],
            'Quản trị': [
                { vi: 'Thiết kế cơ sở vật chất thân thiện: Có đường dốc xe lăn, nhà vệ sinh và chỗ đỗ xe ưu tiên người khuyết tật.', en: 'Designing friendly infrastructure: Wheelchair ramps, specialized restrooms, and priority parking for disabled people.' },
                { vi: 'Chính sách cộng điểm, xét học bổng ưu tiên cho con em đồng bào thiểu số nghèo.', en: 'Preferential scholarship policies and admission priority points for children of poor ethnic minorities.' }
            ],
            'Cộng đồng': [
                { vi: 'Quyên góp "Quỹ Tiếp sức đến trường": Tặng phương tiện đi lại, máy tính cho tân sinh viên khó khăn.', en: 'Donating to "School Support Fund": Providing transport means, computers for poor freshmen.' },
                { vi: 'Tổ chức lớp học tình thương dạy kỹ năng tài chính cho thanh thiếu niên tại các trung tâm bảo trợ xã hội.', en: 'Organizing charity classes teaching financial skills to youngsters at social protection centers.' }
            ]
        }
    },
    11: {
        color: '#FD9D24',
        icon: '11',
        titleVi: 'Đô thị bền vững',
        titleEn: 'Sustainable Cities and Communities',
        descVi: 'Xây dựng khuôn viên học đường an toàn, phủ xanh mảng thực vật, và thúc đẩy lối sống xanh kết nối cộng đồng.',
        descEn: 'Build safe, inclusive, resilient, and green campus communities for all.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Mô hình chuyển dịch đô thị thông minh tích hợp giải pháp tài chính xanh bền vững.', en: 'Smart urban transition models integrated with sustainable green finance solutions.' },
                { vi: 'Đánh giá năng lực hấp thụ khí nhà kính của mảng cây xanh tại khuôn viên 11ha HUB Thủ Đức.', en: 'Assessing greenhouse gas absorption capacity of vegetation at HUB 11ha Thu Duc campus.' }
            ],
            'Giảng dạy': [
                { vi: 'Lồng ghép khái niệm "Đô thị xanh" vào học phần Quy hoạch phát triển kinh tế vùng.', en: 'Integrating "Green Cities" concepts into Regional Economic Development Planning course.' },
                { vi: 'Dự án thực tế của sinh viên: Thiết kế sơ đồ phân khu chức năng xanh cho một khu dân cư sinh thái.', en: 'Students\' practical project: Designing green functional zoning plans for an eco-neighborhood.' }
            ],
            'Quản trị': [
                { vi: 'Tỷ lệ che phủ mảng xanh đạt trên 45% diện tích trường, có hệ thống thu gom lá khô ủ phân hữu cơ.', en: 'Green vegetation coverage reaches over 45% of school area, equipped with dry leaf organic composting system.' },
                { vi: 'Bố trí trạm xe đạp công cộng thông minh trước cổng trường, khuyến khích sinh viên di chuyển xanh.', en: 'Arranging smart public bike stations in front of school gates, encouraging green travel.' }
            ],
            'Cộng đồng': [
                { vi: 'Mở cửa thư viện thông minh và khuôn viên xanh HUB phục vụ nhu cầu tham quan học tập của học sinh phổ thông.', en: 'Opening smart library and green campus to local high school students for tours and study.' },
                { vi: 'Phối hợp với chính quyền đô thị tổ chức Ngày chủ nhật xanh làm sạch đường phố xung quanh cơ sở.', en: 'Cooperating with local authorities to organize Green Sunday cleaning streets around the campus.' }
            ]
        }
    },
    12: {
        color: '#BF8B2E',
        icon: '12',
        titleVi: 'Tiêu dùng có trách nhiệm',
        titleEn: 'Responsible Consumption and Production',
        descVi: 'Giảm thiểu rác thải nhựa dùng một lần, hướng tới mục tiêu Zero-waste và nâng cao ý thức tiêu dùng bền vững.',
        descEn: 'Ensure sustainable consumption and production patterns, aiming for Zero-waste.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Nghiên cứu hành vi tiêu dùng xanh của thế hệ Gen Z và các giải pháp thúc đẩy bền vững.', en: 'Research on Gen Z green consumption behaviors and solutions to drive sustainability.' },
                { vi: 'Đề tài khoa học về định mức chất thải rắn học đường và mô hình thu gom phân loại tối ưu.', en: 'Scientific topic on school solid waste quotas and optimal collection-sorting models.' }
            ],
            'Giảng dạy': [
                { vi: 'Học phần "Marketing bền vững" giảng dạy về trách nhiệm xã hội và chu kỳ sống của sản phẩm.', en: '"Sustainable Marketing" course teaching social responsibility and product life cycles.' },
                { vi: 'Tổ chức các buổi tranh biện về chủ đề thời trang nhanh vs thời trang bền vững.', en: 'Organizing debates on the topic of fast fashion vs sustainable fashion.' }
            ],
            'Quản trị': [
                { vi: 'Đình chỉ hoàn toàn việc sử dụng chai nhựa, ống hút nhựa một lần tại các hội nghị của HUB.', en: 'Completely suspending single-use plastic bottles and straws at HUB conferences.' },
                { vi: 'Hệ thống thùng phân loại rác thải 3 ngăn tự động gắn biển hướng dẫn chi tiết tại các tầng giảng đường.', en: 'Automated 3-compartment recycling bins with detailed signs on all lecture hall floors.' }
            ],
            'Cộng đồng': [
                { vi: 'Lắp đặt máy Ve Chai AI (Recycling Machine) đổi vỏ chai nhựa lấy điểm rèn luyện xanh.', en: 'Installing AI Recycling Machines that exchange plastic bottles for green youth points.' },
                { vi: 'Chiến dịch "HUB Nói Không Với Rác Nhựa" thu hút sự hưởng ứng cam kết của 100% cán bộ sinh viên.', en: '"HUB Says No To Plastic Waste" campaign attracting commitment from 100% of staff and students.' }
            ]
        }
    },
    13: {
        color: '#3F7E44',
        icon: '13',
        titleVi: 'Hành động về khí hậu',
        titleEn: 'Climate Action',
        descVi: 'Kiểm kê dấu chân Carbon học đường, tích cực trồng rừng ngập mặn ứng phó biến đổi khí hậu.',
        descEn: 'Take urgent action to combat climate change, track school carbon footprint, and plant trees.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Kiểm kê khí nhà kính và công bố báo cáo Dấu chân Carbon học đường định kỳ của HUB.', en: 'Greenhouse gas inventory and periodic publication of HUB\'s School Carbon Footprint report.' },
                { vi: 'Nghiên cứu tác động của biến đổi khí hậu đến rủi ro tín dụng tại hệ thống ngân hàng thương mại.', en: 'Research on climate change impacts on credit risks in commercial banking systems.' }
            ],
            'Giảng dạy': [
                { vi: 'Đào tạo kỹ năng đánh giá rủi ro phát triển bền vững (SDGs) trong quy trình thẩm định tín dụng ngân hàng.', en: 'Training on sustainable development (SDGs) risk assessment in bank credit appraisal procedures.' },
                { vi: 'Khóa học bổ trợ: Biến đổi khí hậu toàn cầu và trách nhiệm của thế hệ trẻ.', en: 'Supplementary course: Global climate change and youth responsibilities.' }
            ],
            'Quản trị': [
                { vi: 'Ban hành quy định "Tiết kiệm năng lượng tối ưu", tắt điện thiết bị khi không có người sử dụng.', en: 'Issuing "Optimal Energy Saving" regulations, turning off appliances when unoccupied.' },
                { vi: 'Tăng cường số hóa học liệu, hướng tới loại bỏ in ấn tài liệu giấy truyền thống.', en: 'Enhancing learning materials digitization, aiming to eliminate traditional paper printing.' }
            ],
            'Cộng đồng': [
                { vi: 'Chiến dịch "HUB Xanh hóa": Phối hợp trồng hơn 2.000 cây đước chắn sóng tại rừng ngập mặn Cần Giờ.', en: '"HUB Greening" campaign: Cooperating to plant over 2,000 mangrove trees at Can Gio Biosphere Reserve.' },
                { vi: 'Diễn đàn thường niên "Kinh tế tuần hoàn và Ứng phó biến đổi khí hậu" thu hút chuyên gia quốc tế.', en: 'Annual forum on "Circular Economy and Climate Action" attracting international experts.' }
            ]
        }
    },
    14: {
        color: '#0A97D9',
        icon: '14',
        titleVi: 'Tài nguyên nước',
        titleEn: 'Life Below Water',
        descVi: 'Tham gia các hoạt động bảo vệ hệ sinh thái sông, biển, giảm thiểu ô nhiễm rác thải nhựa đại dương.',
        descEn: 'Conserve and sustainably use the oceans, seas, and marine resources.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Nghiên cứu tác động kinh tế của ô nhiễm nhựa biển đến chuỗi giá trị ngành thủy sản Việt Nam.', en: 'Research on economic impacts of marine plastic pollution on Vietnam\'s fisheries value chain.' },
                { vi: 'Mô hình huy động tài chính xanh tài trợ cho các dự án bảo tồn san hô và đa dạng sinh học biển.', en: 'Green finance mobilization models funding coral reef and marine biodiversity conservation projects.' }
            ],
            'Giảng dạy': [
                { vi: 'Giảng dạy lý thuyết "Kinh tế tài nguyên và môi trường", chú trọng kinh tế biển xanh bền vững.', en: 'Teaching "Resource and Environmental Economics" theory, focusing on sustainable blue economy.' },
                { vi: 'Chuyên đề: Bảo vệ sinh cảnh biển Việt Nam qua lăng kính pháp luật quốc tế.', en: 'Seminar: Protecting Vietnamese marine habitats through international law perspective.' }
            ],
            'Quản trị': [
                { vi: 'Xây dựng quy trình xử lý nước thải sinh hoạt nghiêm ngặt đạt quy chuẩn Việt Nam trước khi xả thải.', en: 'Building strict domestic wastewater treatment processes meeting Vietnam standards before discharge.' },
                { vi: 'Cấm sử dụng hóa chất độc hại gây ô nhiễm nguồn nước ngầm trong chăm sóc cây xanh học đường.', en: 'Banning hazardous chemical usage that pollutes groundwater in campus landscape maintenance.' }
            ],
            'Cộng đồng': [
                { vi: 'Chiến dịch Mùa hè xanh mặt trận Côn Đảo: Tổ chức dọn rác bãi biển cứu hộ rùa biển đẻ trứng.', en: 'Green Summer Campaign Con Dao front: Organizing beach cleanup and sea turtle conservation support.' },
                { vi: 'Phát động cuộc thi thiết kế poster truyền thông bảo vệ nguồn nước sạch đại dương.', en: 'Launching poster design competition communicating ocean clean water protection.' }
            ]
        }
    },
    15: {
        color: '#56C02B',
        icon: '15',
        titleVi: 'Tài nguyên đất',
        titleEn: 'Life on Land',
        descVi: 'Bảo tồn đa dạng sinh học học đường, nói không với túi nilon bảo vệ đất, xây dựng vườn dược liệu xanh.',
        descEn: 'Protect, restore, and promote sustainable use of terrestrial ecosystems.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Đánh giá chất lượng đất tại khu vực trường và xây dựng mô hình cải tạo đất bạc màu tự nhiên.', en: 'Assessing soil quality at school areas and building natural degraded soil reclamation models.' },
                { vi: 'Nghiên cứu chuỗi liên kết giá trị cây dược liệu hữu cơ hỗ trợ đồng bào nghèo miền núi.', en: 'Research on organic herbal plants value chain supporting poor mountainous residents.' }
            ],
            'Giảng dạy': [
                { vi: 'Thực hành ngoại khóa trồng cây và chăm sóc hệ thực vật đa dạng ngay tại cơ sở Thủ Đức.', en: 'Extra-curricular practice planting and caring for diverse flora right at Thu Duc campus.' },
                { vi: 'Giảng dạy nội dung Đạo đức sinh học và trách nhiệm bảo tồn các loài động thực vật hoang dã.', en: 'Teaching Bioethics and responsibility in conserving wild fauna and flora.' }
            ],
            'Quản trị': [
                { vi: 'Xây dựng "Vườn cây HUB" hơn 100 loài, có biển tên gắn mã QR cung cấp thông tin sinh học.', en: 'Building "HUB Garden" with over 100 plant species, equipped with QR-code labels showing biological info.' },
                { vi: 'Chính sách quản lý hóa chất dùng trong phòng thí nghiệm hóa/sinh tuyệt đối an toàn với môi trường đất.', en: 'Strict chemical management policies in bio/chem labs ensuring absolute safety for terrestrial environment.' }
            ],
            'Cộng đồng': [
                { vi: 'Tổ chức ngày hội "Đổi rác nhựa lấy sen đá" kích thích tinh thần bảo vệ mảng xanh của sinh viên.', en: 'Organizing "Exchange Plastic Waste for Succulents" festival exciting students\' green caring spirit.' },
                { vi: 'Tham gia trồng rừng phòng hộ đầu nguồn tại các đợt phát động trồng cây của địa phương.', en: 'Participating in upstream protection forest planting at local tree-planting launches.' }
            ]
        }
    },
    16: {
        color: '#00689D',
        icon: '16',
        titleVi: 'Hòa bình và Công lý',
        titleEn: 'Peace and Justice Strong Institutions',
        descVi: 'Đảm bảo môi trường học đường liêm chính, tôn trọng pháp luật và thực thi dân chủ cơ sở minh bạch.',
        descEn: 'Promote peaceful and inclusive societies, maintain integrity and transparent governance.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Đề tài nghiên cứu cấp Bộ về khung pháp luật bảo vệ quyền lợi người tiêu dùng dịch vụ tài chính số.', en: 'Ministry-level research topic on legal framework protecting digital financial consumers.' },
                { vi: 'Nghiên cứu về liêm chính học thuật trong bối cảnh ứng dụng trí tuệ nhân tạo (AI) viết báo cáo khoa học.', en: 'Research on academic integrity in the context of AI application in scientific writing.' }
            ],
            'Giảng dạy': [
                { vi: 'Học phần bắt buộc "Pháp luật đại cương" và chuyên đề về Phòng chống tham nhũng, liêm chính.', en: 'Compulsory "General Law" course and seminars on Anti-corruption and Integrity.' },
                { vi: 'Sinh hoạt chuyên đề "Tôn trọng bản quyền tác giả và liêm chính học thuật" định kỳ.', en: 'Periodic seminar on "Respecting Copyrights and Academic Integrity".' }
            ],
            'Quản trị': [
                { vi: '100% văn bản quy chế, quy định học vụ được công khai minh bạch trên Cổng thông tin của trường.', en: '100% of academic regulations and rules transparently published on the university portal.' },
                { vi: 'Ban Thanh tra Nhân dân hoạt động độc lập, tiếp nhận và xử lý nhanh các ý kiến phản ánh.', en: 'People\'s Inspection Board operating independently, receiving and handling complaints quickly.' }
            ],
            'Cộng đồng': [
                { vi: 'Tổ chức các "Phiên tòa giả định" tuyên truyền pháp luật hình sự, ma túy học đường cho thanh niên.', en: 'Organizing "Mock Trials" communicating criminal and school drug laws to local youth.' },
                { vi: 'Định kỳ tổ chức Hội nghị đối thoại trực tiếp giữa Ban Giám hiệu và toàn thể sinh viên HUB.', en: 'Periodic direct dialogue conferences between the Board of Management and all HUB students.' }
            ]
        }
    },
    17: {
        color: '#19486A',
        icon: '17',
        titleVi: 'Quan hệ đối tác',
        titleEn: 'Partnerships to achieve the Goal',
        descVi: 'Thúc đẩy hợp tác quốc tế, liên kết doanh nghiệp và tham gia tích cực Mạng lưới đại học bền vững toàn cầu.',
        descEn: 'Strengthen the means of implementation and revitalize the global partnership.',
        evidence: {
            'Nghiên cứu': [
                { vi: 'Đồng tác giả các báo cáo khoa học quốc tế liên kết với các đại học lớn tại Úc, Anh, Mỹ.', en: 'Co-authoring international scientific reports in collaboration with major universities in Australia, UK, USA.' },
                { vi: 'Nghiên cứu cơ chế tài chính công tư hợp tác phát triển hạ tầng xanh đô thị Việt Nam.', en: 'Research on public-private partnership financial mechanisms for green urban development in Vietnam.' }
            ],
            'Giảng dạy': [
                { vi: 'Hợp tác liên kết đào tạo cử nhân quốc tế song bằng với các đại học đạt thứ hạng cao thế giới.', en: 'Cooperating in joint dual-degree international bachelor training with highly ranked global universities.' },
                { vi: 'Doanh nghiệp tham gia xây dựng và phản biện nội dung chương trình đào tạo thực tiễn nghề nghiệp.', en: 'Enterprises participating in co-designing and reviewing practical career training programs.' }
            ],
            'Quản trị': [
                { vi: 'Thành viên tích cực Mạng lưới các trường Đại học Xanh & Bền vững (Sustainable Universities).', en: 'Active member of the Green & Sustainable Universities Network.' },
                { vi: 'Ký kết hợp tác bền vững với hơn 50 Ngân hàng thương mại và tập đoàn tài chính đa quốc gia.', en: 'Signing sustainable partnership agreements with over 50 commercial banks and MNCs.' }
            ],
            'Cộng đồng': [
                { vi: 'Tổ chức diễn đàn học thuật liên kết "HUB Green & Digital Economic Forum" thường niên.', en: 'Organizing the joint academic forum "HUB Green & Digital Economic Forum" annually.' },
                { vi: 'Hợp tác chuyển giao giải pháp kỹ thuật, chia sẻ hạ tầng giáo dục số phục vụ các địa phương khó khăn.', en: 'Cooperating to transfer technical solutions and share digital education infrastructure to difficult regions.' }
            ]
        }
    }
};

// Xuất dữ liệu để sử dụng trong main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sdgData };
}
