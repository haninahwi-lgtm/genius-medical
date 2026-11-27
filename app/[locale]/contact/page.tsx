
import Link from "next/link";
import Header from "../../components/Header";
import { getLocale, getTranslations } from "next-intl/server";

export default async function ContactPage() {
  const locale = await getLocale();
  const t = await getTranslations();

  const isArabic = locale === "ar";

  const homeLink = isArabic ? "/ar" : "/";
  const productsLink = isArabic ? "/ar/products" : "/products";

  return (
    <>
      <Header />

      <main
        dir={isArabic ? "rtl" : "ltr"}
        className="min-h-screen bg-gray-100 pt-48 pb-16 px-6"
      >
        <div className="max-w-6xl mx-auto">

          {/* Back to Home */}
          <div className="mb-8">
            <Link
              href={homeLink}
              className="text-purple-700 font-semibold hover:text-purple-900 transition"
            >
              {isArabic ? "→ " : "← "}
              {t("common.backToHome")}
            </Link>
          </div>

          {/* Page Heading */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-purple-700">
              {t("contact.title")}
            </h1>

            <p className="mt-4 text-lg text-gray-600">
              {t("contact.description")}
            </p>
          </div>

          {/* Contact Sections */}
          <div className="grid md:grid-cols-2 gap-8">

            {/* Contact Information */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {t("contact.information")}
              </h2>

              <div className="space-y-6">

                {/* Phone */}
                <div>
                  <h3 className="font-semibold text-purple-700">
                    {t("contact.phone")}
                  </h3>
                  <a
                    href="tel:+966138423946"
                    dir="ltr"
                    className="inline-block text-gray-700 hover:text-purple-700"
                  >
                    +966 13 842 3946
                  </a>
                </div>

                {/* Email */}
                <div>
                  <h3 className="font-semibold text-purple-700">
                    {t("contact.email")}
                  </h3>
                  <a
                    href="mailto:info@genius.com.sa"
                    dir="ltr"
                    className="inline-block text-gray-700 hover:text-purple-700"
                  >
                    info@genius.com.sa
                  </a>
                </div>

                {/* WhatsApp */}
                <div>
                  <h3 className="font-semibold text-purple-700">
                    {t("contact.whatsapp")}
                  </h3>
                  <a
                    href="https://wa.me/966544592923"
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-block text-gray-700 hover:text-purple-700"
                  >
                    +966 54 459 2923
                  </a>
                </div>

                {/* Address */}
                <div>
                  <h3 className="font-semibold text-purple-700">
                    {t("contact.address")}
                  </h3>
                  <p className="text-gray-700">
                    {isArabic ? (
                      <>
                        حي البادية، شارع 28
                        <br />
                        الدمام 32243
                        <br />
                        المملكة العربية السعودية
                      </>
                    ) : (
                      <>
                        Al Badiyah, 28th Street
                        <br />
                        Dammam 32243
                        <br />
                        Saudi Arabia
                      </>
                    )}
                  </p>
                </div>

                {/* Business Hours */}
                <div>
                  <h3 className="font-semibold text-purple-700">
                    {t("contact.businessHours")}
                  </h3>
                  <p className="text-gray-700">
                    {isArabic ? (
                      <>
                        السبت – الخميس: 9:00 صباحاً – 10:30 مساءً
                        <br />
                        الجمعة: 4:00 مساءً – 10:00 مساءً
                      </>
                    ) : (
                      <>
                        Saturday – Thursday: 9:00 AM – 10:30 PM
                        <br />
                        Friday: 4:00 PM – 10:00 PM
                      </>
                    )}
                  </p>
                </div>

              </div>
            </div>

            {/* Contact CTA */}
            <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col justify-center">

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {t("contact.needEquipment")}
              </h2>

              <p className="text-gray-600 mb-8">
                {t("contact.ctaDescription")}
              </p>

              <div className="flex flex-col gap-4">

                {/* WhatsApp */}
                <a
                  href="https://wa.me/966544592923"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center bg-purple-700 hover:bg-purple-800 text-white font-semibold py-4 px-6 rounded-xl transition"
                >
                  {t("contact.whatsappButton")}
                </a>

                {/* Email */}
                <a
                  href="mailto:info@genius.com.sa"
                  className="text-center border-2 border-purple-700 text-purple-700 hover:bg-purple-700 hover:text-white font-semibold py-4 px-6 rounded-xl transition"
                >
                  {t("contact.emailButton")}
                </a>

                {/* Phone */}
                <a
                  href="tel:+966138423946"
                  className="text-center border-2 border-purple-700 text-purple-700 hover:bg-purple-700 hover:text-white font-semibold py-4 px-6 rounded-xl transition"
                >
                  {t("contact.callButton")}
                </a>

              </div>
            </div>

          </div>
        </div>
      </main>
    </>
  );
}
