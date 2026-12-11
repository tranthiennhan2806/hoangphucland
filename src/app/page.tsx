import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ApplyForm from "@/components/ApplyForm";
import JsonLd from "@/components/JsonLd";
import TeamCarousel from "@/components/TeamCarousel";
import { POSTS, formatDate } from "@/lib/posts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: SITE.title },
  description: SITE.description,
  alternates: { canonical: "/" },
};

const VALUES = [
  { icon: "🤝", title: "Đội ngũ đông đảo", text: "Cùng nhau hỗ trợ, đồng hành và phát triển." },
  { icon: "💰", title: "Thu nhập hấp dẫn", text: "Hoa hồng cạnh tranh 55%, cơ hội gia tăng thu nhập." },
  { icon: "🎓", title: "Đào tạo chuyên sâu", text: "Đào tạo bài bản, nâng tầm kỹ năng thực chiến." },
  { icon: "🏆", title: "Môi trường chuyên nghiệp", text: "Minh bạch, hỗ trợ tối đa, cùng chinh phục mục tiêu." },
];

const PERKS = [
  "Thu nhập mỗi giao dịch từ 35,5 triệu trở lên – chia tiền trong 24h",
  "Không cần kinh nghiệm – đào tạo miễn phí online hoặc tại trụ sở",
  "Tặng 2 triệu/tháng để đăng tin",
  "4 loại bảo hiểm: Tai nạn – Hoa hồng – Tín nhiệm – Nhân thọ",
  "Bảo hiểm sức khỏe Dai-ichi (còn hiệu lực khi tạm ngưng công việc)",
  "Hỗ trợ sửa xe đến 10 triệu đồng",
  "Dẫn dắt tận tâm từ đội ngũ giàu kinh nghiệm",
  "Thưởng theo năng lực, thành tích đội nhóm, du lịch & giải thưởng công ty",
];

const STEPS = [
  { n: "01", title: "Đăng ký", text: "Điền form ngắn gọn chỉ với 5 thông tin." },
  { n: "02", title: "Được tư vấn", text: "Hoàng Phúc liên hệ giải đáp và xếp lịch đào tạo." },
  { n: "03", title: "Đào tạo miễn phí", text: "3 buổi: Sáng T3 – Chiều T6 – Sáng T7 (online qua Zoom hoặc tại trụ sở)." },
  { n: "04", title: "Ra giao dịch", text: "Làm đúng quy trình, thường có giao dịch trong 1–2 tháng đầu." },
];

const FAQ = [
  {
    q: "Tôi chưa có kinh nghiệm bất động sản có làm được không?",
    a: "Được. Công việc không yêu cầu kinh nghiệm, bạn được đào tạo miễn phí online qua Zoom hoặc trực tiếp tại trụ sở với 3 buổi: Sáng Thứ 3, Chiều Thứ 6 và Sáng Thứ 7.",
  },
  {
    q: "Thu nhập của Sale bất động sản nhà phố tại Hoàng Phúc là bao nhiêu?",
    a: "Công việc không có lương cứng mà tính theo hoa hồng chốt sale. Hoa hồng cạnh tranh 55%, thu nhập mỗi giao dịch từ 35,5 triệu đồng trở lên và được chia tiền trong vòng 24 giờ.",
  },
  {
    q: "Tham gia có mất phí không?",
    a: "Hoàn toàn không. Hoàng Phúc không thu phí tham gia, đào tạo miễn phí và còn tặng 2 triệu đồng/tháng để đăng tin.",
  },
  {
    q: "Bao lâu thì có giao dịch đầu tiên?",
    a: "Nếu làm đúng cách được đào tạo, người mới thường có giao dịch trong 1–2 tháng đầu. Kết quả thực tế phụ thuộc vào sự nỗ lực của mỗi người.",
  },
  {
    q: "Quyền lợi bảo hiểm gồm những gì?",
    a: "Gồm 4 loại bảo hiểm của công ty: Tai nạn, Hoa hồng, Tín nhiệm, Nhân thọ, duy trì đến khi bạn ngưng công việc; cùng 1 bảo hiểm sức khỏe Dai-ichi sử dụng 1 năm sau khi đăng ký.",
  },
  {
    q: "Thời gian làm việc có linh động không?",
    a: "Có. Thời gian làm việc tự do, không ràng buộc, chỉ cần tham gia 3 buổi đào tạo ban đầu.",
  },
];

