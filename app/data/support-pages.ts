export type SupportSection = {
  heading: string;
  body: string;
};

export type SupportPage = {
  slug: string;
  title: string;
  description: string;
  sections: SupportSection[];
};

export const supportPages: SupportPage[] = [
  {
    slug: "cau-hoi-thuong-gap",
    title: "Câu hỏi thường gặp",
    description: "Giải đáp nhanh về sản phẩm Celestetic, tư vấn liệu trình và cách liên hệ GAIA Cosmeceuticals.",
    sections: [
      { heading: "Tôi nên chọn sản phẩm nào?", body: "Mỗi nền da có nhu cầu khác nhau. Hãy cung cấp tình trạng da, sản phẩm đang dùng và mục tiêu chăm sóc qua hotline hoặc email để đội ngũ GAIA tư vấn phù hợp." },
      { heading: "Sản phẩm có dùng cùng liệu trình chuyên sâu được không?", body: "Khả năng kết hợp phụ thuộc hoạt chất và mức đáp ứng của da. Với peel, lăn kim hoặc liệu trình xâm lấn, nên tuân theo hướng dẫn của chuyên viên thực hiện." },
      { heading: "Làm sao xác minh sản phẩm chính hãng?", body: "Sản phẩm Celestetic tại website này do GAIA Cosmeceuticals phân phối. Khi cần xác minh điểm bán hoặc lô hàng, vui lòng liên hệ trực tiếp GAIA trước khi mua." },
      { heading: "Website có bán hàng trực tuyến không?", body: "Website hiện là catalog thông tin và kênh tiếp nhận tư vấn. Đơn hàng, giá bán và phương thức nhận hàng được xác nhận trực tiếp qua kênh liên hệ chính thức." },
    ],
  },
  {
    slug: "giao-hang-va-kiem-tra-hang",
    title: "Chính sách giao hàng và kiểm tra hàng",
    description: "Nguyên tắc xác nhận đơn, giao nhận và kiểm tra sản phẩm Celestetic.",
    sections: [
      { heading: "Xác nhận trước khi giao", body: "Thông tin sản phẩm, số lượng, chi phí và thời gian dự kiến sẽ được xác nhận với khách hàng qua kênh liên hệ chính thức trước khi gửi hàng." },
      { heading: "Kiểm tra khi nhận", body: "Khách hàng nên kiểm tra tên sản phẩm, số lượng, tình trạng bao bì và niêm phong khi nhận. Không mở hoặc sử dụng sản phẩm nếu phát hiện dấu hiệu bất thường." },
      { heading: "Sự cố giao nhận", body: "Nếu kiện hàng móp, rách, thiếu sản phẩm hoặc không đúng xác nhận, hãy chụp lại tình trạng kiện hàng và liên hệ GAIA sớm nhất để được xử lý." },
    ],
  },
  {
    slug: "bao-mat",
    title: "Chính sách bảo mật",
    description: "Cách GAIA Cosmeceuticals tiếp nhận và bảo vệ thông tin liên hệ của khách hàng.",
    sections: [
      { heading: "Thông tin được tiếp nhận", body: "Website không tạo tài khoản và không thu thập dữ liệu thanh toán. Khi khách hàng chủ động gọi hoặc gửi email, GAIA chỉ tiếp nhận thông tin cần thiết để phản hồi yêu cầu tư vấn." },
      { heading: "Mục đích sử dụng", body: "Thông tin được dùng để tư vấn sản phẩm, hỗ trợ giao nhận, chăm sóc sau mua hoặc trao đổi hợp tác theo đúng yêu cầu của người liên hệ." },
      { heading: "Chia sẻ và lưu trữ", body: "GAIA không bán thông tin cá nhân. Thông tin chỉ được chia sẻ cho đơn vị liên quan khi cần hoàn thành yêu cầu hoặc theo nghĩa vụ pháp luật." },
    ],
  },
  {
    slug: "doi-tra",
    title: "Chính sách đổi trả",
    description: "Điều kiện tiếp nhận yêu cầu đổi trả sản phẩm Celestetic.",
    sections: [
      { heading: "Trường hợp được tiếp nhận", body: "GAIA tiếp nhận kiểm tra khi sản phẩm giao sai, thiếu, hư hỏng trong quá trình vận chuyển hoặc có lỗi bao bì được ghi nhận ngay khi nhận hàng." },
      { heading: "Điều kiện sản phẩm", body: "Sản phẩm cần còn nguyên niêm phong, chưa qua sử dụng và có thông tin xác nhận đơn hàng. Sản phẩm đã mở hoặc bảo quản không đúng hướng dẫn có thể không đủ điều kiện đổi trả." },
      { heading: "Cách gửi yêu cầu", body: "Liên hệ hotline hoặc email, cung cấp mã xác nhận, hình ảnh sản phẩm và mô tả vấn đề. Phương án xử lý cụ thể sẽ được phản hồi sau khi đối chiếu." },
    ],
  },
  {
    slug: "thanh-toan",
    title: "Chính sách thanh toán",
    description: "Nguyên tắc xác nhận giá và thanh toán khi đặt sản phẩm qua GAIA Cosmeceuticals.",
    sections: [
      { heading: "Xác nhận giá", body: "Website chưa hiển thị giá và không thu tiền trực tuyến. Giá bán, ưu đãi nếu có và tổng chi phí được GAIA xác nhận trực tiếp trước khi khách hàng thanh toán." },
      { heading: "Phương thức thanh toán", body: "Phương thức khả dụng sẽ được thông báo trong quá trình xác nhận đơn. Chỉ thanh toán theo thông tin chính thức do GAIA cung cấp cho đơn hàng cụ thể." },
      { heading: "An toàn giao dịch", body: "Không cung cấp mật khẩu, mã OTP hoặc thông tin đăng nhập ngân hàng cho bất kỳ ai. Khi nghi ngờ thông tin thanh toán, hãy gọi hotline GAIA để xác minh." },
    ],
  },
];

export const getSupportPage = (slug: string) => supportPages.find((page) => page.slug === slug);
