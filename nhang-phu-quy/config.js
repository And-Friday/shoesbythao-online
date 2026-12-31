/**
 * CẤU HÌNH WEBSITE BÁN HÀNG - NHANG PHÚ QUÝ NỞ HOA (SHOESBYTHAO.ONLINE/NHANG-PHU-QUY/)
 * Chỉnh sửa nhanh thông tin shop, link Google Sheet & mã Pixel tại đây.
 */
window.LADIPAGE_CONFIG = {
  // 1. Đường dẫn trang bán hàng
  DOMAIN: "https://shoesbythao.online/nhang-phu-quy/",
  PRODUCT_NAME: "Nhang Phú Quý Nở Hoa",

  // 2. Link Web App Google Apps Script riêng cho Google Sheet Nhang Phú Quý
  // (Dán link https://script.google.com/macros/s/.../exec vào giữa 2 dấu nháy kép bên dưới)
  GOOGLE_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbz2QUHoBGqYqR2sNXzzTlcuwzZa38BZvsOp4HWa7aHNTm63BYuxtualmme0cVuuq0dBEw/exec",

  // 3. Thông tin liên hệ Shop
  SHOP_NAME: "Đồ gia dụng xinh",
  ADDRESS: "Thành phố Vĩnh Yên, tỉnh Phú Thọ",
  HOTLINE: "0384760824",
  ZALO_URL: "https://zalo.me/0384760824",
  MESSENGER_URL: "https://zalo.me/0384760824",

  // 4. Cấu hình Quảng cáo (Tùy chọn - điền ID nếu chạy Ads để đo chuyển đổi Purchase tự động)
  FACEBOOK_PIXEL_ID: "",
  TIKTOK_PIXEL_ID: "",

  // 5. Cấu hình bộ đếm ngược Flash Sale (phút)
  COUNTDOWN_MINUTES: 720,

  // 6. Hiệu ứng thông báo khách vừa đặt hàng (Góc trên bên trái)
  ENABLE_SALES_NOTIFY: true,
  NOTIFY_INTERVAL_MS: 9000,
  RECENT_ORDERS: [
    { name: "Chị Minh Lan (Hà Nội)", action: "Vừa đặt Combo 6 gói 299k Miễn ship", time: "Vừa xong" },
    { name: "Anh Hoàng Bình (Phú Thọ)", action: "Vừa đặt Combo 3 gói 159k", time: "2 phút trước" },
    { name: "Cô Nguyễn Thị Hoa (TP.HCM)", action: "Vừa đặt Combo 6 gói 299k Miễn ship", time: "4 phút trước" },
    { name: "Chị Phạm Thu Hương (Hải Phòng)", action: "Vừa đặt Combo 3 gói 159k", time: "7 phút trước" },
    { name: "Anh Trần Quốc Dũng (Bắc Ninh)", action: "Vừa đặt Combo 6 gói 299k Miễn ship", time: "10 phút trước" },
    { name: "Chị Lê Ngọc Mai (Đà Nẵng)", action: "Vừa đặt Combo 6 gói 299k Miễn ship", time: "14 phút trước" }
  ]
};
