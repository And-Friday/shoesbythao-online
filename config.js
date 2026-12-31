/**
 * CẤU HÌNH WEBSITE BÁN HÀNG - SHOESBYTHAO.ONLINE
 * Chỉnh sửa nhanh thông tin shop, link Google Sheet & mã Pixel tại đây.
 */
window.LADIPAGE_CONFIG = {
  // 1. Tên miền chính thức của bạn
  DOMAIN: "https://shoesbythao.online",

  // 2. Link Web App Google Apps Script để tự động đổ đơn hàng về Google Sheet
  // (Dán link https://script.google.com/macros/s/.../exec vào giữa 2 dấu nháy kép bên dưới)
  GOOGLE_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbwu2_gMpIoRRTh8osdpWuoVfM8JhGvbzyEXh9-gYn3AU994XJ9qxOzf-RW6WG7eSwYq/exec",

  // 3. Thông tin liên hệ Shop
  SHOP_NAME: "Đồ gia dụng xinh",
  ADDRESS: "Thành phố Vĩnh Yên, tỉnh Phú Thọ",
  HOTLINE: "0384760824",
  ZALO_URL: "https://zalo.me/0384760824",
  MESSENGER_URL: "https://zalo.me/0384760824", // Đổi sang https://m.me/TenFanpageCuaBan nếu muốn trỏ nút Messenger về Fanpage

  // 4. Cấu hình Quảng cáo (Tùy chọn - điền ID nếu chạy Ads để đo chuyển đổi Purchase tự động)
  FACEBOOK_PIXEL_ID: "", // Ví dụ: "123456789012345"
  TIKTOK_PIXEL_ID: "",   // Ví dụ: "CXXXXXXXXXXXXXXXXX"

  // 5. Cấu hình bộ đếm ngược Flash Sale (phút)
  COUNTDOWN_MINUTES: 720, // 12 tiếng (tự động duy trì ưu đãi cho khách mới)

  // 6. Hiệu ứng thông báo khách vừa đặt hàng (Góc trên bên trái)
  ENABLE_SALES_NOTIFY: true,
  NOTIFY_INTERVAL_MS: 9000,
  RECENT_ORDERS: [
    { name: "Chị Nguyễn Thu Trang (Hà Nội)", action: "Vừa đặt Combo 4 khay 299k Miễn ship", time: "Vừa xong" },
    { name: "Anh Trần Minh Tuấn (Phú Thọ)", action: "Vừa đặt Combo 2 khay đỏ - 159k", time: "2 phút trước" },
    { name: "Chị Lê Thanh Thảo (TP.HCM)", action: "Vừa đặt Combo 4 khay 299k Miễn ship", time: "4 phút trước" },
    { name: "Chị Phạm Ngọc Ánh (Hải Phòng)", action: "Vừa đặt Combo 1 đỏ + 1 hổ phách", time: "6 phút trước" },
    { name: "Chị Vũ Hoàng Yến (Bắc Ninh)", action: "Vừa đặt Combo 2 khay hổ phách", time: "9 phút trước" },
    { name: "Anh Hoàng Văn Nam (Đà Nẵng)", action: "Vừa đặt Combo 4 khay 299k Miễn ship", time: "12 phút trước" }
  ]
};
