export type BlogPost = {
  id: number;
  slug: string;
  tag: string;
  title: string;
  desc: string;
  gradient: string;
  image: string;
  readTime: string;
  intro: string;
  sections: {
    heading: string;
    body: string;
  }[];
};

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "da-mong-yeu-nen-dung-gi",
    tag: "PHỤC HỒI DA",
    title: "DA MỎNG YẾU NÊN DÙNG GÌ?",
    desc: "Ưu tiên serum cấp ẩm, phục hồi hàng rào bảo vệ và làm dịu đỏ rát. Tránh peel mạnh, retinoid nồng độ cao và routine quá nhiều bước khi da đang nhạy cảm.",
    gradient: "linear-gradient(135deg, #EFE9E1 0%, #72383D 100%)",
    image: "https://4e570zq8og.ucarecd.net/ddf78850-f5f2-48ff-abcc-4dfeacb5fdc6/-/preview/1000x666/",
    readTime: "4 phút đọc",
    intro:
      "Da mỏng yếu thường dễ đỏ, châm chích, khô căng và phản ứng nhanh với thời tiết hoặc hoạt chất mạnh. Khi da ở trạng thái này, mục tiêu không phải là làm trắng hay peel nhanh, mà là đưa hàng rào bảo vệ da về trạng thái ổn định.",
    sections: [
      {
        heading: "Dấu hiệu da đang yếu",
        body:
          "Da dễ nóng rát sau khi rửa mặt, đỏ lâu sau khi bôi sản phẩm, bong tróc quanh mũi hoặc má, nhìn rõ mao mạch và thường căng tức dù đã dưỡng ẩm. Đây là lúc routine nên được rút gọn.",
      },
      {
        heading: "Nên ưu tiên thành phần nào?",
        body:
          "Hãy chọn hyaluronic acid để cấp nước, panthenol hoặc beta-glucan để làm dịu, peptide để hỗ trợ phục hồi và các chất khóa ẩm nhẹ để giảm mất nước qua biểu bì. Sản phẩm càng ít hương liệu càng tốt.",
      },
      {
        heading: "Cách dùng an toàn",
        body:
          "Bắt đầu với sữa rửa mặt dịu nhẹ, serum phục hồi, kem dưỡng và chống nắng. Dùng từng sản phẩm mới trong vài ngày trước khi thêm bước tiếp theo để dễ nhận biết phản ứng.",
      },
      {
        heading: "Nên tránh tạm thời",
        body:
          "Không peel liên tục, không dùng retinoid nồng độ cao, không kết hợp nhiều acid trong cùng một routine và hạn chế tẩy da chết vật lý khi da còn đỏ rát.",
      },
    ],
  },
  {
    id: 2,
    slug: "peel-da-tai-nha-bao-nhieu-la-du",
    tag: "TẨY TẾ BÀO CHẾT",
    title: "PEEL DA TẠI NHÀ: BAO NHIÊU LÀ ĐỦ?",
    desc: "Da khỏe có thể bắt đầu với tần suất thấp, theo dõi cảm giác châm chích và luôn chống nắng kỹ. Khi da khô căng hoặc đỏ kéo dài, hãy giảm tần suất ngay.",
    gradient: "linear-gradient(135deg, #F7F3EF 0%, #A9635E 100%)",
    image: "https://4e570zq8og.ucarecd.net/10fe7864-885c-4ead-85e9-08e8127cf74e/-/preview/800x1000/",
    readTime: "3 phút đọc",
    intro:
      "Peel tại nhà có thể giúp bề mặt da mịn hơn và hỗ trợ giảm bít tắc, nhưng hiệu quả chỉ tốt khi dùng đúng tần suất. Quá nhiều acid trong thời gian ngắn rất dễ làm da yếu đi.",
    sections: [
      {
        heading: "Bắt đầu chậm",
        body:
          "Nếu mới dùng acid, hãy bắt đầu 1 lần mỗi tuần vào buổi tối. Sau 2-3 tuần, nếu da không đỏ rát hoặc bong tróc quá mức, bạn có thể tăng dần theo nhu cầu da.",
      },
      {
        heading: "Dấu hiệu cần giảm tần suất",
        body:
          "Da căng bóng bất thường, rát khi bôi kem dưỡng, đỏ kéo dài hoặc bong thành mảng là tín hiệu hàng rào bảo vệ đang bị quá tải. Khi đó nên ngưng acid và tập trung phục hồi.",
      },
      {
        heading: "Luôn chống nắng",
        body:
          "Sau peel, da nhạy cảm hơn với tia UV. Kem chống nắng phổ rộng và che chắn vật lý là bước bắt buộc nếu không muốn da sạm hoặc kích ứng thêm.",
      },
    ],
  },
  {
    id: 3,
    slug: "da-xin-mau-can-cap-am-hay-lam-sang",
    tag: "SÁNG DA",
    title: "DA XỈN MÀU CẦN CẤP ẨM HAY LÀM SÁNG?",
    desc: "Nền da thiếu nước thường khiến bề mặt kém mịn và bắt sáng kém. Hãy củng cố độ ẩm trước, sau đó thêm vitamin C hoặc hoạt chất hỗ trợ đều màu.",
    gradient: "linear-gradient(135deg, #F1E4D8 0%, #D9A86C 100%)",
    image: "https://4e570zq8og.ucarecd.net/21ca7bae-cf11-4604-8565-c248ae74eaf8/-/preview/",
    readTime: "3 phút đọc",
    intro:
      "Da xỉn màu không phải lúc nào cũng do sắc tố. Nhiều trường hợp da thiếu nước, bề mặt sần nhẹ và hàng rào bảo vệ yếu khiến làn da trông mệt mỏi dù không có nhiều thâm nám.",
    sections: [
      {
        heading: "Nhìn lại nền ẩm trước",
        body:
          "Nếu da khô căng sau rửa mặt, lớp nền dễ mốc hoặc bề mặt kém mịn, hãy ưu tiên cấp nước và dưỡng ẩm trong 2-3 tuần trước khi tăng hoạt chất làm sáng.",
      },
      {
        heading: "Khi nào thêm hoạt chất làm sáng?",
        body:
          "Khi da đã ổn định, có thể dùng vitamin C, niacinamide hoặc các hoạt chất hỗ trợ đều màu. Nên thêm từng hoạt chất một để da có thời gian thích nghi.",
      },
      {
        heading: "Đừng bỏ qua chống nắng",
        body:
          "Mọi routine làm sáng đều cần chống nắng đều đặn. Nếu không bảo vệ da khỏi UV, các đốm sạm dễ quay lại và bề mặt da tiếp tục kém rạng rỡ.",
      },
    ],
  },
  {
    id: 4,
    slug: "khi-nao-nen-bat-dau-cham-soc-lao-hoa",
    tag: "CHỐNG LÃO HÓA",
    title: "KHI NÀO NÊN BẮT ĐẦU CHĂM SÓC LÃO HÓA?",
    desc: "Dấu hiệu sớm thường là da khô hơn, kém đàn hồi và dễ xuất hiện nếp mảnh. Routine nên xoay quanh chống nắng, dưỡng ẩm, peptide và phục hồi đều đặn.",
    gradient: "linear-gradient(135deg, #EFE9E1 0%, #3D5A55 100%)",
    image: "https://4e570zq8og.ucarecd.net/802736cc-f903-402e-92d4-54d3f7cd8dc6/-/preview/",
    readTime: "4 phút đọc",
    intro:
      "Chăm sóc lão hóa không cần bắt đầu bằng routine phức tạp. Càng sớm xây dựng thói quen chống nắng, dưỡng ẩm và phục hồi đều đặn, da càng có nền tảng tốt để giữ độ đàn hồi.",
    sections: [
      {
        heading: "Dấu hiệu đầu tiên",
        body:
          "Da khô hơn trước, nếp mảnh xuất hiện khi cười, vùng mắt dễ mệt và da mất độ căng sau một ngày dài là những dấu hiệu nên bắt đầu chăm sóc có định hướng.",
      },
      {
        heading: "Routine nền tảng",
        body:
          "Chống nắng ban ngày, dưỡng ẩm đủ, peptide hoặc chất chống oxy hóa là các bước thân thiện để bắt đầu. Da khỏe rồi mới cân nhắc retinoid hoặc liệu trình mạnh hơn.",
      },
      {
        heading: "Điều quan trọng nhất",
        body:
          "Tính đều đặn quan trọng hơn số lượng sản phẩm. Một routine đơn giản nhưng dùng bền vững thường cho kết quả tốt hơn việc thay đổi hoạt chất liên tục.",
      },
    ],
  },
  {
    id: 5,
    slug: "lieu-trinh-dac-tri-nam-tang-sac-to",
    tag: "LIỆU TRÌNH CHĂM DA",
    title: "LIỆU TRÌNH ĐẶC TRỊ NÁM & TĂNG SẮC TỐ",
    desc: "Whitening Treatment tập trung xử lý thâm, sạm, tàn nhang và nám sâu bằng cơ chế ức chế melanin đa tầng kết hợp peel chuyên sâu và serum làm sáng.",
    gradient: "linear-gradient(135deg, #F0E6D3 0%, #72383D 100%)",
    image: "https://4e570zq8og.ucarecd.net/21ca7bae-cf11-4604-8565-c248ae74eaf8/-/preview/",
    readTime: "7 phút đọc",
    intro:
      "Tăng sắc tố thường không chỉ nằm trên bề mặt da. Với các tình trạng thâm sau viêm, sạm màu, tàn nhang hoặc nám sâu, liệu trình cần phối hợp giữa loại bỏ lớp sừng nhiễm sắc tố và kiểm soát quá trình tạo melanin từ bên trong. Whitening Treatment được xây dựng theo hướng đó: tác động nhiều tầng, có giai đoạn chuẩn bị, giai đoạn peel chuyên sâu và giai đoạn duy trì để hạn chế sắc tố quay lại.",
    sections: [
      {
        heading: "Whitening Treatment dành cho ai?",
        body:
          "Liệu trình phù hợp với nền da có đốm nâu, thâm sau mụn, tàn nhang, sạm không đều màu hoặc nám có xu hướng tái phát. Nhóm da dễ PIH sau mụn, sau nặn mụn hoặc sau các liệu trình xâm lấn nhẹ cũng có thể cân nhắc khi nền da đã ổn định. Trọng tâm không phải làm trắng nhanh, mà là cải thiện sắc tố có kiểm soát, giảm nguy cơ kích ứng và hạn chế tình trạng tăng sắc tố sau viêm.",
      },
      {
        heading: "Vì sao nám và thâm dễ quay lại?",
        body:
          "Melanin là phản ứng bảo vệ tự nhiên của da trước tia UV, viêm, nhiệt, hormone và tổn thương hàng rào bảo vệ. Nếu chỉ làm bong lớp da bề mặt mà không kiểm soát tín hiệu tạo sắc tố, đốm nâu có thể mờ nhanh rồi đậm lại. Vì vậy liệu trình cần đi cùng chống nắng, phục hồi, hoạt chất ức chế melanin và lịch chăm sóc duy trì đủ dài.",
      },
      {
        heading: "Sản phẩm chủ lực",
        body:
          "Whitening Peel / Whitening Peel + sử dụng hệ acid nồng độ cao để hỗ trợ loại bỏ cụm melanin bề mặt và thúc đẩy quá trình thay mới lớp sừng. Whitening Perfect Serum ứng dụng công nghệ Liposome giúp tăng khả năng thẩm thấu, kết hợp Tranexamic Acid, Alpha-Arbutin, Kojic Acid và Niacinamide để hỗ trợ làm đều màu, giảm tín hiệu sản xuất sắc tố và củng cố độ rạng rỡ của da.",
      },
      {
        heading: "Cơ chế tác động",
        body:
          "Liệu trình vừa làm mới lớp sừng nhiễm sắc tố, vừa hỗ trợ ức chế tín hiệu hình thành melanin ở nhiều điểm trong chu trình sắc tố. Đồng thời, việc kích hoạt nguyên bào sợi FGF giúp củng cố độ dày và sức khỏe nền da. Khi nền da khỏe hơn, da thường chịu hoạt chất tốt hơn, ít đỏ rát kéo dài hơn và giảm nguy cơ PIH sau các tác động viêm.",
      },
      {
        heading: "Một phác đồ thường được chia như thế nào?",
        body:
          "Giai đoạn đầu thường tập trung đánh giá tình trạng sắc tố, độ nhạy cảm và khả năng phục hồi của da. Sau đó là các buổi peel chuyên sâu tại cơ sở với nồng độ và thời gian lưu sản phẩm được điều chỉnh theo phản ứng da. Xen giữa các buổi peel là giai đoạn duy trì tại nhà bằng serum làm sáng, dưỡng phục hồi và chống nắng để kết quả tiến triển đều hơn.",
      },
      {
        heading: "Chăm sóc sau liệu trình",
        body:
          "Chống nắng nghiêm ngặt là điều kiện bắt buộc, gồm kem chống nắng phổ rộng, che chắn vật lý và hạn chế nhiệt trực tiếp khi da còn nhạy cảm. Nên ưu tiên dưỡng ẩm, phục hồi hàng rào bảo vệ và tránh tự ý kết hợp thêm nhiều acid hoặc retinoid sau peel. Nếu da đỏ kéo dài, châm chích nhiều hoặc bong mảng, hãy giảm hoạt chất và trao đổi với chuyên gia.",
      },
      {
        heading: "Kỳ vọng kết quả thực tế",
        body:
          "Thâm mới và sạm bề mặt thường đáp ứng nhanh hơn nám sâu hoặc sắc tố lâu năm. Kết quả đẹp nhất thường đến từ sự đều đặn: peel đúng lịch, dưỡng phục hồi đủ, chống nắng kỹ và duy trì serum làm sáng sau khi liệu trình chính kết thúc. Da có thể sáng và đều màu dần theo từng chu kỳ thay mới, thay vì thay đổi chỉ sau một lần chăm sóc.",
      },
    ],
  },
  {
    id: 6,
    slug: "lieu-trinh-peel-cang-bong-chong-lao-hoa",
    tag: "LIỆU TRÌNH CHĂM DA",
    title: "LIỆU TRÌNH PEEL CĂNG BÓNG & ĐẢO CHIỀU LÃO HÓA",
    desc: "Flash C & Anti-Aging giúp tái cấu trúc bề mặt, hỗ trợ da căng bóng, mịn màng và cải thiện các dấu hiệu lão hóa sớm.",
    gradient: "linear-gradient(135deg, #EFE9E1 0%, #A9635E 100%)",
    image: "https://4e570zq8og.ucarecd.net/802736cc-f903-402e-92d4-54d3f7cd8dc6/-/preview/",
    readTime: "7 phút đọc",
    intro:
      "Khi bề mặt da kém mịn, xỉn màu, thiếu độ căng và bắt đầu có nếp mảnh, một liệu trình peel dịu nhưng có định hướng chống oxy hóa sẽ giúp da lấy lại độ bóng khỏe tự nhiên. Flash C & Anti-Aging không chỉ nhắm đến cảm giác da sáng ngay sau chăm sóc, mà còn hướng đến nền da đàn hồi, mịn và bắt sáng tốt hơn qua nhiều chu kỳ chăm sóc.",
    sections: [
      {
        heading: "Mục tiêu của Flash C & Anti-Aging",
        body:
          "Liệu trình hướng đến tái cấu trúc bề mặt da, làm mịn kết cấu, cải thiện độ rạng rỡ và hỗ trợ giảm các dấu hiệu lão hóa sớm như da kém đàn hồi, nếp nhăn nông và độ căng giảm. Đây là lựa chọn phù hợp khi da chưa cần can thiệp quá mạnh nhưng đã bắt đầu mất độ bóng, lớp nền trang điểm dễ mốc hoặc vùng má, quanh miệng có nếp mảnh.",
      },
      {
        heading: "Dấu hiệu da nên bước vào liệu trình",
        body:
          "Da xỉn màu dù đã dưỡng ẩm, bề mặt hơi sần, lỗ chân lông nhìn rõ hơn, độ đàn hồi giảm hoặc cảm giác da không còn căng sau một ngày dài là các tín hiệu thường gặp. Với da đang viêm mụn nhiều, đỏ rát hoặc bong tróc, nên ưu tiên phục hồi trước để tránh làm hàng rào bảo vệ quá tải.",
      },
      {
        heading: "Sản phẩm chủ lực",
        body:
          "Flash C Peel kết hợp Lactic Acid 10%, Mandelic Acid, Phytic Acid và DMAE. Điểm nổi bật là khả năng tự trung hòa, giúp trải nghiệm peel êm hơn và hạn chế bong tróc mạnh so với nhiều peel truyền thống. C Perfect / Global Perfect Serum bổ sung Vitamin C hàm lượng cao, Ferulic Acid và Vitamin E để tăng khả năng chống oxy hóa và hỗ trợ cải thiện sắc da.",
      },
      {
        heading: "Cơ chế tác động",
        body:
          "DMAE phối hợp với các acid dịu nhẹ để hỗ trợ cải thiện cảm giác chảy xệ bên dưới biểu bì, trong khi Lactic Acid và Mandelic Acid giúp làm mịn bề mặt theo cách tương đối êm. Vitamin C giúp trung hòa gốc tự do, đồng thời hỗ trợ quá trình tổng hợp collagen và elastin để da đầy đặn, sáng khỏe và có độ phản chiếu tốt hơn.",
      },
      {
        heading: "Vì sao peel căng bóng cần đi cùng chống oxy hóa?",
        body:
          "Bề mặt da mịn hơn giúp ánh sáng phản chiếu đều hơn, tạo hiệu ứng căng bóng. Tuy nhiên, nếu da tiếp tục chịu stress oxy hóa từ tia UV, ô nhiễm và thiếu ngủ, độ sáng này khó duy trì lâu. Nhóm Vitamin C, Ferulic Acid và Vitamin E hỗ trợ bảo vệ da trước gốc tự do, nhờ đó kết quả sau peel có nền duy trì tốt hơn.",
      },
      {
        heading: "Chăm sóc tại nhà sau buổi peel",
        body:
          "Trong vài ngày đầu, routine nên gọn: làm sạch dịu nhẹ, serum phục hồi hoặc chống oxy hóa theo hướng dẫn, kem dưỡng và chống nắng. Không nên thêm tẩy tế bào chết, retinoid hoặc nhiều sản phẩm làm sáng cùng lúc. Khi da đã êm, có thể quay lại routine chống lão hóa theo tần suất được cá nhân hóa.",
      },
      {
        heading: "Ai nên cân nhắc liệu trình này?",
        body:
          "Phù hợp với làn da xỉn màu, bề mặt sần nhẹ, thiếu độ bóng hoặc bắt đầu có dấu hiệu lão hóa sớm. Người thường xuyên trang điểm, làm việc trong môi trường điều hòa hoặc có lịch sinh hoạt khiến da kém rạng rỡ cũng có thể hưởng lợi từ liệu trình này. Với da đang kích ứng, đỏ rát hoặc bong tróc, nên phục hồi nền da trước khi thực hiện peel.",
      },
      {
        heading: "Kỳ vọng kết quả thực tế",
        body:
          "Sau một buổi, da có thể trông mịn và sáng hơn, nhưng độ đàn hồi và nếp mảnh cần thời gian để cải thiện. Kết quả bền hơn khi liệu trình được lặp lại theo chu kỳ phù hợp và đi cùng chống nắng, ngủ đủ, dưỡng ẩm đều. Mục tiêu nên là da khỏe, bóng có kiểm soát và ít xỉn màu hơn, không phải bong tróc mạnh để thấy hiệu quả.",
      },
    ],
  },
  {
    id: 7,
    slug: "lieu-trinh-dieu-tiet-dau-sach-sau-mun-viem",
    tag: "LIỆU TRÌNH CHĂM DA",
    title: "LIỆU TRÌNH ĐIỀU TIẾT DẦU & SẠCH SÂU MỤN VIÊM",
    desc: "Pure Treatment được thiết kế cho nền da dầu mụn, tập trung làm sạch bít tắc, điều tiết bã nhờn và hỗ trợ giảm viêm.",
    gradient: "linear-gradient(135deg, #F7F3EF 0%, #72383D 100%)",
    image: "https://4e570zq8og.ucarecd.net/05dbb4f0-e868-417e-819c-9ff4663e56d0/-/preview/",
    readTime: "7 phút đọc",
    intro:
      "Da dầu mụn thường gặp cùng lúc nhiều vấn đề: bã nhờn nhiều, lỗ chân lông bít tắc, mụn viêm dai dẳng và đỏ sau mụn. Pure Treatment tập trung xử lý từ nang lông đến hệ vi sinh bề mặt da, đồng thời giữ lại phần rất quan trọng của điều trị mụn: phục hồi đủ để da không bị khô căng, kích ứng và bùng viêm ngược.",
    sections: [
      {
        heading: "Pure Treatment dành cho nền da nào?",
        body:
          "Liệu trình phù hợp với da dầu, dễ bít tắc, mụn viêm tái phát hoặc có nhiều mụn ẩn đi kèm đỏ sau viêm. Những nền da thường bóng dầu nhanh, lỗ chân lông dễ nghẽn, trang điểm dễ xuống nền hoặc có cảm giác sần dưới da cũng có thể cân nhắc. Mục tiêu là làm sạch sâu nhưng vẫn giữ nền da đủ ổn định để phục hồi sau điều trị.",
      },
      {
        heading: "Vì sao da dầu mụn không nên chỉ làm khô?",
        body:
          "Làm khô da quá mức có thể tạo cảm giác bớt dầu tạm thời, nhưng hàng rào bảo vệ yếu đi sẽ khiến da dễ đỏ, dễ rát và có thể tiết dầu bù nhiều hơn. Một liệu trình mụn tốt cần xử lý bít tắc, kiểm soát vi khuẩn, giảm viêm và vẫn giữ độ ẩm cần thiết để da lành thương tốt.",
      },
      {
        heading: "Sản phẩm chủ lực",
        body:
          "Pure Peel / Pure Peel Plus kết hợp Salicylic Acid, Azelaic Acid và Pyruvic Acid. Dòng Plus có mức pH thấp, thường phù hợp với xử lý chuyên nghiệp tại cơ sở. Pure Perfect Serum & Pure Repair Cream là bộ đôi duy trì giúp kháng khuẩn, cân bằng hệ vi sinh tại nhà và hỗ trợ da hồi phục sau giai đoạn làm sạch sâu.",
      },
      {
        heading: "Cơ chế tác động",
        body:
          "Salicylic Acid là BHA thân dầu nên có khả năng đi sâu vào nang lông, hỗ trợ dọn keratin dư thừa và bã nhờn. Azelaic Acid góp phần kiểm soát C. acnes, giảm đỏ và hỗ trợ cải thiện dấu vết sau mụn. Pyruvic Acid bổ sung tác động làm mới bề mặt và hỗ trợ cải thiện kết cấu da, đặc biệt ở những vùng sần do bít tắc kéo dài.",
      },
      {
        heading: "Một buổi chăm sóc thường tập trung vào điều gì?",
        body:
          "Chuyên gia thường đánh giá mức độ dầu, loại mụn, vùng bít tắc và độ nhạy cảm trước khi chọn cường độ peel. Với da đang nhiều mụn viêm, ưu tiên là giảm viêm và làm sạch có kiểm soát. Với da chủ yếu mụn ẩn, liệu trình có thể tập trung hơn vào thông thoáng nang lông và hỗ trợ đẩy nhân mụn theo nhịp an toàn.",
      },
      {
        heading: "Lưu ý khi chăm sóc tại nhà",
        body:
          "Không nên làm khô da quá mức bằng nhiều sản phẩm trị mụn cùng lúc. Hãy duy trì làm sạch dịu nhẹ, phục hồi hàng rào bảo vệ, chống nắng và tuân thủ tần suất hoạt chất theo hướng dẫn chuyên gia. Nếu đang dùng benzoyl peroxide, retinoid hoặc thuốc bôi kê đơn, cần báo trước để tránh chồng hoạt chất gây kích ứng.",
      },
      {
        heading: "Dấu hiệu cần giảm cường độ",
        body:
          "Da đỏ rát kéo dài, bong mảng lớn, đau khi bôi kem dưỡng hoặc nổi thêm nhiều mụn viêm bất thường là các tín hiệu cần giảm tần suất hoạt chất. Trong giai đoạn này, nên quay về routine phục hồi gồm sữa rửa mặt dịu nhẹ, kem dưỡng, chống nắng và sản phẩm điều trị được chuyên gia giữ lại.",
      },
      {
        heading: "Kỳ vọng kết quả thực tế",
        body:
          "Mụn viêm có thể dịu dần theo từng giai đoạn, còn mụn ẩn và bít tắc thường cần thời gian để xử lý. Sau liệu trình, da lý tưởng là ít nghẽn hơn, bề mặt sạch hơn, dầu được kiểm soát tốt hơn và vết đỏ sau mụn giảm dần. Tính đều đặn trong chăm sóc tại nhà quyết định rất lớn đến việc mụn có tái phát hay không.",
      },
    ],
  },
];

export const getBlogPost = (slug: string) =>
  blogPosts.find((post) => post.slug === slug);
