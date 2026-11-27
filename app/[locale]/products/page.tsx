
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import Header from "../../components/Header";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";

type ProductsPageProps = {
  params: Promise<{ locale: string }>;
};

type Locale = "en" | "ar";

const sections = [
  { id: "disposable" },
  { id: "equipment" },
  { id: "respiratory" },
  { id: "emergency" },
];

export default async function ProductsPage({
  params,
}: ProductsPageProps) {
  const { locale } = await params;
  const currentLocale: Locale = locale === "ar" ? "ar" : "en";

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "products",
  });

  const localizedPath = currentLocale === "ar" ? "/ar" : "";
  const isArabic = currentLocale === "ar";

  return (
    <>
      <Header />

      <main
        dir={isArabic ? "rtl" : "ltr"}
        lang={currentLocale}
        className="min-h-screen bg-gray-100 pt-40 pb-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">

          {/* Page Heading */}
          <div className="mb-14 text-center">
            <p className="font-semibold uppercase tracking-wider text-purple-700">
              {t("whatWeSupply")}
            </p>

            <h1 className="mt-3 text-4xl font-bold text-gray-900 sm:text-5xl">
              {t("title")}
            </h1>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-gray-600">
              {t("description")}
            </p>

            <p className="mx-auto mt-5 max-w-2xl text-sm text-gray-500 sm:text-base">
              {t("availabilityNote")}
            </p>
          </div>

          {/* Product Sections */}
          <div className="space-y-16">
            {sections.map((section) => {
              const sectionProducts = products.filter(
                (product) => product.section === section.id
              );

              if (sectionProducts.length === 0) return null;

              return (
                <section key={section.id} id={section.id}>
                  <div className="mb-7 border-b border-gray-200 pb-4">
                    <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                      {t(`${section.id}Title`)}
                    </h2>

                    <p className="mt-2 max-w-3xl leading-7 text-gray-600">
                      {t(`${section.id}Description`)}
                    </p>
                  </div>

                  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {sectionProducts.map((product) => (
                      <ProductCard
                        key={product.slug}
                        name={
                          isArabic
                            ? product.nameAr
                            : product.name
                        }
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
                </section>
              );
            })}
          </div>

          {/* Contact / Enquiry Section */}
          <section className="mt-20 rounded-3xl bg-purple-900 px-6 py-12 text-center sm:px-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              {t("ctaTitle")}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-purple-100">
              {t("ctaDescription")}
            </p>

            <Link
              href={`${localizedPath}/contact`}
              className="mt-7 inline-block rounded-xl bg-white px-7 py-3 font-semibold text-purple-900 transition hover:bg-purple-50"
            >
              {t("ctaButton")}
            </Link>
          </section>

        </div>
      </main>
    </>
  );
}
