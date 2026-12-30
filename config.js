// =============================================================
//  SỬA THÔNG TIN THIỆP CƯỚI Ở ĐÂY (chỉ cần sửa file này)
//  Mục nào để trống ("" hoặc []) sẽ tự ẩn khỏi thiệp.
// =============================================================
window.WEDDING = {
  groom: { short: "Trung Dũng", full: "Lê Trung Dũng", photo: "images/groom-garden.jpg" },
  bride: { short: "Quỳnh Chi", full: "Phạm Quỳnh Chi", photo: "images/bride-studio.jpg" },

  groomFamily: {
    father: "Lê Vĩnh Phú",
    mother: "Phạm Thị Đoan",
    address: "Ngõ 35, thôn Lương Bằng, xã Lương Bằng, Hưng Yên",
  },
  brideFamily: {
    father: "Phạm Ngọc Ngàn",
    mother: "Vũ Thị Sinh",
    address: "Thôn Song Mai, xã Hiệp Cường, Hưng Yên",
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

  // Địa điểm có bản đồ. Mục nào để address "" sẽ tự ẩn.
  // mapUrl: link Google Maps (Chia sẻ > Sao chép đường liên kết) để bấm "Chỉ đường".
  // mapEmbed: để "" thì tự tạo bản đồ theo address.
  venues: [
    {
      label: "Nhà Trai",
      name: "Tư Gia Nhà Trai",
      address: "Ngõ 35, thôn Lương Bằng, xã Lương Bằng, Hưng Yên",
      mapUrl: "",
      mapEmbed: "https://maps.google.com/maps?q=th%C3%B4n%20L%C6%B0%C6%A1ng%20B%E1%BA%B1ng%2C%20L%C6%B0%C6%A1ng%20B%E1%BA%B1ng%2C%20H%C6%B0ng%20Y%C3%AAn&z=15&output=embed",
    },
    {
      label: "Nhà Gái",
      name: "Tư Gia Nhà Gái",
      address: "Thôn Song Mai, xã Hiệp Cường, Hưng Yên",
      // Google không nhận ra tên thôn, nên lấy mốc Trường THCS Song Mai (xã Hiệp Cường)
      mapUrl: "https://www.google.com/maps/search/?api=1&query=20.7349593%2C106.044163",
      mapEmbed: "https://maps.google.com/maps?q=20.7349593,106.044163&z=15&output=embed",
    },
  ],

  // Lời ngỏ ngay dưới ảnh bìa
  quote: {
    text: "Hôn nhân không phải là đích đến, mà là hành trình hai người cùng nắm tay nhau đi qua mọi ngày bình thường nhất.",
    intro: "Và chúng mình đã quyết định bắt đầu hành trình ấy. Thật vui nếu có bạn cùng chung vui trong ngày đặc biệt này.",
  },

  // Lời cảm ơn cuối thiệp
  thanks: {
    text: "Cảm ơn bạn đã dành thời gian đọc tấm thiệp này. Sự có mặt và lời chúc phúc của bạn là món quà ý nghĩa nhất đối với gia đình chúng mình.",
  },

  // Bỏ trống để ẩn
  dressCode: { note: "", colors: [] },

  // [{ time: "17:00", title: "Đón khách" }, ...] — bỏ trống để ẩn
  timeline: [],

  // Ảnh: bỏ ảnh vào thư mục images/ rồi sửa tên file ở đây
  // hero: ảnh đầu thiệp, nền trong suốt, viền cọ
  // album: ảnh ngang thì ghi { src: "...", wide: true } để chiếm trọn hàng;
  // ảnh dọc nổi bật thì ghi { src: "...", big: true }
  hero: "images/hero-garden-2.webp",
  album: [
    { src: "images/wedding-15.jpg", big: true },
    { src: "images/wedding-01.jpg", wide: true },
    "images/wedding-02.jpg",
    "images/wedding-03.jpg",
    "images/wedding-04.jpg",
    "images/wedding-05.jpg",
    { src: "images/wedding-06.jpg", wide: true },
    "images/wedding-07.jpg",
    "images/wedding-08.jpg",
    "images/wedding-09.jpg",
    "images/wedding-10.jpg",
    { src: "images/wedding-11.jpg", wide: true },
    { src: "images/wedding-12.jpg", wide: true },
    "images/wedding-13.jpg",
    "images/wedding-14.jpg",
  ],

  // Nhạc nền. Cách 1: file mp3 trong thư mục music/ (ưu tiên nếu có).
  music: "music/ngay-dau-tien.mp3", // Đức Phúc - Ngày Đầu Tiên
  // Cách 2: video YouTube — id là phần sau "v=" trong link, start là giây bắt đầu.
  // Để id "" nếu không dùng.
  youtube: { id: "", start: 0 },

  // Hộp quà mừng — bỏ trống để ẩn. Mẫu:
  // { label: "Mừng cưới đến chú rể", bank: "Vietcombank", account: "0123456789", name: "LE TRUNG DUNG", qr: "images/qr-groom.png" }
  // Xác nhận tham dự: link Web App của Google Apps Script (xem apps-script/rsvp.gs).
  // Để trống thì mục Xác nhận tham dự tự ẩn.
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbyAV0yHWS4K32Mrsg4sBAQB1rIUxa4waGI7yZANbW5O7Pbx57GHF0on1xF2rhr8EuL0/exec",

  // Hộp quà mừng. Chưa có số tài khoản thì để account: "" (nút sao chép tự ẩn).
  gifts: [
    { label: "Mừng cưới đến chú rể", qr: "images/qr-groom.svg", bank: "Đang cập nhật", account: "", name: "LÊ TRUNG DŨNG" },
    { label: "Mừng cưới đến cô dâu", qr: "images/qr-bride.svg", bank: "Đang cập nhật", account: "", name: "PHẠM QUỲNH CHI" },
  ],

  footer: "Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!",
};
