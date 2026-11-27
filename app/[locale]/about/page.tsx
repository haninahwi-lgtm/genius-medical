
import Link from "next/link";
import Header from "../../components/Header";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  const isArabic = locale === "ar";
  const localizedPath = isArabic ? "/ar" : "";

  const content = isArabic
    ? {
        eyebrow: "من نحن",
        title: "عن العبقرية الطبية",
        intro:
          "معدات طبية موثوقة، ومستلزمات رعاية صحية، وحلول عملية للمختصين والمنشآت الصحية والمؤسسات والرعاية المنزلية.",
        mainTitle: "نساهم في تطوير الرعاية الصحية",
        paragraphs: [
          "العبقرية الطبية هي شركة سعودية متخصصة في توفير المعدات الطبية ومستلزمات الرعاية الصحية، وتهدف إلى دعم المستشفيات والعيادات والممارسين الصحيين والمؤسسات واحتياجات الرعاية المنزلية من خلال منتجات موثوقة وحلول صحية عملية.",
          "نعمل على تسهيل توفير المعدات الطبية ومستلزمات الرعاية الصحية من خلال تقديم مجموعة مختارة بعناية من المنتجات في مختلف المجالات الصحية الأساسية، مع التركيز على الجودة والعملية وخدمة العملاء.",
          "سواء كنت تجهز منشأة صحية، أو تستبدل معدات موجودة، أو توفر المستلزمات الطبية الأساسية، أو تبحث عن حلول للرعاية الصحية المنزلية والتأهيل، فإن فريقنا ملتزم بمساعدتك في العثور على المنتجات المناسبة لاحتياجاتك.",
        ],
        whyTitle: "لماذا العبقرية الطبية؟",
        whyIntro:
          "يعتمد نهجنا على الجودة والعملية وتقديم الدعم الموثوق.",
        benefits: [
          {
            icon: "✓",
            title: "الجودة والعملية",
            description:
              "معدات طبية ومستلزمات رعاية صحية مختارة بعناية لمختلف البيئات الصحية والاحتياجات الطبية اليومية.",
          },
          {
            icon: "+",
            title: "حلول الرعاية الصحية",
            description:
              "حلول للمستشفيات والعيادات والممارسين الصحيين ومراكز التأهيل والرعاية المنزلية والمدارس والأندية الرياضية وغيرها من المؤسسات.",
          },
          {
            icon: "★",
            title: "دعم احترافي",
            description:
              "هدفنا هو تسهيل العثور على المعدات الطبية ومستلزمات الرعاية الصحية وتوفيرها بطريقة واضحة وموثوقة.",
          },
          {
            icon: "SA",
            title: "نفخر بخدمة المملكة العربية السعودية",
            description:
              "من مقرنا في الدمام بالمملكة العربية السعودية، نخدم احتياجات القطاع الصحي والمؤسسات والرعاية المنزلية مع توفير الدعم المحلي.",
          },
        ],
        supplyEyebrow: "ما الذي نوفره؟",
        supplyTitle: "المعدات الطبية ومستلزمات الرعاية الصحية",
        supplyDescription:
          "ندعم مختلف احتياجات الرعاية الصحية والمؤسسات من خلال توفير المعدات والمستلزمات والمنتجات الصحية العملية.",
        ctaTitle: "هل تحتاج إلى مساعدة في العثور على المعدات أو المستلزمات المناسبة؟",
        ctaDescription:
          "فريقنا مستعد لمساعدتك في العثور على الحل المناسب لاحتياجاتك.",
        productsButton: "استعرض منتجاتنا",
        contactButton: "تواصل معنا",
      }
    : {
        eyebrow: "About Us",
        title: "About Genius Medical",
        intro:
          "Reliable medical equipment, healthcare supplies, and practical healthcare solutions for professionals, healthcare facilities, organizations, and home care.",
        mainTitle: "Supporting Better Healthcare",
        paragraphs: [
          "Genius Medical is a Saudi-based provider of medical equipment and healthcare supplies, dedicated to supporting hospitals, clinics, healthcare professionals, organizations, and home-care needs with dependable products and practical healthcare solutions.",
          "We make sourcing medical equipment and healthcare supplies simple and dependable by offering a carefully selected range of products across essential healthcare categories, with a focus on quality, practicality, and customer service.",
          "Whether you are equipping a healthcare facility, replacing existing equipment, stocking essential medical supplies, or looking for solutions for home healthcare and rehabilitation, our team is committed to helping you find the right products for your needs.",
        ],
        whyTitle: "Why Genius Medical?",
        whyIntro:
          "Our approach is built around quality, practicality, and dependable support.",
        benefits: [
          {
            icon: "✓",
            title: "Quality & Practicality",
            description:
              "Carefully selected medical equipment and healthcare supplies for a range of healthcare environments and everyday medical needs.",
          },
          {
            icon: "+",
            title: "Healthcare Solutions",
            description:
              "Solutions for hospitals, clinics, healthcare professionals, rehabilitation, home care, schools, sports clubs, and other organizations.",
          },
          {
            icon: "★",
            title: "Professional Support",
            description:
              "Our goal is to make finding and sourcing medical equipment and healthcare supplies straightforward and dependable.",
          },
          {
            icon: "SA",
            title: "Proudly Serving Saudi Arabia",
            description:
              "Based in Dammam, Saudi Arabia, serving healthcare, organizational, and home-care needs with accessible local support.",
          },
        ],
        supplyEyebrow: "What We Supply",
        supplyTitle: "Medical Equipment & Healthcare Supplies",
        supplyDescription:
          "We support a variety of healthcare and organizational needs with equipment, supplies, and practical healthcare products.",
        ctaTitle: "Need help finding the right equipment or supplies?",
        ctaDescription:
          "Our team is ready to help you find the right solution for your needs.",
        productsButton: "Explore Our Products",
        contactButton: "Contact Us",
      };

  return (
    <>
      <Header />

      <main
        dir={isArabic ? "rtl" : "ltr"}
        lang={isArabic ? "ar" : "en"}
        className="min-h-screen bg-gray-100 pb-20 pt-48 sm:pt-48"
      >
        <section className="mx-auto max-w-7xl px-6 sm:px-8">
          {/* ABOUT HERO */}
          <div className="mb-16 text-center">
            <p className="font-semibold uppercase tracking-wider text-purple-700">
              {content.eyebrow}
            </p>

            <h1 className="mt-3 text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
              {content.title}
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600 sm:text-xl">
              {content.intro}
            </p>
          </div>

          {/* MAIN ABOUT */}
          <div className="rounded-3xl bg-white p-8 shadow-lg md:p-12">
            <h2 className="mb-6 text-3xl font-bold text-purple-700">
              {content.mainTitle}
            </h2>

            <div className="space-y-6 text-lg leading-8 text-gray-600">
              {content.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* WHY GENIUS MEDICAL */}
          <div className="mt-12">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                {content.whyTitle}
              </h2>

              <p className="mt-4 text-lg text-gray-600">
                {content.whyIntro}
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {content.benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-2xl bg-white p-8 shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-2xl font-bold text-purple-700">
                    {benefit.icon}
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-gray-900">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* WHAT WE SUPPLY */}
          <div className="mt-16 text-center">
            <p className="font-semibold uppercase tracking-wider text-purple-700">
              {content.supplyEyebrow}
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              {content.supplyTitle}
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-gray-600">
              {content.supplyDescription}
            </p>
          </div>

          {/* CONTACT CTA */}
          <div className="mt-12 rounded-3xl bg-purple-50 px-8 py-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              {content.ctaTitle}
            </h2>

            <p className="mt-4 text-lg text-gray-600">
              {content.ctaDescription}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-5">
              <Link
                href={`${localizedPath}/products`}
                className="rounded-xl bg-purple-700 px-8 py-4 font-semibold text-white transition hover:bg-purple-800"
              >
                {content.productsButton}
              </Link>

              <Link
                href={`${localizedPath}/contact`}
                className="rounded-xl border border-purple-700 px-8 py-4 font-semibold text-purple-700 transition hover:bg-purple-700 hover:text-white"
              >
                {content.contactButton}
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
