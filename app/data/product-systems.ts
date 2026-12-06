import type { ProductCategory } from "./products";

export type ProductSystemSlug =
  | "cham-soc-da-tai-nha"
  | "peel-chuyen-nghiep"
  | "vi-kim-tai-tao";

export type ProductSystemPageData = {
  slug: ProductSystemSlug;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  mechanism: string;
  category: ProductCategory;
  highlights: { label: string; detail: string }[];
  sections: {
    heading: string;
    body: string[];
    bullets?: string[];
  }[];
  lineupNames: string[];
};

export const PRODUCT_SYSTEM_PAGES: ProductSystemPageData[] = [
  {
    slug: "cham-soc-da-tai-nha",
    eyebrow: "HOME CARE",
    title: "Chăm sóc da tại nhà",
    subtitle: "Hệ sản phẩm duy trì & tối ưu nền da hằng ngày",
    description:
      "Bộ sản phẩm chăm sóc da tại nhà Celestetic gồm làm sạch, cân bằng, tinh chất nồng độ chuẩn hóa và dưỡng ẩm phục hồi, giúp duy trì hiệu quả liệu trình chuyên nghiệp và cải thiện từng vấn đề da.",
    image: "https://4e570zq8og.ucarecd.net/ec536685-fb49-412b-8439-5097487b1c78/-/preview/1143x957/",
    mechanism: "Làm sạch · Cân bằng · Tinh chất · Mặt nạ · Dưỡng ẩm",
    category: "Perfect",
    highlights: [
      {
        label: "Minh bạch hoạt chất",
        detail: "Nồng độ thành phần được chuẩn hóa rõ ràng để dễ phối hợp theo từng nền da.",
      },
      {
        label: "Routine 5 bước tinh gọn",
        detail: "Tập trung đúng nhu cầu: làm sạch dịu nhẹ, cân bằng, đặc trị bằng serum và khóa ẩm.",
      },
      {
        label: "Đồng hành sau liệu trình",
        detail: "Hỗ trợ phục hồi hàng rào bảo vệ da và kéo dài kết quả sau peel hoặc vi kim tại cơ sở.",
      },
    ],
    sections: [
      {
        heading: "Vai trò của hệ Home Care trong phác đồ Celestetic",
        body: [
          "Liệu trình tại phòng khám hay spa chỉ phát huy tối đa hiệu quả khi làn da được chuẩn bị tốt trước khi can thiệp và chăm sóc đúng cách mỗi ngày tại nhà.",
          "Hệ sản phẩm Home Care của Celestetic được xây dựng như phần nối dài của phác đồ chuyên nghiệp: công thức tập trung vào hoạt chất có cơ chế rõ ràng, hạn chế thành phần dư thừa gây quá tải cho hàng rào da.",
        ],
      },
      {
        heading: "Cấu trúc chu trình chăm sóc hằng ngày",
        body: [
          "Mỗi sản phẩm đảm nhiệm một mắt xích cụ thể, giúp người dùng dễ dàng điều chỉnh cường độ theo tình trạng da sáng và tối:",
        ],
        bullets: [
          "Làm sạch & cân bằng (Pure Foamer, Hydra Mist): loại bỏ tạp chất mà không làm khô căng lớp màng lipid.",
          "Tinh chất chuyên biệt (Sensitive Perfect, Whitening Perfect, EGF Perfect, H.A. Perfect, C Perfect): tác động trực tiếp vào nhạy cảm, sắc tố, lão hóa hoặc thiếu ẩm.",
          "Dưỡng ẩm phục hồi (Hydra Care): củng cố độ ẩm và bảo vệ da trước tác nhân môi trường.",
        ],
      },
      {
        heading: "Đối tượng phù hợp",
        body: [
          "Phù hợp cho người cần một routine khoa học hằng ngày tại nhà hoặc đang trong giai đoạn phục hồi, duy trì kết quả sau các buổi peel da hóa học và microneedling chuyên sâu.",
        ],
      },
    ],
    lineupNames: [
      "Sensitive Perfect",
      "Whitening Perfect",
      "EGF Perfect",
      "Pure Foamer",
      "Hydra Mist",
      "H.A. Perfect",
      "C Perfect",
      "Hydra Care",
    ],
  },
  {
    slug: "peel-chuyen-nghiep",
    eyebrow: "PEEL 2.0",
    title: "Peel chuyên nghiệp",
    subtitle: "Peel hóa học bề mặt kiểm soát theo từng tình trạng da",
    description:
      "Hệ thống Peel 2.0 của Celestetic sử dụng các acid hữu cơ và acid trái cây ở nồng độ tối ưu, cho phép cá nhân hóa theo mức đáp ứng da từ làm sáng, điều tiết dầu mụn đến trẻ hóa bề mặt.",
    image: "https://4e570zq8og.ucarecd.net/c2cdbc0b-b097-45b3-aafc-13d357dde0fc/-/preview/743x557/",
    mechanism: "Dung dịch chuẩn bị · Peel chuyên biệt · Dung dịch trung hòa",
    category: "Peel",
    highlights: [
      {
        label: "Kiểm soát phản ứng da",
        detail: "Quy trình đi kèm bước chuẩn bị bề mặt và dung dịch trung hòa giúp kiểm soát thời gian tiếp xúc acid.",
      },
      {
        label: "Phân nhóm theo vấn đề da",
        detail: "Nhiều công thức chuyên biệt cho da dầu mụn, da tăng sắc tố, da xỉn màu, lão hóa và da nhạy cảm.",
      },
      {
        label: "Ít thời gian nghỉ dưỡng",
        detail: "Tác động có chủ đích trên lớp sừng và thượng bì, hạn chế bong tróc quá mức gây khó chịu.",
      },
    ],
    sections: [
      {
        heading: "Cơ chế của Peel 2.0",
        body: [
          "Thay vì tác động mạnh gây tổn thương lan rộng, Peel 2.0 sử dụng tổ hợp AHA, BHA và các hoạt chất hỗ trợ để nới lỏng liên kết tế bào sừng già cỗi có kiểm soát.",
          "Quá trình này thúc đẩy chu kỳ thay mới tế bào tự nhiên, làm thông thoáng lỗ chân lông, hỗ trợ làm mờ thâm sạm và cải thiện độ mịn bề mặt da.",
        ],
      },
      {
        heading: "Quy trình triển khai chuẩn",
        body: [
          "Tại cơ sở chuyên nghiệp hoặc khi kết hợp sản phẩm peel tại nhà theo chỉ định, quy trình luôn tuân thủ trình tự an toàn:",
        ],
        bullets: [
          "Đánh giá nền da & chuẩn bị bề mặt: làm sạch dầu thừa và cân bằng pH trước khi tiếp xúc acid.",
          "Áp dụng công thức Peel phù hợp: chọn giữa dòng chuyên nghiệp (Flash C, Hydra, Pure, Whitening, Sensitive Peel) hoặc kem peel ban đêm Active Peel.",
          "Trung hòa & phục hồi: dừng phản ứng đúng ngưỡng và bổ sung tinh chất làm dịu, cấp ẩm và chống nắng nghiêm ngặt.",
        ],
      },
      {
        heading: "Lưu ý khi kết hợp tại nhà",
        body: [
          "Sau peel, làn da nhạy cảm hơn với tia UV và dễ mất nước. Cần ưu tiên chống nắng phổ rộng ban ngày và kết hợp các tinh chất phục hồi hàng rào da từ hệ Home Care.",
        ],
      },
    ],
    lineupNames: [
      "Active Peel",
      "Flash C Peel",
      "Hydra Peel",
      "Pure Peel+",
      "Whitening Peel+",
      "Sensitive Peel",
      "Pure Peel",
    ],
  },
  {
    slug: "vi-kim-tai-tao",
    eyebrow: "MICRONEEDLING",
    title: "Vi kim tái tạo",
    subtitle: "C-PEN III kết hợp tinh chất C-EM kích thích tăng sinh tự nhiên",
    description:
      "Giải pháp vi kim tái tạo Celestetic kết hợp thiết bị C-PEN III và dòng serum vô trùng C-EM chuyên biệt, tạo vi kênh chính xác giúp kích thích tái tạo collagen và tối ưu hấp thu hoạt chất cho da, sẹo, sắc tố, nếp nhăn và da đầu.",
    image: "https://4e570zq8og.ucarecd.net/a4b4c1fd-44ba-4b5a-835d-2ac8c8877287/-/preview/1143x957/",
    mechanism: "Thiết bị chuyên nghiệp C-PEN III · Serum đặc trị C-EM",
    category: "Ampoule",
    highlights: [
      {
        label: "Vi kênh chính xác bằng C-PEN III",
        detail: "Tạo hàng nghìn vi kênh siêu nhỏ ở độ sâu kiểm soát, kích hoạt cơ chế tự sửa chữa của làn da.",
      },
      {
        label: "Tinh chất C-EM công nghệ Liposome",
        detail: "Chứa Hyaluronic Acid đa phân tử, EGF/IGF/KGF và peptide giúp tăng sinh và phục hồi nhanh.",
      },
      {
        label: "Ứng dụng đa vùng điều trị",
        detail: "Thiết kế cho sẹo rỗ, nếp nhăn lão hóa, tăng sắc tố và liệu trình kích thích mọc tóc da đầu.",
      },
    ],
    sections: [
      {
        heading: "Nguyên lý vi kim tái tạo Celestetic",
        body: [
          "Microneedling hoạt động dựa trên cơ chế tạo các vi tổn thương cơ học có kiểm soát trên bề mặt da bằng thiết bị C-PEN III. Phản ứng sửa chữa tự nhiên của cơ thể sẽ kích thích nguyên bào sợi sản sinh collagen và elastin mới.",
          "Đồng thời, hệ vi kênh mở ra trong quá trình thực hiện giúp các hoạt chất trong serum C-EM đi sâu hơn vào tầng mục tiêu thay vì chỉ dừng lại ở bề mặt biểu bì.",
        ],
      },
      {
        heading: "Các dòng serum C-EM chuyên biệt",
        body: [
          "Tùy mục tiêu điều trị của từng khách hàng, chuyên gia lựa chọn ống tinh chất C-EM tương ứng:",
        ],
        bullets: [
          "C-EM EGF Regen: tập trung tái tạo mô, hỗ trợ cải thiện sẹo rỗ, phục hồi da yếu và tăng độ đàn hồi.",
          "C-EM BTX Effect: kết hợp Botox Peptides, GABA Peptides và DMAE giúp làm mờ nếp nhăn và săn chắc da.",
          "C-EM Hair Growth: bổ sung yếu tố tăng trưởng FGF, IGF, KGF, VEGF nuôi dưỡng nang tóc và cải thiện mật độ tóc.",
          "C-EM Hyper Pigment: hỗ trợ tác động vào các vùng tăng sắc tố cứng đầu và làm đều màu da.",
        ],
      },
      {
        heading: "Chăm sóc phục hồi sau vi kim",
        body: [
          "Trong 48–72 giờ đầu sau vi kim, cần giữ vệ sinh bề mặt da, tránh nắng trực tiếp và sử dụng tinh chất cấp ẩm, làm dịu như EGF Perfect hoặc Sensitive Perfect theo hướng dẫn chuyên gia.",
        ],
      },
    ],
    lineupNames: [
      "C-PEN III",
      "C-EM EGF Regen",
      "C-EM BTX Effect",
      "C-EM Hair Growth",
      "C-EM Hyper Pigment",
    ],
  },
];

export function getProductSystemPage(slug: string): ProductSystemPageData | undefined {
  return PRODUCT_SYSTEM_PAGES.find((page) => page.slug === slug);
}
