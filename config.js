// =============================================================
//  SỬA THÔNG TIN THIỆP CƯỚI Ở ĐÂY (chỉ cần sửa file này)
//  Mục nào để trống ("" hoặc []) sẽ tự ẩn khỏi thiệp.
// =============================================================
window.WEDDING = {
  groom: { short: "Trung Dũng", full: "Lê Trung Dũng", role: "Út Nam" },
  bride: { short: "Quỳnh Chi", full: "Phạm Quỳnh Chi", role: "Út Nữ" },

  groomFamily: {
    father: "Lê Vĩnh Phú",
    mother: "Phạm Thị Đoan",
    address: "Ngõ 35, thôn Lương Bằng, xã Lương Bằng, Hưng Yên",
  },
  brideFamily: {
    father: "Ngàn",
    mother: "Sinh",
    address: "",
  },

  // Lễ thành hôn — date: "YYYY-MM-DD", time: "HH:MM" (để "" nếu chưa chốt giờ)
  ceremony: {
    place: "Tư Gia Nhà Trai",
    date: "2027-01-23",
    time: "",
    lunar: "(Tức ngày 16 tháng 12 năm Bính Ngọ)",
  },

  // Tiệc cưới — để date "" thì ẩn phần giờ tiệc, dùng ngày lễ thành hôn cho lịch & đếm ngược
  party: {
    date: "",
    time: "",
    endTime: "",
    lunar: "",
    welcome: "",
    start: "",
  },

  // Địa điểm hiển thị bản đồ
  venue: {
    title: "Lễ Cưới Được Tổ Chức Tại",
    name: "Tư Gia Nhà Trai",
    address: "Ngõ 35, thôn Lương Bằng, xã Lương Bằng, Hưng Yên",
    // Nên thay bằng link ghim chính xác từ Google Maps (Chia sẻ > Sao chép đường liên kết)
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Ng%C3%B5%2035%20th%C3%B4n%20L%C6%B0%C6%A1ng%20B%E1%BA%B1ng%20x%C3%A3%20L%C6%B0%C6%A1ng%20B%E1%BA%B1ng%20H%C6%B0ng%20Y%C3%AAn",
    mapEmbed: "https://maps.google.com/maps?q=th%C3%B4n%20L%C6%B0%C6%A1ng%20B%E1%BA%B1ng%2C%20L%C6%B0%C6%A1ng%20B%E1%BA%B1ng%2C%20H%C6%B0ng%20Y%C3%AAn&z=15&output=embed",
  },

  // Bỏ trống để ẩn
  dressCode: { note: "", colors: [] },

  // [{ time: "17:00", title: "Đón khách" }, ...] — bỏ trống để ẩn
  timeline: [],

  // Ảnh: bỏ ảnh vào thư mục images/ rồi sửa tên file ở đây
  cover: "images/cover.svg",
  album: [
    "images/album-1.svg",
    "images/album-2.svg",
    "images/album-3.svg",
    "images/album-4.svg",
    "images/album-5.svg",
    "images/album-6.svg",
  ],

  // Nhạc nền. Cách 1: file mp3 trong thư mục music/ (ưu tiên nếu có).
  music: "",
  // Cách 2: video YouTube — id là phần sau "v=" trong link, start là giây bắt đầu.
  // Để id "" nếu không dùng.
  youtube: { id: "rIXhXaQ8tiM", start: 0 }, // Đức Phúc - Ngày Đầu Tiên

  // Hộp quà mừng — bỏ trống để ẩn. Mẫu:
  // { label: "Mừng cưới đến chú rể", bank: "Vietcombank", account: "0123456789", name: "LE TRUNG DUNG", qr: "images/qr-groom.png" }
  gifts: [],

  // Xác nhận tham dự & lời chúc: dán endpoint Formspree (https://formspree.io).
  // Để "" thì xác nhận và lời chúc sẽ KHÔNG được gửi về đâu cả.
  formEndpoint: "",

  footer: "Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!",
};
