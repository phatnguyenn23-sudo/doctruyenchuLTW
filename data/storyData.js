// Dữ liệu đầy đủ của 12 truyện - CÓ HÌNH ẢNH
const storyData = {
    1: {
        title: "Khôn Ninh",
        author: "Thời Kính",
        category: "Ngôn Tình, Trọng Sinh",
        views: "15,000",
        description: "Hậu cung của hoàng đế, là hậu cung của ta. Triều đình của hoàng đế, là trường săn của ta. Kiếp trước, Khương Tuyết Ninh là Mary Sue tiêu chuẩn, vì bảo tọa hoàng hậu, thông đồng khắp nơi, khuấy đảo trời đất.",
        cover: "K",
        image: "images/id1.jpg",
        chapters: [
            { id: 1, title: "Chương 1: Nắng rạng tuyết tàn", date: "12/02/2026" },
            { id: 2, title: "Chương 2: Yến Lâm", date: "13/02/2026" },
            { id: 3, title: "Chương 3: Hồi phủ", date: "13/02/2026" },
            { id: 4, title: "Chương 4: Cô nương không có bệnh", date: "14/02/2026" },
            { id: 5, title: "Chương 5: Tạ Nguy", date: "14/02/2026" },
            { id: 6, title: "Chương 6: Tâm ý của thiếu niên đó", date: "15/02/2026" },
            { id: 7, title: "Chương 7: Cuộc hội ngộ bốn năm trước", date: "16/02/2026" },
            { id: 8, title: "Chương 8: Mộc phù dung", date: "17/02/2026" },
            { id: 9, title: "Chương 9: Thiếp mời từ Vưu phủ", date: "18/02/2026" },
            { id: 10, title: "Chương 10: Vưu Phương Ngâm", date: "19/02/2026" },
            { id: 11, title: "Chương 11: Nghịch lân", date: "20/02/2026" },
            { id: 12, title: "Chương 12: Chọn lựa", date: "21/02/2026" },
            { id: 13, title: "Chương 13: Chỉ điểm", date: "22/02/2026" },
            { id: 14, title: "Chương 14: Thẩm Chỉ Y", date: "23/02/2026" },
            { id: 15, title: "Chương 15: Chu Dần Chi", date: "Hôm nay" }
        ]
    },
    2: {
        title: "Thần Đạo Đan Tôn",
        author: "Cô Đơn Địa Phi",
        category: "Tiên Hiệp",
        views: "12,000",
        description: "Lăng Hàn - Một Đan Đế đại danh đỉnh định mang trong thân mình tuyệt thế công pháp vì truy cầu bước cuối, xé bỏ tấm màn thành thần nhưng thất bại đã phải bỏ mình. Thế nhưng, Lăng Hàn đã được trọng sinh.",
        cover: "T",
        image: "images/id2.jpg",
        chapters: [
            { id: 1, title: "Chương 1: Sống lại", date: "10/02/2026" },
            { id: 2, title: "Chương 2: Cường thế", date: "11/02/2026" },
            { id: 3, title: "Chương 3: Ngươi có bệnh, ta có thể trị", date: "12/02/2026" },
            { id: 4, title: "Chương 4: Mệnh lệnh thứ nhất", date: "13/02/2026" },
            { id: 5, title: "Chương 5: Đánh đau lão cẩu", date: "14/02/2026" },
            { id: 6, title: "Chương 6: Thiên Dược Các", date: "15/02/2026" },
            { id: 7, title: "Chương 7: Chư đại sư", date: "16/02/2026" },
            { id: 8, title: "Chương 8: Thuyết phục", date: "17/02/2026" },
            { id: 9, title: "Chương 9: Chỉ đạo tu luyện", date: "18/02/2026" },
            { id: 10, title: "Chương 10: Chữa trị linh căn", date: "19/02/2026" },
            { id: 11, title: "Chương 11: Luyện Thể tầng bốn!", date: "20/02/2026" },
            { id: 12, title: "Chương 12: Phụ thân trở về", date: "21/02/2026" },
            { id: 13, title: "Chương 13: Lăng Đông Hành tiếc nuối", date: "21/02/2026" },
            { id: 14, title: "Chương 14: Chấp niệm kiếp trước", date: "22/02/2026" },
            { id: 15, title: "Chương 15: Quỳ xuống", date: "22/02/2026" },
            { id: 16, title: "Chương 16: Bò đi ra ngoài!", date: "22/02/2026" },
            { id: 17, title: "Chương 17: Trình Hưởng đến", date: "23/02/2026" },
            { id: 18, title: "Chương 18: Cô Lang Huyết", date: "23/02/2026" },
            { id: 19, title: "Chương 19: Đạp ở dưới chân", date: "23/02/2026" },
            { id: 20, title: "Chương 20: Luyện đan", date: "Hôm nay" }
        ]
    },
    3: {
        title: "Xuyên Về Cổ Đại Làm Tiểu Cô Nương Lợi Hại",
        author: "Bất Bình An",
        category: "Ngôn Tình, Xuyên Không",
        views: "8,000",
        description: "Một câu chuyện làm giàu có tiết tấu hài hước, chậm rãi nhưng rất cuốn và chữa lành.",
        cover: "X",
        image: "images/id3.jpg",
        chapters: [
            { id: 1, title: "Chương 1", date: "15/02/2026" },
            { id: 2, title: "Chương 2", date: "16/02/2026" },
            { id: 3, title: "Chương 3", date: "17/02/2026" },
            { id: 4, title: "Chương 4", date: "18/02/2026" },
            { id: 5, title: "Chương 5", date: "19/02/2026" },
            { id: 6, title: "Chương 6", date: "20/02/2026" },
            { id: 7, title: "Chương 7", date: "21/02/2026" },
            { id: 8, title: "Chương 8", date: "21/02/2026" },
            { id: 9, title: "Chương 9", date: "22/02/2026" },
            { id: 10, title: "Chương 10", date: "22/02/2026" },
            { id: 11, title: "Chương 11", date: "23/02/2026" },
            { id: 12, title: "Chương 12", date: "23/02/2026" },
            { id: 13, title: "Chương 13", date: "Hôm nay" }
        ]
    },
    4: {
        title: "Đế Bá",
        author: "Yếm Bút Tiêu Sinh",
        category: "Tiên Hiệp",
        views: "10,000",
        description: "Hôm nay, Lý Thất Dạ tỉnh lại sau giấc ngủ, Thúy Trúc tu luyện thành thần linh, cá chép hóa thành Kim Long, tiểu cô nương trở thành Cửu Giới Nữ Đế.",
        cover: "Đ",
        image: "images/id4.jpg",
        chapters: [
            { id: 1, title: "Chương 1: Khai thiên", date: "16/02/2026" },
            { id: 2, title: "Chương 2: Thiên địa", date: "17/02/2026" },
            { id: 3, title: "Chương 3: Vạn pháp", date: "18/02/2026" },
            { id: 4, title: "Chương 4: Đế Bá", date: "19/02/2026" },
            { id: 5, title: "Chương 5: Cửu giới", date: "20/02/2026" },
            { id: 6, title: "Chương 6: Thiên kiều", date: "21/02/2026" },
            { id: 7, title: "Chương 7: Long tộc", date: "21/02/2026" },
            { id: 8, title: "Chương 8: Phượng hoàng", date: "22/02/2026" },
            { id: 9, title: "Chương 9: Thần linh", date: "22/02/2026" },
            { id: 10, title: "Chương 10: Tiên đế", date: "23/02/2026" },
            { id: 11, title: "Chương 11: Ma hoàng", date: "23/02/2026" },
            { id: 12, title: "Chương 12: Thế giới", date: "Hôm nay" }
        ]
    },
    5: {
        title: "Lưu Đày Thần Y Mang Theo Không Gian Chạy Nạn",
        author: "Khuyết Danh",
        category: "Ngôn Tình, Xuyên Không",
        views: "6,000",
        description: "Thân là một người quân y đặc chủng, cô không theo đuổi thần tượng, chỉ sùng bái anh hùng.",
        cover: "L",
        image: "images/id5.jpg",
        chapters: Array.from({length: 19}, (_, i) => ({
            id: i + 1,
            title: `Chương ${i + 1}`,
            date: i >= 17 ? (i === 18 ? "Hôm nay" : "Hôm qua") : `${12 + Math.floor(i/2)}/02/2026`
        }))
    },
    6: {
        title: "Cẩm Nang Sinh Tồn Của Kẻ Mê Ăn Ở Cổ Đại",
        author: "Khả Nhạc Khương Thang",
        category: "Trọng Sinh, Ngôn Tình",
        views: "14,000",
        description: "Khương Thư Yểu sau khi xuyên không trở thành một tiểu thư ác độc không được lòng người.",
        cover: "C",
        image: "images/id6.jpg",
        chapters: Array.from({length: 19}, (_, i) => ({
            id: i + 1,
            title: `Chương ${i + 1}`,
            date: i >= 18 ? "Hôm nay" : (i >= 17 ? "Hôm qua" : `${11 + Math.floor(i/2)}/02/2026`)
        }))
    },
    7: {
        title: "Tiên Nghịch",
        author: "Nhĩ Căn",
        category: "Tiên Hiệp, Kiếm Hiệp",
        views: "9,000",
        description: "Câu chuyện kể về Vương Lâm - một thiếu niên bình thường, may mắn được gia nhập vào một môn phái tu tiên.",
        cover: "T",
        image: "images/id7.jpg",
        chapters: Array.from({length: 11}, (_, i) => ({
            id: i + 1,
            title: `Chương ${i + 1}`,
            date: i === 10 ? "Hôm nay" : `${17 + i}/02/2026`
        }))
    },
    8: {
        title: "Mẹ Kế Ở Cổ Đại Làm Cá Mặn",
        author: "Minh Chi",
        category: "Ngôn Tình, Xuyên Không, Trọng Sinh",
        views: "11,000",
        description: "Ôn Diệp kiếp trước khó khăn lắm mới đấu tranh đến vị trí tổng giám của công ty.",
        cover: "M",
        image: "images/id8.jpg",
        chapters: Array.from({length: 20}, (_, i) => ({
            id: i + 1,
            title: `Chương ${i + 1}`,
            date: i === 19 ? "Hôm nay" : (i === 18 ? "Hôm qua" : `${11 + Math.floor(i/2)}/02/2026`)
        }))
    },
    9: {
        title: "Thế Giới Hoàn Mỹ",
        author: "Thần Đông",
        category: "Tiên Hiệp, Kiếm Hiệp",
        views: "7,500",
        description: "Một hạt bụi có thể lấp biển, một cọng cỏ chém hết mặt trời mặt trăng và ngôi sao.",
        cover: "T",
        image: "images/id9.jpg",
        chapters: Array.from({length: 17}, (_, i) => ({
            id: i + 1,
            title: `Chương ${i + 1}`,
            date: i === 16 ? "Hôm nay" : (i === 15 ? "Hôm qua" : `${14 + Math.floor(i/2)}/02/2026`)
        }))
    },
    10: {
        title: "Xuyên Thành Nữ Chính Làm Nông",
        author: "Thụ Thượng Đích Hàm Ngư Bính Càn",
        category: "Xuyên Không, Ngôn Tình",
        views: "13,000",
        description: "Chân Nguyệt, một cô gái từ thời hiện đại bị cuốn vào một thế giới cổ đại.",
        cover: "X",
        image: "images/id10.jpg",
        chapters: Array.from({length: 20}, (_, i) => ({
            id: i + 1,
            title: `Chương ${i + 1}`,
            date: `${10 + Math.floor(i/2)}/02/2026`
        }))
    },
    11: {
        title: "Ta Dựa Vào Y Thuật Tung Hoành Tu Tiên Giới",
        author: "Bạc Hà Miêu",
        category: "Xuyên Không, Tiên Hiệp, Ngôn Tình",
        views: "8,500",
        description: "Từ một bác sĩ phẫu thuật thiên tài xuyên thành phế vật của tu tiên giới.",
        cover: "T",
        image: "images/id11.jpg",
        chapters: Array.from({length: 16}, (_, i) => ({
            id: i + 1,
            title: `Chương ${i + 1}`,
            date: i === 15 ? "Hôm nay" : (i === 14 ? "Hôm qua" : `${16 + Math.floor(i/2)}/02/2026`)
        }))
    },
    12: {
        title: "Nhất Niệm Vĩnh Hằng",
        author: "Nhĩ Căn",
        category: "Tiên Hiệp",
        views: "9,500",
        description: "Nhất niệm thành biển cả, nhất niệm hóa nương dâu. Nhất niệm trảm nghìn Ma, nhất niệm giết vạn Tiên.",
        cover: "N",
        image: "images/id12.jpg",
        chapters: Array.from({length: 17}, (_, i) => ({
            id: i + 1,
            title: `Chương ${i + 1}`,
            date: i === 16 ? "Hôm nay" : (i === 15 ? "Hôm qua" : `${15 + Math.floor(i/2)}/02/2026`)
        }))
    }
};