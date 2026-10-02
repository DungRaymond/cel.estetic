export const SITE_URL = "https://www.celestetic.vn";

export const COMPANY = {
  brandName: "GAIA COSMECEUTICALS",
  legalName: "CÔNG TY TNHH TM & DV GAIA VIỆT NAM",
  address: "Lô TT16-11, KĐT Văn Phú, P. Phú La, Q. Hà Đông, TP Hà Nội",
  phone: "0932471988",
  email: "info@gaiacosmetics.vn",
} as const;

export const MAIN_NAV = [
  { label: "TRANG CHỦ", href: "/" },
  { label: "GIỚI THIỆU", href: "/gioi-thieu" },
  { label: "SẢN PHẨM", href: "/san-pham" },
  { label: "LIỆU TRÌNH", href: "/lieu-trinh" },
  { label: "KIẾN THỨC CHĂM DA", href: "/kien-thuc-cham-da" },
  { label: "ĐẠI LÝ", href: "/gaia-cosmetics-vietnam" },
  { label: "LIÊN HỆ", href: "/lien-he" },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Về chúng tôi",
    links: [
      { label: "Thương hiệu", href: "/gioi-thieu" },
      { label: "Liên hệ", href: "/lien-he" },
      { label: "Blog", href: "/blog" },
      { label: "Phòng khám và Spa", href: "/gaia-cosmetics-vietnam" },
    ],
  },
  {
    title: "Sản phẩm",
    links: [
      { label: "Cửa hàng", href: "/san-pham" },
      { label: "Dòng sản phẩm", href: "/san-pham" },
      { label: "Đăng ký đối tác", href: "/gaia-cosmetics-vietnam" },
    ],
  },
  {
    title: "Hỗ trợ",
    links: [
      { label: "Câu hỏi thường gặp", href: "/ho-tro/cau-hoi-thuong-gap" },
      { label: "Chính sách giao hàng và kiểm tra hàng", href: "/ho-tro/giao-hang-va-kiem-tra-hang" },
      { label: "Chính sách bảo mật", href: "/ho-tro/bao-mat" },
      { label: "Chính sách đổi trả", href: "/ho-tro/doi-tra" },
      { label: "Chính sách thanh toán", href: "/ho-tro/thanh-toan" },
    ],
  },
] as const;

export const footerCompanyDetails = [
  `Địa chỉ: ${COMPANY.address}`,
  `SĐT: ${COMPANY.phone}`,
  `Email: ${COMPANY.email}`,
];
