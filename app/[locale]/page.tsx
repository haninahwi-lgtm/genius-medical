
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

type HomeProps = {
  params: Promise<{ locale: string }>;
};

type Locale = "en" | "ar";

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;
  const currentLocale: Locale = locale === "ar" ? "ar" : "en";
  const isArabic = currentLocale === "ar";
  const localizedPath = isArabic ? "/ar" : "";

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "home",
  });

  const featuredProducts = [
    products.find((product) => product.slug === "electric-icu-bed"),
    products.find((product) => product.slug === "patient-monitor"),
    products.find((product) => product.slug === "wheelchair"),
    products.find((product) => product.slug === "soundsleep-cpap"),
  ].filter((product) => product !== undefined);

  const audiences = isArabic
    ? [
        {
          title: "المستشفيات والعيادات",
          description: "معدات ومستلزمات طبية لدعم رعاية المرضى والمنشآت الصحية.",
        },
        {
          title: "الممارسون الصحيون",
          description: "معدات ومستلزمات عملية للأطباء والممرضين وغيرهم من المختصين الصحيين.",
        },
        {
          title: "المدارس والأندية الرياضية",
          description: "مستلزمات الرعاية الصحية والإسعافات الأولية للمدارس والأندية الرياضية.",
        },
        {
          title: "الرعاية الصحية المنزلية",
          description: "معدات ومستلزمات تدعم احتياجات الرعاية الصحية في المنزل.",
        },
        {
          title: "مراكز التأهيل",
          description: "معدات طبية وتأهيلية لبيئات الرعاية والتعافي.",
        },
        {
          title: "المؤسسات والمنظمات",
          description: "مستلزمات ومعدات صحية تلبي احتياجات المؤسسات وبيئات العمل.",
        },
      ]
    : [
        {
          title: "Hospitals & Clinics",
          description:
            "Medical equipment and supplies to support patient care and healthcare facilities.",
        },
        {
          title: "Healthcare Professionals",
          description:
            "Practical equipment and supplies for doctors, nurses, and other healthcare professionals.",
        },
        {
          title: "Schools & Sports Clubs",
          description:
            "Healthcare and first-aid supplies for schools, sports clubs, and active organizations.",
        },
        {
          title: "Home Healthcare",
          description:
            "Equipment and supplies that support healthcare needs at home.",
        },
        {
          title: "Rehabilitation Centers",
          description:
            "Medical and rehabilitation equipment for care and recovery environments.",
        },
        {
          title: "Organizations",
          description:
            "Healthcare supplies and equipment for organizations with medical and workplace needs.",
        },
      ];

  const benefits = isArabic
    ? [
        {
          icon: "✓",
          title: "الجودة والعملية",
          description:
            "معدات ومستلزمات طبية مختارة لتلبية الاحتياجات العملية في مختلف البيئات.",
        },
        {
          icon: "+",
          title: "مصادر توريد موثوقة",
          description:
            "نساعدك في العثور على المنتجات المناسبة لاحتياجاتك من المعدات والمستلزمات الصحية.",
        },
        {
          icon: "★",
          title: "دعم احترافي",
          description:
            "نقدم المساعدة بشأن معلومات المنتجات وتوفرها والخيارات المناسبة لاحتياجاتك.",
        },
        {
          icon: "SA",
          title: "نخدم المملكة العربية السعودية",
          description:
            "من مقرنا في الدمام، ندعم المنشآت الصحية والمؤسسات واحتياجات الرعاية المنزلية في جميع أنحاء المملكة.",
        },
      ]
    : [
        {
          icon: "✓",
          title: "Quality & Practicality",
          description:
            "Medical equipment and healthcare supplies selected for practical needs across different environments.",
        },
        {
          icon: "+",
          title: "Reliable Sourcing",
          description:
            "Support with finding suitable products for your equipment and healthcare supply requirements.",
        },
        {
          icon: "★",
          title: "Professional Support",
          description:
            "Assistance with product information, availability, and identifying options for your needs.",
        },
        {
          icon: "SA",
          title: "Serving Saudi Arabia",
          description:
            "Based in Dammam, we support healthcare facilities, organizations, and home-care needs across Saudi Arabia.",
        },
      ];

  return (
    <>
      <Header />

      <main
        dir={isArabic ? "rtl" : "ltr"}
        lang={currentLocale}
        className="pt-28"
      >
        {/* HERO SECTION */}
        <section
          className="relative h-screen bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero.avif')" }}
        >
          <div className="absolute inset-0 bg-black/45" />

          <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 sm:px-8">
            <div className="max-w-2xl">
              <h1 className="animate-fade-up text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                {isArabic ? (
                  <>
                    المعدات والمستلزمات
                    <br />
                    الطبية التي يمكنك الوثوق بها
                  </>
                ) : (
                  <>
                    Medical Equipment
                    <br />
                    Supplies You Can Trust
                  </>
                )}
              </h1>

              <p className="mt-6 text-base text-gray-200 sm:mt-8 sm:text-xl">
                {isArabic
                  ? "نوفر معدات طبية ومستلزمات رعاية صحية عالية الجودة للمستشفيات والعيادات والمدارس والأندية الرياضية والرعاية المنزلية ومراكز التأهيل وغيرها من المؤسسات."
                  : "Premium medical equipment and healthcare supplies for hospitals, clinics, schools, sports clubs, home healthcare, rehabilitation centers, and other organizations."}
              </p>

              <div className="mt-10 flex flex-wrap gap-5">
                <Link
                  href={`${localizedPath}/products`}
                  className="rounded-xl bg-purple-700 px-8 py-4 font-semibold text-white transition hover:bg-purple-800"
                >
                  {isArabic ? "استعرض المنتجات" : "Explore Products"}
                </Link>

                <Link
                  href={`${localizedPath}/contact`}
                  className="rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-purple-700"
                >
                  {isArabic ? "تواصل معنا" : "Contact Us"}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* WHO WE SERVE */}
        <section className="bg-gray-100 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
                {isArabic ? "من نخدم" : "Who We Serve"}
              </h2>

              <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-gray-600">
                {isArabic
                  ? "نوفر المعدات الطبية ومستلزمات الرعاية الصحية للمنشآت الصحية والمختصين والمؤسسات والأفراد في جميع أنحاء المملكة العربية السعودية."
                  : "We provide medical equipment and healthcare supplies for healthcare facilities, professionals, organizations, and individuals across Saudi Arabia."}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {audiences.map((audience) => (
                <div
                  key={audience.title}
                  className="rounded-2xl bg-white p-7 shadow-lg"
                >
                  <h3 className="text-xl font-bold text-purple-700">
                    {audience.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {audience.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUR PRODUCTS */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="mb-12 text-center">
              <p className="font-semibold uppercase tracking-wider text-purple-700">
                {isArabic ? "منتجاتنا" : "Our Products"}
              </p>

              <h2 className="mt-3 text-4xl font-bold text-gray-900 sm:text-5xl">
                {isArabic
                  ? "المعدات الطبية ومستلزمات الرعاية الصحية"
                  : "Medical Equipment & Healthcare Supplies"}
              </h2>

              <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-gray-600">
                {isArabic
                  ? "استكشف مجموعة مختارة من المعدات الطبية ومستلزمات الرعاية الصحية التي نوفرها لتلبية مختلف احتياجات الرعاية الصحية والمؤسسات."
                  : "Explore a selection of medical equipment and healthcare supplies that we can provide for different healthcare and organizational needs."}
              </p>
            </div>

            {/* Featured Products */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.slug}
                  name={isArabic ? product.nameAr : product.name}
                  image={product.image}
                  description={
                    isArabic
                      ? product.shortDescriptionAr
                      : product.shortDescription
                  }
                  link={`${localizedPath}/products/${product.slug}`}
                  locale={currentLocale}
                />
              ))}
            </div>

            {/* View All Products */}
            <div className="mt-12 text-center">
              <Link
                href={`${localizedPath}/products`}
                className="inline-block rounded-xl bg-purple-700 px-8 py-4 font-semibold text-white transition hover:bg-purple-800"
              >
                {isArabic ? "عرض جميع المنتجات" : "View All Products"}
              </Link>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE GENIUS MEDICAL */}
        <section className="bg-gray-100 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
                {isArabic
                  ? "لماذا تختار العبقرية الطبية؟"
                  : "Why Choose Genius Medical?"}
              </h2>

              <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-gray-600">
                {isArabic
                  ? "نسعى إلى تسهيل الحصول على المعدات الطبية ومستلزمات الرعاية الصحية بطريقة عملية وموثوقة."
                  : "We aim to make sourcing medical equipment and healthcare supplies straightforward, practical, and dependable."}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-2xl bg-white p-7 shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-2xl font-bold text-purple-700">
                    {benefit.icon}
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-gray-900">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT CALL TO ACTION */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {isArabic
                ? "هل تبحث عن معدات طبية أو مستلزمات رعاية صحية؟"
                : "Looking for Medical Equipment or Healthcare Supplies?"}
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-600">
              {isArabic
                ? "تواصل مع فريقنا للحصول على معلومات المنتجات ومعرفة مدى توفرها والمساعدة في اختيار المعدات والمستلزمات المناسبة لاحتياجاتك."
                : "Contact our team for product information, availability, and help finding suitable equipment and supplies for your needs."}
            </p>

            <div className="mt-8">
              <Link
                href={`${localizedPath}/contact`}
                className="inline-block rounded-xl bg-purple-700 px-8 py-4 font-semibold text-white transition hover:bg-purple-800"
              >
                {isArabic ? "تواصل معنا" : "Get in Touch"}
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