const jobLd = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: "Sale / Cộng tác viên Bất động sản nhà phố (mảng cho thuê)",
  description:
    "<p>Hoàng Phúc Land – Thiên Khôi Group tuyển Sale/Cộng tác viên bất động sản nhà phố, mảng cho thuê (đầu khách – đầu chủ). Hoa hồng 55%, thu nhập mỗi giao dịch từ 35,5 triệu đồng, chia tiền trong 24h. Không cần kinh nghiệm, đào tạo miễn phí, không thu phí tham gia.</p><ul><li>Tặng 2 triệu/tháng đăng tin</li><li>4 loại bảo hiểm + bảo hiểm sức khỏe Dai-ichi</li><li>Hỗ trợ sửa xe đến 10 triệu</li><li>Thời gian linh động</li></ul>",
  datePosted: "2026-12-01",
  validThrough: "2027-06-30T23:59",
  employmentType: ["CONTRACTOR", "PART_TIME", "FULL_TIME"],
  hiringOrganization: {
    "@type": "Organization",
    name: SITE.name,
    sameAs: SITE.url,
    logo: `${SITE.url}/images/logo.jpg`,
  },
  jobLocation: {
    "@type": "Place",
    address: { "@type": "PostalAddress", addressRegion: "Thành phố Hồ Chí Minh", addressCountry: "VN" },
  },
  baseSalary: {
    "@type": "MonetaryAmount",
    currency: "VND",
    value: { "@type": "QuantitativeValue", minValue: 35500000, unitText: "MONTH" },
  },
  industry: "Bất động sản",
  directApply: true,
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={[jobLd, faqLd]} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          className="absolute inset-0 opacity-30"
          style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #c99a2e55, transparent 45%), radial-gradient(circle at 85% 80%, #b3222a55, transparent 40%)" }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="inline-block rounded-full border border-gold/50 bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-light">
              🔥 Thiên Khôi tuyển dụng • Mảng bán và thuê
            </p>
            <h1 className="mt-5 font-serif text-4xl font-extrabold leading-[1.15] sm:text-5xl">
              Tuyển Sale Bất động sản Nhà phố –{" "}
              <span className="gold-text">Gia nhập Hoàng Phúc, bứt phá thu nhập</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/75">
              Đầu khách – đầu chủ mảng thuê. Hoa hồng <strong className="text-gold-light">55%</strong>, thu nhập từ{" "}
              <strong className="text-gold-light">35,5 triệu/giao dịch</strong>, chia tiền trong 24h.
            </p>
            <p className="mt-5 max-w-xl text-lg text-white/75">
              Đầu khách – đầu chủ mảng bán. Hoa hồng ít nhất <strong className="text-gold-light">35,5 triệu/giao dịch</strong>, chia tiền trong 24h. Không cần kinh nghiệm –
              đào tạo miễn phí – không thu phí tham gia.
            </p>
            <p className="mt-5 max-w-xl text-lg text-white/75">
              Không cần kinh nghiệm – đào tạo miễn phí – không thu phí tham gia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#ung-tuyen" className="btn-gold">🚀 Ứng tuyển ngay</a>
              <a href={`tel:${SITE.phone}`} className="btn-outline">📞 {SITE.phoneDisplay}</a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
              <li>✔ Không cần kinh nghiệm</li>
              <li>✔ Thời gian linh động</li>
              <li>✔ 4 loại bảo hiểm</li>
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            {/* Layer sau: banner doi-ngu.jpg mờ + gradient overlay */}
            <div className="absolute inset-0 -z-10 scale-110 overflow-hidden rounded-[2rem]">
              <Image
                src="/images/doi-ngu.jpg"
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 512px"
                className="object-cover opacity-40"
                aria-hidden
              />
              <div className="absolute inset-0 bg-gradient-to-br from-ink/70 via-ink/40 to-brand-red/40" />
            </div>

            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-gold/40 to-brand-red/30 blur-2xl" />
            <Image
              src="/images/logo.jpg"
              alt="Logo Hoàng Phúc – chim phượng hoàng vàng trên khiên HP"
              width={512}
              height={512}
              priority
              className="relative w-full rounded-[2rem] ring-1 ring-gold/40"
            />
          </div>
        </div>
      </section>

      {/* GIÁ TRỊ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="gia-tri">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-gold-dark">Tại sao chọn Hoàng Phúc</p>
          <h2 id="gia-tri" className="section-title mt-2">4 giá trị nổi bật</h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <article key={v.title} className="rounded-2xl border border-gold/20 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-2xl">{v.icon}</div>
              <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
              <p className="mt-1.5 text-sm text-ink/70">{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* THU NHẬP + QUYỀN LỢI */}
      <section className="bg-ink text-white" aria-labelledby="quyen-loi">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-sm font-bold uppercase tracking-widest text-gold-light">Thu nhập</p>
            <h2 id="quyen-loi" className="section-title mt-2">
              Từ <span className="gold-text">35,5 triệu</span> mỗi giao dịch
            </h2>
            <p className="mt-4 text-white/70">
              Công việc thời gian tự do, không lương cứng – thu nhập tính theo hoa hồng chốt sale, chia tiền liền trong 24h.
              Hoa hồng cạnh tranh <strong className="text-gold-light">55%</strong>.
            </p>
            <div className="mt-6 rounded-2xl border border-gold/30 bg-white/5 p-5">
              <p className="font-serif text-xl font-bold text-gold-light">🌟 Không thu phí tham gia</p>
              <p className="mt-1 text-sm text-white/70">Làm đúng cách, thường có giao dịch trong 1–2 tháng đầu.</p>
            </div>
          </div>
          <div className="lg:col-span-3">
            <h3 className="text-lg font-bold">✨ Quyền lợi hấp dẫn</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {PERKS.map((p) => (
                <li key={p} className="flex gap-3 rounded-xl bg-white/5 p-4 text-sm text-white/85">
                  <span className="mt-0.5 text-gold-light">✔</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* QUY TRÌNH */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="quy-trinh">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-gold-dark">Lộ trình</p>
          <h2 id="quy-trinh" className="section-title mt-2">4 bước bắt đầu</h2>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.n} className="relative rounded-2xl bg-white p-6 shadow-sm">
              <span className="font-serif text-5xl font-extrabold text-gold/30">{s.n}</span>
              <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-ink/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ĐỘI NGŨ */}
      <section className="bg-sand" aria-labelledby="doi-ngu">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-gold-dark">Đội ngũ</p>
            <h2 id="doi-ngu" className="section-title mt-2">Cùng nhau như một gia đình</h2>
            <p className="mx-auto mt-3 max-w-2xl text-ink/70">
              Môi trường tích cực – đoàn kết, được dẫn dắt tận tâm bởi những anh chị giàu kinh nghiệm.
            </p>
          </div>
          <div className="mt-10">
            <TeamCarousel />
          </div>
        </div>
      </section>

      {/* FORM */}
      <section id="ung-tuyen" className="bg-gradient-to-b from-ink to-ink-soft py-16 text-white" aria-labelledby="form-title">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div className="lg:sticky lg:top-24">
            <p className="text-sm font-bold uppercase tracking-widest text-gold-light">Ứng tuyển</p>
            <h2 id="form-title" className="section-title mt-2">
              Đừng chờ cơ hội đến, hãy <span className="gold-text">chủ động tạo nên cơ hội</span>
            </h2>
            <p className="mt-4 text-white/70">
              Chỉ mất 1 phút. Điền thông tin, đội ngũ Hoàng Phúc sẽ liên hệ tư vấn và xếp lịch đào tạo miễn phí cho bạn.
            </p>
            <a href={`tel:${SITE.phone}`} className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-gold/40 bg-white/5 px-5 py-4">
              <span className="text-2xl">📞</span>
              <span>
                <span className="block text-xs text-white/60">Liên hệ ngay</span>
                <span className="block text-xl font-extrabold text-gold-light">{SITE.phoneDisplay}</span>
              </span>
            </a>
          </div>
          <div className="text-ink">
            <ApplyForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6" aria-labelledby="faq">
        <h2 id="faq" className="section-title text-center">Câu hỏi thường gặp</h2>
        <div className="mt-8 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-gold/20 bg-white p-5 shadow-sm open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                <h3 className="text-base font-semibold">{f.q}</h3>
                <span className="text-xl text-gold-dark transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* BÀI VIẾT */}
      <section className="bg-sand" aria-labelledby="tin-moi">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 id="tin-moi" className="section-title">Bài viết mới</h2>
            <Link href="/bai-viet" className="text-sm font-bold text-gold-dark hover:underline">Xem tất cả →</Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {POSTS.slice(0, 3).map((p) => (
              <article key={p.slug} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-lg">
                <span className="w-fit rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold-dark">{p.tag}</span>
                <h3 className="mt-3 text-lg font-bold leading-snug">
                  <Link href={`/bai-viet/${p.slug}`} className="hover:text-gold-dark">{p.title}</Link>
                </h3>
                <p className="mt-2 flex-1 text-sm text-ink/70">{p.excerpt}</p>
                <time dateTime={p.date} className="mt-4 text-xs text-ink/50">{formatDate(p.date)}</time>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}