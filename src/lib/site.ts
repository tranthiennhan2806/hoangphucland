export const SITE = {
  name: "Hoàng Phúc Land",
  shortName: "Hoàng Phúc",
  parent: "Thiên Khôi Group",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hoangphucland.vn",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "0921638399",
  phoneDisplay: "0921.638.399",
  title: "Tuyển dụng Sale Bất động sản Nhà phố – Hoa hồng 55% | Hoàng Phúc Land",
  description:
    "Hoàng Phúc Land – Thiên Khôi Group tuyển Sale/Cộng tác viên bất động sản nhà phố mảng cho thuê. Hoa hồng 55%, thu nhập từ 35,5 triệu/giao dịch chia tiền trong 24h, không cần kinh nghiệm, đào tạo miễn phí, không thu phí tham gia.",
  keywords: [
    "tuyển dụng sale bất động sản",
    "tuyển sale bất động sản nhà phố",
    "tuyển cộng tác viên bất động sản",
    "việc làm bất động sản TPHCM",
    "sale nhà thuê",
    "môi giới nhà phố cho thuê",
    "hoa hồng 55%",
    "Hoàng Phúc Land",
    "Thiên Khôi Group",
    "ký gửi nhà phố",
    "ký gửi bất động sản cho thuê",
    "tuyển dụng không cần kinh nghiệm",
  ],
} as const;

export const NAV = [
  { href: "/", label: "Tuyển dụng" },
  { href: "/ky-gui", label: "Ký gửi BĐS" },
  { href: "/bai-viet", label: "Bài viết" },
] as const;
