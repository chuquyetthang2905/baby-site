/**
 * ============================================================
 * CẤU HÌNH BABY SITE — DÀNH TẶNG CHỊ YÊU & THIÊN THẦN NHỎ 🍼✨
 * ============================================================
 * Bạn chỉ cần sửa thông tin ở file này và thả ảnh bé vào html/assets/images/
 * (Nếu up nhiều ảnh 20-50+ tấm, có thể chạy `python3 generate-photos.py` để tạo nhanh danh sách!)
 */

window.BABY_CONFIG = {
  // Tên thân mật của em bé, chị gái & người tặng (cậu/dì)
  babyName: "Thiên Thần Nhỏ",
  sisterName: "Chị Yêu",
  senderName: "Cậu / Em của chị",

  // Ngày sinh của bé (YYYY-MM-DD) để tự tính số ngày tuổi & tháng tuổi
  birthDate: "2026-06-01",

  // Các dòng chữ gõ tự động ở đầu trang
  typingMessages: [
    "Chào mừng đến với thế giới nhỏ lung linh của bé yêu 🍼✨",
    "Cảm ơn chị đã vất vả mang thiên thần nhỏ đáng yêu nhất đến với cả nhà 💐💛",
    "Chúc bé hay ăn chóng lớn, ngủ thật ngoan và luôn cười thật tươi nhé 🧸🌈",
    "Mỗi khoảnh khắc lớn khôn của bé đều là món quà tuyệt vời nhất 🌟"
  ],

  // Nội dung thiệp mở đầu khi bấm vào hộp quà chào mừng
  openingCard: {
    title: "Gửi Chị Yêu & Thiên Thần Nhỏ 🍼💛",
    body: "Em đã làm góc kỷ niệm nho nhỏ này dành riêng cho chị và bé yêu. Nơi đây lưu giữ những nụ cười trong veo, những khoảnh khắc siêu cưng của bé và thật nhiều lời chúc bình an gửi đến hai mẹ con. Thương chị và bé thật nhiều!"
  },

  // Các danh mục lọc ảnh (rất tiện khi up nhiều ảnh!)
  photoTags: ["Tất cả", "Đáng yêu", "Cười tươi", "Kỷ niệm", "Ngủ ngoan"],

  // Số ảnh hiển thị mỗi lượt ở chế độ Polaroid (có nút "Xem thêm ảnh" để trang load siêu mượt khi up 30-100 ảnh!)
  photosPerPage: 12,

  // Danh sách ảnh của bé (đã cập nhật đầy đủ 6 ảnh mới bạn vừa thêm vào)
  photos: [
    {
      src: "assets/images/945552879_2644308402738811_338064289566949874_n.jpg",
      title: "Thiên thần nhỏ siêu cưng 👼✨",
      caption: "Khoảnh khắc đáng yêu làm tan chảy trái tim cả nhà!",
      secretNote: "Chúc bé yêu luôn khỏe mạnh, bình an và được cả thế giới yêu thương nhé 💛",
      tag: "Đáng yêu"
    },
    {
      src: "assets/images/945579201_2635967963575291_7951707110379302475_n.jpg",
      title: "Nét cưng khó cưỡng 🍼🌸",
      caption: "Nhìn đôi má phúng phính là chỉ muốn nựng hoài thôi!",
      secretNote: "Gửi chị yêu: Chị chăm bé khéo quá trời luôn, nhớ giữ gìn sức khỏe nhé chị 💐",
      tag: "Cười tươi"
    },
    {
      src: "assets/images/945579206_1507121671296402_3902252994024159358_n.jpg",
      title: "Kỷ niệm ngọt ngào nhất 🌈",
      caption: "Mỗi ngày lớn khôn của con là một điều kỳ diệu nhỏ!",
      secretNote: "Mong tuổi thơ của bé lúc nào cũng rực rỡ tiếng cười và niềm vui 🎈✨",
      tag: "Kỷ niệm"
    },
    {
      src: "assets/images/946149182_33830352023266417_162907801777108517_n.jpg",
      title: "Bé ngoan của mẹ 🧸💛",
      caption: "Hay ăn chóng lớn và đêm nào cũng ngủ thật ngon nhé!",
      secretNote: "Đêm nào cũng ngủ một mạch tới sáng cho mẹ đỡ mệt nha thiên thần nhỏ 🌙",
      tag: "Ngủ ngoan"
    },
    {
      src: "assets/images/946658520_29303278192674669_2002603163480126148_n.jpg",
      title: "Ánh nắng nhỏ của cả nhà ☀️",
      caption: "Chỉ cần nhìn thấy bé là bao nhiêu mệt mỏi đều tan biến hết!",
      secretNote: "Chúc bé lớn lên thật thông minh, lanh lợi và luôn giữ nét hồn nhiên này ⭐",
      tag: "Cười tươi"
    },
    {
      src: "assets/images/946718643_1383460533735130_7385593870330644044_n.jpg",
      title: "Khoảnh khắc đáng nhớ 📸💗",
      caption: "Lưu giữ lại để sau này bé lớn xem lại thấy mình được thương nhiều cỡ nào!",
      secretNote: "Thương chị và thương bé thật nhiều — hai báu vật quý giá của cả nhà mình 💛",
      tag: "Đáng yêu"
    }
  ],

  // Cột mốc đầu đời của bé (chỉnh sửa thoải mái theo thực tế)
  milestones: [
    { icon: "👶", title: "Ngày con chào đời", desc: "Cả nhà vỡ òa hạnh phúc khi đón thiên thần nhỏ đến với thế giới!" },
    { icon: "😊", title: "Nụ cười đầu tiên", desc: "Nụ cười móm mém làm tan chảy trái tim của mẹ và mọi người." },
    { icon: "🍼", title: "Măm măm siêu giỏi", desc: "Uống sữa ngoan, má phúng phính cưng không chịu nổi!" },
    { icon: "🌟", title: "Từng ngày lớn khôn", desc: "Mỗi ngày lại biết thêm bao nhiêu biểu cảm đáng yêu mới." }
  ],

  // Hũ Lời Chúc & Khen Bé (dành cho cả bé và chị gái)
  blessings: [
    { tag: "Chúc bé", text: "Chúc thiên thần nhỏ hay ăn chóng lớn, khỏe mạnh và bình an suốt cả cuộc đời 🍼💛" },
    { tag: "Gửi chị yêu", text: "Chị đã vất vả thật nhiều rồi! Mong chị luôn thật nhiều sức khỏe, vui vẻ và lúc nào cũng rạng rỡ nhé 💐🌸" },
    { tag: "Siêu cưng", text: "Bé ơi sao mà đáng yêu quá trời vậy, nhìn một cái là bao nhiêu mệt mỏi tan biến hết luôn! 🧸✨" },
    { tag: "Ngủ ngoan", text: "Chúc bé yêu đêm nào cũng ngủ thật ngon, mơ thấy thật nhiều kẹo ngọt và bong bóng bay 🌙🫧" },
    { tag: "Cười tươi", text: "Nụ cười của bé là liều vitamin hạnh phúc nhất của cả gia đình mình đó ☀️😊" },
    { tag: "Bình an", text: "Mong mọi điều dịu dàng, may mắn và tốt đẹp nhất trên thế gian này sẽ luôn ôm lấy hai mẹ con 🌈🤍" },
    { tag: "Tự hào về chị", text: "Chị là người mẹ tuyệt vời nhất! Cảm ơn chị vì đã luôn yêu thương và chăm sóc bé thật chu đáo 💖" },
    { tag: "Lớn khôn", text: "Chúc bé mai sau thông minh, lanh lợi, nhân hậu và luôn giữ được trái tim trong sáng như hôm nay ⭐👶" },
    { tag: "Nựng má", text: "Cảnh báo: Đôi má bánh bao của bé đang gây thương nhớ trên diện rộng! 🥟💗" },
    { tag: "Kỷ niệm", text: "Sau này bé lớn lên, mở lại trang web này sẽ thấy hồi nhỏ mình được cả nhà yêu thương nhiều cỡ nào 📸✨" },
    { tag: "Gửi bé", text: "Chúc bé mỗi ngày đều tràn ngập tiếng cười giòn tan và thật nhiều đồ chơi xinh 🎈🧸" },
    { tag: "Yêu thương", text: "Thương chị và thương bé thật nhiều — hai báu vật quý giá của cả nhà mình! 💛🌟" }
  ],

  // Quà bí mật mở khóa sau khi rút đủ 5 lời chúc
  secretGift: {
    requiredCount: 5,
    title: "🎁 Món Quà Yêu Thương Đã Mở Khóa!",
    message: "Gửi chị yêu & bé: Chụp màn hình này lại nhé! Bất cứ khi nào chị cần người trông bé phụ, mua đồ cho bé hay một ly trà sữa giải stress cho mẹ bỉm — cứ gọi em liền nha! Thương hai mẹ con nhiều lắm 💛🍼✨"
  },

  // Các từ khen nhỏ bay ra khi chạm màn hình hoặc bóp vỡ bong bóng
  popWords: [
    "Cưng xỉu! 🍼",
    "Bé ngoan quá ✨",
    "Hay ăn chóng lớn 💛",
    "Thương chị yêu 🌸",
    "Bốp! 🫧",
    "Thiên thần nhỏ 👼",
    "Cười tươi nào 😊",
    "Bình an nhé 🌈"
  ]
};
