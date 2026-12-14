// =============================================================
//  SỬA THÔNG TIN THIỆP CƯỚI Ở ĐÂY (chỉ cần sửa file này)
// =============================================================
window.WEDDING = {
  groom: { short: "Hoàng Nam", full: "Nguyễn Hoàng Nam", role: "Trưởng Nam" },
  bride: { short: "Thảo Vy", full: "Trần Thảo Vy", role: "Út Nữ" },

  groomFamily: {
    father: "Trần Quốc Hưng",
    mother: "Nguyễn Thị Hồng",
    address: "Quận 1, TP. Hồ Chí Minh",
  },
  brideFamily: {
    father: "Lê Văn Thành",
    mother: "Phạm Thị Lan",
    address: "Quận 3, TP. Hồ Chí Minh",
  },

  // Lễ thành hôn
  ceremony: {
    place: "Tư Gia",
    datetime: "2026-01-03T09:00:00+07:00",
    lunar: "(Tức ngày 15 tháng 11 năm Ất Tỵ)",
  },

  // Tiệc cưới
  party: {
    datetime: "2026-01-03T18:00:00+07:00",
    endtime: "2026-01-03T21:00:00+07:00",
    lunar: "(Tức ngày 15 tháng 11 năm Ất Tỵ)",
    welcome: "17:30",
    start: "18:00",
    venue: "Trung Tâm Hội Nghị White Palace",
    address: "194 Hoàng Văn Thụ, Phường 9, Quận Phú Nhuận, TP. Hồ Chí Minh",
    mapUrl: "https://maps.google.com/?q=White+Palace+194+Hoang+Van+Thu",
    // Link nhúng bản đồ: Google Maps > Chia sẻ > Nhúng bản đồ > copy src
    mapEmbed: "https://maps.google.com/maps?q=White%20Palace%20194%20Hoang%20Van%20Thu&z=15&output=embed",
  },

  dressCode: {
    note: "Trang phục dự tiệc — tông màu trung tính, ấm áp",
    colors: ["#f3ebe1", "#d9c4ad", "#b08f73", "#7a5c48", "#4a372b"],
  },

  timeline: [
    { time: "17:00", title: "Đón khách" },
    { time: "18:00", title: "Khai tiệc" },
    { time: "18:30", title: "Nghi thức cưới" },
    { time: "19:00", title: "Cắt bánh & nâng ly" },
    { time: "20:30", title: "Kết thúc tiệc" },
  ],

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

  // Nhạc nền (mp3 trong thư mục music/). Để "" nếu không dùng.
  music: "",

  // Hộp quà mừng
  gifts: [
    { label: "Mừng cưới đến chú rể", bank: "Vietcombank", account: "0123456789", name: "NGUYEN HOANG NAM", qr: "images/qr-groom.svg" },
    { label: "Mừng cưới đến cô dâu", bank: "Techcombank", account: "9876543210", name: "TRAN THAO VY", qr: "images/qr-bride.svg" },
  ],

  // Xác nhận tham dự & lời chúc:
  // Tạo form miễn phí tại https://formspree.io rồi dán endpoint vào đây
  // (vd "https://formspree.io/f/abcdwxyz"). Để "" thì chỉ lưu trên máy khách.
  formEndpoint: "",

  footer: "Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!",
};
