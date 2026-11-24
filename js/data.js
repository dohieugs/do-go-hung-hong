/**
 * DỮ LIỆU CHÍNH THỨC WEBSITE ĐỒ GỖ HÙNG HỒNG
 * Làng nghề truyền thống Chuyên Mỹ – Phú Xuyên – Hà Nội
 */

window.HUNG_HONG_DATA = {
  brand: {
    name: "ĐỒ GỖ HÙNG HỒNG",
    tagline: "Nghệ Thuật Đồ Gỗ Chạm & Khảm Ốc Trai Truyền Thống",
    scope:
      "Sản xuất – Bán buôn, bán lẻ Đũa gỗ – Đồ gỗ chạm, khảm ốc, trai – Các mặt hàng quà tặng; Nhận đặt hàng theo yêu cầu.",
    localAffiliation:
      "Điểm du lịch làng nghề – Trung tâm thiết kế sáng tạo, giới thiệu, quảng bá và bán sản phẩm làng nghề truyền thống, sản phẩm OCOP xã Chuyên Mỹ (UBND xã Chuyên Mỹ – HTX Nông nghiệp Phú Chuyên).",
    taxId: "001179039831",
    email: "duagohunghong@gmail.com",
    phones: [
      { display: "0936 419 168", raw: "0936419168", zalo: "https://zalo.me/0936419168", label: "Hotline / Zalo chính" },
      { display: "0817 84 99 88", raw: "0817849988", zalo: "https://zalo.me/0817849988", label: "Hotline / Zalo phụ" }
    ],
    addresses: [
      {
        title: "Cơ sở 1 (Xưởng & Giao dịch)",
        detail: "Đường Nhà Văn Hóa Thôn Thượng – Chuyên Mỹ – Phú Xuyên – Hà Nội",
        mapQuery: "https://www.google.com/maps/search/?api=1&query=Thon+Thuong+Chuyen+My+Phu+Xuyen+Ha+Noi"
      },
      {
        title: "Cơ sở 2 (Không gian trưng bày làng nghề)",
        detail: "Khu trưng bày sản phẩm làng nghề Chuyên Mỹ (Thôn Trung) – Phú Xuyên – Hà Nội",
        mapQuery: "https://www.google.com/maps/search/?api=1&query=Khu+trung+bay+san+pham+lang+nghe+Chuyen+My+Phu+Xuyen+Ha+Noi"
      }
    ]
  },

  categories: [
    { id: "all", label: "Tất cả sản phẩm" },
    { id: "noi-that", label: "Nội thất" },
    { id: "tranh-trang-tri", label: "Tranh & Trang trí" },
    { id: "dua-go-qua-tang", label: "Đũa gỗ & Quà tặng" }
  ],

  products: [
    {
      id: "truong-ky-kham-oc",
      name: "Bộ bàn ghế Trường kỷ khảm ốc",
      category: "noi-that",
      categoryLabel: "Nội thất",
      badge: "Tác phẩm tiêu biểu",
      image: "assets/images/dai-dien-hung-hong.jpg",
      imageFileName: "dai-dien-hung-hong.jpg",
      shortDesc:
        "Bộ bàn ghế gỗ tự nhiên dáng cổ điển uy nghi, tựa lưng chạm lọng hoa văn truyền thống kết hợp khảm ốc trai tích cổ sinh động, lên ánh xà cừ ấm áp.",
      material: "Gỗ tự nhiên tuyển chọn (gỗ gụ / gỗ trắc theo yêu cầu), ốc xà cừ & trai tự nhiên",
      craftsmanship: "Chạm khắc thủ công kết hợp cưa lọng, cẩn ốc tỉa nét truyền thống Chuyên Mỹ",
      supplyMode: "Bán lẻ gia đình • Nhận đặt chế tác theo kích thước phòng khách / nhà thờ họ",
      highlights: [
        "Tựa ghế và mặt bàn cẩn cảnh đồng quê, sơn thủy hữu tình hài hòa cân xứng",
        "Mộng gỗ truyền thống chắc chắn, nước hoàn thiện giữ trọn vân gỗ trầm sang trọng",
        "Nhận đặt kích thước, số món và tích khảm theo không gian thực tế của gia chủ"
      ]
    },
    {
      id: "tu-che-kham-trai-ngu-phuc",
      name: "Tủ chè khảm trai ngũ phúc",
      category: "noi-that",
      categoryLabel: "Nội thất",
      badge: "Di sản phòng khách Việt",
      image: "assets/images/dai-dien-hung-hong.jpg",
      imageFileName: "dai-dien-hung-hong.jpg",
      shortDesc:
        "Tủ chè truyền thống hai cánh khảm trai tinh xảo, lèo tủ và bệ tủ chạm khảm họa tiết Ngũ Phúc – Mai Điểu mang ý nghĩa sum vầy, phúc lộc bền lâu.",
      material: "Gỗ gụ tự nhiên sấy kỹ chống cong vênh, trai & ốc ánh sắc tự nhiên",
      craftsmanship: "Đôi cánh khảm tích cổ sắc nét, bệ và lèo chạm lọng thủ công tinh tế",
      supplyMode: "Có mẫu trưng bày & Nhận đặt đóng mới theo yêu cầu",
      highlights: [
        "Đôi cánh tủ khảm ốc trai tạo chiều sâu ánh sắc đổi màu theo góc nhìn ánh sáng",
        "Thiết kế chuẩn mực để trưng bày đồ sứ cổ, đĩa khảm và ấm chén quý",
        "Phù hợp không gian nhà truyền thống, biệt thự Á Đông và phòng thờ gia tiên"
      ]
    },
    {
      id: "bo-tranh-tu-quy-kham-oc",
      name: "Bộ tranh Tứ quý Tùng – Cúc – Trúc – Mai khảm ốc",
      category: "tranh-trang-tri",
      categoryLabel: "Tranh & Trang trí",
      badge: "Tranh nghệ thuật bán chạy",
      image: "assets/images/dai-dien-hung-hong.jpg",
      imageFileName: "dai-dien-hung-hong.jpg",
      shortDesc:
        "Bộ 4 bức tranh dọc Tùng – Cúc – Trúc – Mai biểu trưng cho bốn mùa Xuân – Hạ – Thu – Đông thịnh vượng, từng cánh hoa và cành lá được cẩn ốc thanh thoát.",
      material: "Khung và ván gỗ tự nhiên nguyên tấm, ốc & trai tự nhiên tuyển màu",
      craftsmanship: "Cắt lọng mảnh xà cừ nhỏ, tỉa gân lá và chim hoa mềm mại như nét vẽ",
      supplyMode: "Bán buôn, bán lẻ • Nhận đặt khổ tranh theo diện tường",
      highlights: [
        "Bố cục 4 tấm cân đối kèm thơ đề khảm chữ thanh nhã, sang trọng",
        "Ánh ốc trai nổi bật trên nền gỗ sẫm, bền màu qua nhiều thế hệ",
        "Lựa chọn trang trọng cho phòng khách, phòng làm việc hoặc quà mừng tân gia"
      ]
    },
    {
      id: "luc-binh-kham-trai-co-lon",
      name: "Lục bình khảm trai cỡ lớn",
      category: "tranh-trang-tri",
      categoryLabel: "Tranh & Trang trí",
      badge: "Chế tác công phu",
      image: "assets/images/dai-dien-hung-hong.jpg",
      imageFileName: "dai-dien-hung-hong.jpg",
      shortDesc:
        "Đôi lục bình dáng cao bề thế, bề mặt cong được cẩn kín hoa văn cổ điển và tích cảnh truyền thống đòi hỏi tay nghề nghệ nhân dày dạn kinh nghiệm.",
      material: "Cốt gỗ / cốt sơn mài mỹ nghệ cao cấp kết hợp khảm trai, ốc đa sắc",
      craftsmanship: "Khảm ôm sát bề mặt cong phức tạp, mài nhẵn bóng mịn liền lạc",
      supplyMode: "Bán lẻ trưng bày & Nhận chế tác cặp lục bình theo chiều cao yêu cầu",
      highlights: [
        "Tạo điểm nhấn uy nghi cho đại sảnh, gian trưng bày hoặc phòng khách rộng",
        "Mật độ chi tiết khảm dày dặn, kết hợp hài hòa giữa viền vàng đồng và sắc xà cừ",
        "Đóng kiện gỗ chống sốc chuyên dụng khi vận chuyển đường xa toàn quốc"
      ]
    },
    {
      id: "dia-go-trung-bay-kham-tich-co",
      name: "Đĩa gỗ trưng bày khảm tích cổ",
      category: "tranh-trang-tri",
      categoryLabel: "Tranh & Trang trí",
      badge: "Quà biếu & Trưng bày",
      image: "assets/images/dai-dien-hung-hong.jpg",
      imageFileName: "dai-dien-hung-hong.jpg",
      shortDesc:
        "Đĩa gỗ dáng tròn và bầu dục đặt trên kệ chạm hoa văn, lòng đĩa cẩn ốc cảnh làng quê Việt Nam, vinh quy bái tổ hoặc sơn thủy hữu tình.",
      material: "Gỗ tự nhiên nguyên khối kèm chân đế chạm thủ công, khảm ốc trai",
      craftsmanship: "Tỉa nét cảnh vật thu nhỏ sống động, đường viền hoa dây thanh lịch",
      supplyMode: "Bán buôn số lượng lớn & Bán lẻ quà tặng văn hóa",
      highlights: [
        "Kích thước gọn gàng, dễ bài trí trên tủ chè, bàn làm việc, kệ sách hoặc quầy lễ tân",
        "Đi kèm chân đế gỗ chạm trổ vững chãi và hộp đựng lịch sự",
        "Nhận khảm chữ kỷ niệm, tên đơn vị cho sự kiện, hội nghị và đối tác"
      ]
    },
    {
      id: "hop-tra-trang-suc-kham-oc",
      name: "Hộp trà & Hộp trang sức khảm ốc",
      category: "dua-go-qua-tang",
      categoryLabel: "Đũa gỗ & Quà tặng",
      badge: "Quà tặng tinh xảo",
      image: "assets/images/dai-dien-hung-hong.jpg",
      imageFileName: "dai-dien-hung-hong.jpg",
      shortDesc:
        "Các mẫu hộp đựng trà, tráp gỗ, hộp trang sức và khay trà cẩn hoa văn cúc dây, hoa mai thanh nhã – món quà thủ công đậm hồn Việt.",
      material: "Gỗ tự nhiên mịn thớ, bản lề khóa đồng / nắp khít chuẩn xác, khảm ốc trai",
      craftsmanship: "Góc cạnh bo mượt, nắp và thân hộp cẩn họa tiết đối xứng tinh tế",
      supplyMode: "Bán buôn, bán lẻ • Nhận làm quà tặng doanh nghiệp & du lịch làng nghề",
      highlights: [
        "Giữ hương trà tốt, bên trong hoàn thiện sạch đẹp, an toàn khi sử dụng",
        "Đa dạng kiểu dáng: hũ trà tròn có nắp, hộp chữ nhật chân quỳ, khay trà đồng bộ",
        "Mức giá linh hoạt, phù hợp làm quà biếu dịp Lễ Tết và quà lưu niệm khách quốc tế"
      ]
    },
    {
      id: "bo-dua-go-my-nghe-qua-tang",
      name: "Bộ đũa gỗ mỹ nghệ & Quà tặng thủ công",
      category: "dua-go-qua-tang",
      categoryLabel: "Đũa gỗ & Quà tặng",
      badge: "Sản xuất chủ lực • Sỉ & Lẻ",
      image: "assets/images/bien-hieu-hung-hong.jpg",
      imageFileName: "bien-hieu-hung-hong.jpg",
      shortDesc:
        "Dòng sản phẩm mũi nhọn làm nên uy tín Đồ Gỗ Hùng Hồng: đũa gỗ tự nhiên gia công nhẵn mịn, đầu đũa khảm trai/ốc điểm xuyết trang nhã, đóng hộp quà sang trọng.",
      material: "Gỗ tự nhiên tuyển chọn an toàn thực phẩm, đầu đũa điểm khảm trai/ốc thủ công",
      craftsmanship: "Chuốt thẳng đều tay, đánh bóng tự nhiên không hóa chất độc hại, cầm đằm tay",
      supplyMode: "Sản xuất trực tiếp – Bán buôn số lượng lớn & Bán lẻ toàn quốc",
      highlights: [
        "Cung cấp nguồn hàng ổn định giá xưởng cho đại lý, nhà hàng, khách sạn và siêu thị quà tặng",
        "Đa dạng quy cách đóng hộp 5 đôi, 10 đôi kèm gác đũa gỗ khảm đồng bộ",
        "Nhận khắc tên, in logo thương hiệu làm quà tặng đối tác, quà Tết ý nghĩa"
      ]
    },
    {
      id: "hoanh-phi-cau-doi-kham-trai",
      name: "Hoành phi câu đối khảm trai",
      category: "noi-that",
      categoryLabel: "Nội thất",
      badge: "Không gian thờ tự trang nghiêm",
      image: "assets/images/cong-chao-festival.jpg",
      imageFileName: "cong-chao-festival.jpg",
      shortDesc:
        "Bộ hoành phi – cuốn thư – câu đối gỗ tự nhiên khảm trai ốc chữ Hán / chữ Việt thư pháp chuẩn mực, tôn thêm vẻ tôn nghiêm ấm cúng nơi gian thờ gia tiên.",
      material: "Gỗ gụ / gỗ dổi / gỗ hương tuyển chọn khô kiệt, ốc & trai sáng màu bền vững",
      craftsmanship: "Cẩn chữ thư pháp sắc sảo, viền Tứ Linh – Tứ Quý chạm khảm truyền thống",
      supplyMode: "Nhận chế tác theo đúng thước Lỗ Ban và nội dung chữ gia chủ yêu cầu",
      highlights: [
        "Tư vấn nội dung chữ hoành phi câu đối phù hợp truyền thống gia phong, từ đường, nhà thờ họ",
        "Mặt ván dày dặn, ghép mộng kỹ lưỡng thích nghi tốt với khí hậu miền Bắc",
        "Hỗ trợ vận chuyển và hướng dẫn treo lắp trang trọng, chuẩn phong tục"
      ]
    }
  ],

  gallery: [
    {
      src: "assets/images/dai-dien-hung-hong.jpg",
      fileName: "dai-dien-hung-hong.jpg",
      title: "Không gian trưng bày tác phẩm khảm ốc trai – Đồ Gỗ Hùng Hồng",
      caption:
        "Người đại diện Đồ Gỗ Hùng Hồng bên bộ bàn ghế trường kỷ, tủ chè, tranh tứ quý, đĩa gỗ, hộp trà và lục bình khảm ốc trai thủ công tinh xảo."
    },
    {
      src: "assets/images/bien-hieu-hung-hong.jpg",
      fileName: "bien-hieu-hung-hong.jpg",
      title: "Biển hiệu chính thức cơ sở Đồ Gỗ Hùng Hồng",
      caption:
        "Sản xuất – Bán buôn, bán lẻ Đũa gỗ – Đồ gỗ chạm, khảm ốc, trai và các mặt hàng quà tặng tại xã Chuyên Mỹ, Phú Xuyên, Hà Nội."
    },
    {
      src: "assets/images/diem-du-lich-lang-nghe.jpg",
      fileName: "diem-du-lich-lang-nghe.jpg",
      title: "Điểm du lịch làng nghề & Trung tâm sản phẩm OCOP xã Chuyên Mỹ",
      caption:
        "Trung tâm thiết kế sáng tạo, giới thiệu, quảng bá và bán sản phẩm làng nghề truyền thống, sản phẩm OCOP xã Chuyên Mỹ (UBND xã Chuyên Mỹ – HTX Nông nghiệp Phú Chuyên)."
    },
    {
      src: "assets/images/cong-chao-festival.jpg",
      fileName: "cong-chao-festival.jpg",
      title: "Cổng chào Điểm du lịch làng nghề truyền thống Chuyên Mỹ",
      caption:
        "Không gian đón tiếp du khách tham quan, kết nối văn hóa làng nghề khảm trai – chạm gỗ truyền thống xã Chuyên Mỹ, Phú Xuyên, Hà Nội."
    },
    {
      src: "assets/images/khong-gian-den-long.jpg",
      fileName: "khong-gian-den-long.jpg",
      title: "Không gian cảnh quan đèn lồng bên hồ khu trưng bày",
      caption:
        "Lối dạo ven hồ rợp bóng cây xanh và hàng đèn lồng truyền thống dẫn vào khu trưng bày sản phẩm làng nghề Chuyên Mỹ (Thôn Trung)."
    },
    {
      src: "assets/images/toan-canh-khu-trung-bay.jpg",
      fileName: "toan-canh-khu-trung-bay.jpg",
      title: "Toàn cảnh Khu trưng bày sản phẩm làng nghề Chuyên Mỹ",
      caption:
        "Khuôn viên rộng rãi, thuận tiện đón đoàn khách du lịch, thương nhân và quý khách hàng về tham quan, mua sắm và đặt hàng trực tiếp."
    }
  ],

  faqs: [
    {
      question: "Đồ Gỗ Hùng Hồng sử dụng những loại chất liệu gỗ nào trong chế tác?",
      answer:
        "Tùy theo từng dòng sản phẩm (nội thất phòng khách, đồ thờ, tranh trang trí hay đũa gỗ mỹ nghệ), xưởng tuyển chọn kỹ các dòng gỗ tự nhiên bền chắc, thớ mịn như gỗ gụ, gỗ trắc, gỗ hương, gỗ mun hoặc các loại gỗ tự nhiên chuyên dụng an toàn cho đũa ăn. Phôi gỗ đều được xử lý khô kỹ trước khi chạm khảm nhằm hạn chế tối đa cong vênh, nứt nẻ theo thời tiết."
    },
    {
      question: "Ốc xà cừ và trai khảm trên sản phẩm có bền màu theo thời gian không?",
      answer:
        "Nguyên liệu ốc và trai tự nhiên được nghệ nhân làng nghề Chuyên Mỹ tuyển lựa theo độ dày, độ phẳng và ánh sắc tự nhiên. Bản chất vỏ ốc xà cừ, vỏ trai là khoáng chất tự nhiên nên càng sử dụng, lau chùi nhẹ nhàng bằng khăn mềm khô hoặc ẩm vắt kỹ thì bề mặt càng bóng sáng, tuyệt đối không phai màu như các loại decal hay sơn vẽ nhân tạo."
    },
    {
      question: "Thời gian đặt chế tác riêng theo kích thước và mẫu yêu cầu mất bao lâu?",
      answer:
        "Với các mặt hàng có sẵn như đũa gỗ mỹ nghệ, hộp trà, đĩa khảm hoặc mẫu trưng bày tại cơ sở, quý khách có thể nhận hàng ngay. Với đơn đặt chế tác riêng (bộ trường kỷ, tủ chè, tranh khổ riêng, hoành phi câu đối hoặc đơn sỉ khắc logo quà tặng), thời gian hoàn thiện thông thường từ 7 đến 35 ngày tùy độ phức tạp của tích khảm và quy mô đơn hàng. Xưởng luôn gửi ảnh cập nhật từng công đoạn qua Zalo."
    },
    {
      question: "Xưởng có nhận vận chuyển đi các tỉnh xa trên toàn quốc không?",
      answer:
        "Có. Đồ Gỗ Hùng Hồng giao hàng bán buôn và bán lẻ trên toàn quốc. Đối với đũa gỗ, hộp quà, đĩa khảm và tranh nhỏ, sản phẩm được bọc xốp chống sốc nhiều lớp gửi chuyển phát tận nơi. Đối với nội thất lớn (trường kỷ, tủ chè, lục bình, hoành phi câu đối), xưởng đóng kiện bảo vệ góc cạnh và vận chuyển bằng xe tải chuyên dụng đảm bảo an toàn nguyên vẹn đến tận nhà quý khách."
    },
    {
      question: "Chính sách giá sỉ / bán buôn cho đại lý và quà tặng doanh nghiệp như thế nào?",
      answer:
        "Là cơ sở trực tiếp sản xuất tại xã Chuyên Mỹ (Mã số thuế: 001179039831), Đồ Gỗ Hùng Hồng có chính sách chiết khấu giá gốc tận xưởng cho đại lý đồ gỗ, cửa hàng quà tặng du lịch, nhà hàng – khách sạn đặt đũa gỗ số lượng lớn và cơ quan, doanh nghiệp đặt quà tặng thủ công, quà tặng OCOP. Quý khách vui lòng liên hệ trực tiếp Zalo 0936 419 168 hoặc 0817 84 99 88 để nhận bảng báo giá sỉ tốt nhất."
    }
  ]
};
