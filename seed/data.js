// Dữ liệu minh họa: thương hiệu là giả định, giá đặt theo mặt bằng bán lẻ
// Mỗi sản phẩm: [tên, giá gốc (VND), % giảm, tồn kho, nổi bật, hình, màu, đặc điểm]
module.exports = [
  { title: "Điện thoại", key: "phone", products: [
    ["Nova X5 Pro 256GB", 18990000, 10, 24, 1, "phone", "#4f46e5", "Màn OLED 6,7 inch 120Hz|Ba camera, chính 50MP|Pin 5000mAh, sạc nhanh 67W"],
    ["Nova X5 128GB", 11990000, 8, 40, 0, "phone", "#0ea5e9", "Màn OLED 6,4 inch|Camera kép 50MP|Kháng nước IP67"],
    ["Nova Lite 3", 4990000, 15, 63, 0, "phone", "#10b981", "Màn 6,6 inch 90Hz|Pin 5000mAh|Hai SIM"],
    ["Nova Fold 2", 36990000, 5, 9, 1, "fold", "#334155", "Màn gập 7,6 inch|Đa nhiệm ba cửa sổ|Hỗ trợ bút cảm ứng"],
    ["Nova Mini 2", 9990000, 0, 18, 0, "phone", "#f43f5e", "Màn 5,4 inch gọn tay|Camera 48MP|Sạc không dây"],
    ["Nova Max 512GB", 27990000, 12, 15, 0, "phone", "#a855f7", "Màn 6,9 inch|Zoom quang 5x|Bộ nhớ 512GB"] ] },
  { title: "Laptop", key: "laptop", products: [
    ["Orion Air 13", 24990000, 7, 22, 1, "laptop", "#64748b", "Nặng 1,2kg|RAM 16GB, SSD 512GB|Pin đến 15 giờ"],
    ["Orion Pro 16", 45990000, 10, 8, 1, "laptop", "#1e293b", "Màn 16 inch 2,5K|RAM 32GB|Card đồ họa rời"],
    ["Orion Student 14", 12490000, 18, 35, 0, "laptop", "#0ea5e9", "Màn 14 inch Full HD|RAM 8GB, SSD 256GB|Bàn phím chống tràn"],
    ["Orion Game 15", 27990000, 15, 12, 0, "laptop", "#dc2626", "Màn 165Hz|Tản nhiệt hai quạt|Bàn phím RGB"],
    ["Orion Flex 14", 19990000, 0, 16, 0, "laptop", "#8b5cf6", "Xoay gập 360 độ|Màn cảm ứng|Kèm bút"],
    ["Orion Work 15", 17490000, 10, 27, 0, "laptop", "#0f766e", "Màn 15,6 inch|Cổng LAN và HDMI|Cảm biến vân tay"] ] },
  { title: "Máy tính bảng", key: "tablet", products: [
    ["Vela Tab 11", 8490000, 10, 31, 1, "tablet", "#6366f1", "Màn 11 inch 2K|Bốn loa|Pin 8000mAh"],
    ["Vela Tab Pro 13", 19990000, 8, 14, 0, "tablet", "#0f172a", "Màn OLED 13 inch|Hỗ trợ bút và bàn phím|RAM 12GB"],
    ["Vela Tab Kids", 3290000, 20, 50, 0, "tablet", "#f59e0b", "Vỏ chống va đập|Kiểm soát thời gian dùng|Màn 8 inch"],
    ["Vela Note 10", 7490000, 0, 20, 0, "tablet", "#14b8a6", "Kèm bút cảm ứng|Màn chống chói|Phù hợp ghi chép"],
    ["Vela Read 7", 2990000, 12, 44, 0, "tablet", "#78716c", "Màn 7 inch đọc sách|Pin vài tuần|Nhẹ 190g"] ] },
  { title: "Âm thanh", key: "audio", products: [
    ["Tai nghe Aster Over 700", 4990000, 15, 26, 1, "headphone", "#1e293b", "Chống ồn chủ động|Pin 40 giờ|Gập gọn"],
    ["Tai nghe Aster Buds 2", 1490000, 20, 80, 1, "earbuds", "#f43f5e", "Chống ồn|Pin 28 giờ kèm hộp|Kháng nước IPX4"],
    ["Loa Aster Go", 990000, 10, 55, 0, "speaker", "#0ea5e9", "Kháng nước IPX7|Pin 12 giờ|Ghép đôi stereo"],
    ["Loa thanh Aster Bar", 3990000, 0, 13, 0, "soundbar", "#334155", "Công suất 120W|HDMI ARC|Loa siêu trầm rời"],
    ["Micro Aster Cast", 1890000, 8, 19, 0, "mic", "#7c3aed", "Cổng USB-C|Nút tắt tiếng|Có giắc nghe trực tiếp"],
    ["Tai nghe Aster Kids", 450000, 0, 46, 0, "headphone", "#22c55e", "Giới hạn âm lượng|Đệm tai mềm|Dây tháo rời"] ] },
  { title: "Đồng hồ thông minh", key: "watch", products: [
    ["Lumi Watch S3", 5990000, 12, 29, 1, "watch", "#4f46e5", "Đo nhịp tim|GPS|Pin 7 ngày"],
    ["Lumi Watch Sport", 6990000, 10, 17, 0, "watch", "#ea580c", "Chống nước 5ATM|100 chế độ tập|GPS hai băng tần"],
    ["Lumi Band 5", 890000, 15, 120, 0, "band", "#10b981", "Theo dõi giấc ngủ|Pin 14 ngày|Màn AMOLED"],
    ["Lumi Watch Classic", 7490000, 0, 11, 0, "watchround", "#78350f", "Dây da|Mặt kính sapphire|Thanh toán không chạm"],
    ["Lumi Watch Kid", 1590000, 18, 33, 0, "watch", "#ec4899", "Gọi khẩn cấp|Định vị|Danh bạ giới hạn"] ] },
  { title: "Phụ kiện máy tính", key: "accessory", products: [
    ["Bàn phím cơ Koru K75", 1790000, 10, 47, 1, "keyboard", "#334155", "Layout 75%|Thay nóng switch|Kết nối ba chế độ"],
    ["Chuột Koru M2", 390000, 20, 90, 0, "mouse", "#6366f1", "Không dây|Nút bấm êm|Pin 6 tháng"],
    ["Màn hình Koru View 27", 5490000, 14, 21, 1, "monitor", "#0f172a", "27 inch 2K|100Hz|Chân đế chỉnh độ cao"],
    ["Webcam Koru Cam", 890000, 0, 38, 0, "webcam", "#475569", "1080p 60fps|Lấy nét tự động|Nắp che riêng tư"],
    ["Ổ cứng Koru SSD 1TB", 2290000, 16, 52, 0, "drive", "#b45309", "Đọc 1050MB/s|USB-C|Vỏ nhôm"],
    ["Hub Koru 7 trong 1", 790000, 10, 70, 0, "hub", "#64748b", "HDMI 4K|Sạc qua 100W|Khe thẻ SD"] ] },
  { title: "Nhà cửa và đời sống", key: "home", products: [
    ["Đèn bàn Mori Glow", 390000, 10, 64, 0, "lamp", "#f59e0b", "Ba màu ánh sáng|Cảm ứng chỉnh độ sáng|Cổng sạc USB"],
    ["Ghế công thái học Mori Sit", 3990000, 22, 10, 1, "chair", "#0f766e", "Tựa lưng lưới|Kê tay chỉnh được|Ngả 135 độ"],
    ["Bình giữ nhiệt Mori 750ml", 320000, 0, 150, 0, "bottle", "#2563eb", "Thép không gỉ|Giữ lạnh 24 giờ|Nắp chống rò"],
    ["Ấm siêu tốc Mori 1,7L", 450000, 15, 41, 0, "kettle", "#be123c", "Tự ngắt|Ruột inox|Đế xoay 360 độ"],
    ["Máy lọc không khí Mori Air", 2890000, 18, 23, 0, "purifier", "#06b6d4", "Lọc HEPA|Phòng 35m²|Chế độ ngủ"],
    ["Quạt bàn Mori Breeze", 290000, 0, 58, 0, "fan", "#84cc16", "Ba tốc độ|Chạy pin sạc|Xoay góc"] ] },
  { title: "Thời trang", key: "fashion", products: [
    ["Áo thun Rino Basic", 149000, 0, 200, 0, "tshirt", "#2563eb", "Cotton 100%|Form vừa|Nhiều size"],
    ["Áo hoodie Rino Cozy", 399000, 20, 75, 1, "hoodie", "#7c3aed", "Nỉ bông|Túi trước|Mũ hai lớp"],
    ["Balo Rino City 22L", 690000, 15, 48, 1, "backpack", "#0f766e", "Ngăn laptop 15,6 inch|Vải trượt nước|Cổng sạc ngoài"],
    ["Giày Rino Run", 890000, 25, 36, 0, "sneaker", "#ea580c", "Đế đệm êm|Thân lưới thoáng|Size 38 đến 44"],
    ["Mũ lưỡi trai Rino", 129000, 0, 130, 0, "cap", "#dc2626", "Khóa chỉnh sau|Vải kaki|Thêu logo nhỏ"],
    ["Túi tote Rino Canvas", 159000, 10, 95, 0, "tote", "#a16207", "Canvas dày|Có ngăn trong|Đựng vừa laptop 13 inch"] ] },
]
