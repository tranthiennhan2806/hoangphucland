export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  tag: string;
  blocks: Block[];
};

export const POSTS: Post[] = [
  {
    slug: "gia-nhap-hoang-phuc-but-pha-thu-nhap",
    title: "Thiên Khôi tuyển dụng – Gia nhập Hoàng Phúc, bứt phá thu nhập",
    excerpt:
      "Đầu khách – đầu chủ mảng cho thuê. Hoa hồng cạnh tranh 55%, đào tạo chuyên sâu, môi trường chuyên nghiệp và minh bạch.",
    date: "2026-12-01",
    tag: "Tuyển dụng",
    blocks: [
      {
        type: "p",
        text: "Bạn đang tìm kiếm một môi trường làm việc năng động, thu nhập hấp dẫn và cơ hội phát triển bản thân? Hoàng Phúc Land thuộc Thiên Khôi Group đang mở rộng đội ngũ Sale bất động sản nhà phố, mảng cho thuê (đầu khách – đầu chủ).",
      },
      { type: "h2", text: "4 giá trị nổi bật khi gia nhập Hoàng Phúc" },
      {
        type: "ul",
        items: [
          "Đội ngũ đông đảo: cùng nhau hỗ trợ, đồng hành và phát triển.",
          "Thu nhập hấp dẫn: hoa hồng cạnh tranh 55%, nhiều cơ hội gia tăng thu nhập.",
          "Đào tạo chuyên sâu: được đào tạo bài bản, nâng tầm kỹ năng thực chiến.",
          "Môi trường chuyên nghiệp: minh bạch, hỗ trợ tối đa, cùng nhau chinh phục mục tiêu.",
        ],
      },
      {
        type: "p",
        text: "Đừng chờ cơ hội đến, hãy chủ động tạo nên cơ hội cho chính mình! Điền form ứng tuyển ngay trên trang chủ hoặc liên hệ hotline 0921.638.399 để được tư vấn.",
      },
    ],
  },
  {
    slug: "tuyen-cong-tac-vien-sale-bds-thu-nhap-cao",
    title: "Tuyển cộng tác viên Sale BĐS – Thời gian linh động, thu nhập cao",
    excerpt:
      "Thu nhập mỗi giao dịch từ 35,5 triệu trở lên, chia tiền trong 24h. Không cần kinh nghiệm, đào tạo miễn phí, không thu phí tham gia.",
    date: "2026-12-03",
    tag: "Tuyển dụng",
    blocks: [
      {
        type: "p",
        text: "Hoàng Phúc Land tuyển cộng tác viên Sale bất động sản với thời gian làm việc tự do và thu nhập cao. Bạn hoàn toàn không cần kinh nghiệm, công ty đào tạo miễn phí từ đầu.",
      },
      { type: "h2", text: "Điểm nổi bật" },
      {
        type: "ul",
        items: [
          "Thu nhập mỗi giao dịch từ 35,5 triệu đồng trở lên, chia tiền trong vòng 24 giờ.",
          "Không cần kinh nghiệm, đào tạo miễn phí online (Zoom) hoặc trực tiếp tại trụ sở.",
          "Lịch đào tạo: 3 buổi gồm sáng Thứ 3, chiều Thứ 6 và sáng Thứ 7.",
          "Không thu phí tham gia.",
          "Làm đúng quy trình được đào tạo, thường phát sinh giao dịch trong 1–2 tháng đầu.",
        ],
      },
      { type: "h2", text: "Quyền lợi hấp dẫn" },
      {
        type: "ul",
        items: [
          "Tặng 2 triệu đồng/tháng để đăng tin.",
          "Hưởng 4 loại bảo hiểm: Tai nạn, Hoa hồng, Tín nhiệm, Nhân thọ.",
          "Hỗ trợ sửa xe đến 10 triệu đồng.",
          "Được dẫn dắt tận tâm từ đội ngũ giàu kinh nghiệm.",
          "Môi trường tích cực, đoàn kết như một gia đình.",
          "Thưởng thêm theo năng lực và thành tích đội nhóm; du lịch cùng các giải thưởng của công ty.",
        ],
      },
    ],
  },
  {
    slug: "quyen-loi-va-che-do-cong-tac-vien-hoang-phuc",
    title: "Giải đáp: Công việc, thu nhập và quyền lợi của cộng tác viên Hoàng Phúc",
    excerpt:
      "Công việc không có lương cứng mà tính theo hoa hồng chốt sale. Cùng tìm hiểu cách tính thu nhập, bảo hiểm và các chế độ đãi ngộ.",
    date: "2026-12-06",
    tag: "Hỏi đáp",
    blocks: [
      {
        type: "p",
        text: "Đây là công việc có thời gian tự do và thu nhập cao. Bạn được đào tạo miễn phí tại trụ sở chính hoặc có thể chọn học online qua Zoom.",
      },
      { type: "h2", text: "Thu nhập được tính như thế nào?" },
      {
        type: "p",
        text: "Do thời gian không ràng buộc và công việc không trả lương cứng như một số công ty khác, thu nhập được tính theo hoa hồng sản phẩm chốt sale. Hoa hồng thấp nhất là 35,5 triệu đồng/giao dịch và được chia tiền ngay trong 24 giờ.",
      },
      { type: "h2", text: "Công ty hỗ trợ những gì?" },
      {
        type: "ul",
        items: [
          "Công ty chi trực tiếp 2 triệu đồng/tháng vào tài khoản web để bạn đăng tin.",
          "4 loại bảo hiểm của công ty: Tai nạn, Hoa hồng, Tín nhiệm, Nhân thọ, duy trì đến khi bạn ngưng công việc.",
          "1 bảo hiểm sức khỏe bên Dai-ichi: sau khi đăng ký được sử dụng 1 năm; nếu bạn tạm ngưng công việc, bảo hiểm vẫn còn hiệu lực.",
          "Được hỗ trợ từ các anh chị giàu kinh nghiệm trong đội nhóm.",
          "Đãi ngộ thưởng theo đội nhóm và thưởng thêm theo thành tích tốt.",
          "Môi trường tích cực, xây dựng, gắn bó như một gia đình.",
        ],
      },
      {
        type: "p",
        text: "Nhắc lại: bạn hoàn toàn không mất phí khi tham gia. Thông thường người mới sẽ có giao dịch trong 1–2 tháng đầu nếu làm đúng cách được đào tạo.",
      },
    ],
  },
  {
    slug: "ky-gui-nha-pho-cho-thue-tai-hoang-phuc",
    title: "Ký gửi nhà phố cho thuê tại Hoàng Phúc – Nhanh, minh bạch, an tâm",
    excerpt:
      "Chủ nhà chỉ cần cung cấp thông tin, hình ảnh nhà và giấy tờ để đội ngũ Hoàng Phúc đối chiếu và triển khai cho thuê.",
    date: "2026-12-09",
    tag: "Ký gửi",
    blocks: [
      {
        type: "p",
        text: "Nếu bạn là chủ nhà phố muốn tìm khách thuê nhanh và uy tín, hãy ký gửi bất động sản cho Hoàng Phúc Land. Đội ngũ đông đảo, quy trình minh bạch giúp rút ngắn thời gian tìm khách.",
      },
      { type: "h2", text: "Chủ nhà cần chuẩn bị" },
      {
        type: "ul",
        items: [
          "Họ tên, số điện thoại và phường nơi có nhà.",
          "Hình ảnh thực tế của căn nhà.",
          "Giấy tờ nhà (sổ hồng) và CCCD chủ sở hữu để đối chiếu thông tin.",
        ],
      },
      {
        type: "p",
        text: "Thông tin và hình ảnh giấy tờ chỉ được dùng để đối chiếu và xác minh chính chủ. Bạn có thể điền form ở tab Ký gửi BĐS hoặc gọi hotline 0921.638.399.",
      },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
