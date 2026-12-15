import { getTranslations } from "next-intl/server";
import { CATEGORY_KEYS, PRODUCTS } from "@/lib/product-data";
import Image from "next/image";
import { ArrowLeft, BadgeCheck, PackageCheck, Truck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import {
  CommerceExtras,
  FaqAndFooter,
} from "@/components/home/commerce-extras";

type Locale = "fa" | "en" | "ar";

const COPY = {
  fa: {
    explore: "مشاهده‌ی مجموعه‌ها",
    collections: "کالکشن‌های هیوا",
    collectionsIntro: "برای خانه‌ای که شبیه هیچ خانه‌ی دیگری نیست.",
    discover: "دیدن مجموعه",
    benefitsTitle: "خریدی مطمئن برای انتخابی خاص",
    benefits: [
      ["اصالت‌سنجی", "بررسی دقیق قدمت، کیفیت و جزئیات هر اثر"],
      ["بسته‌بندی امن", "آماده‌سازی حرفه‌ای برای رسیدن سالم به دست شما"],
      ["ارسال مطمئن", "ارسال به سراسر ایران با امکان پیگیری سفارش"],
    ],
  },
  en: {
    explore: "Explore collections",
    collections: "HIVA collections",
    collectionsIntro: "For a home unlike any other.",
    discover: "View collection",
    benefitsTitle: "Confidence in every special purchase",
    benefits: [
      [
        "Authenticity checked",
        "Every piece is reviewed for age, quality and detail",
      ],
      ["Secure packaging", "Professionally prepared to arrive safely"],
      ["Reliable delivery", "Tracked delivery across Iran"],
    ],
  },
  ar: {
    explore: "استكشف المجموعات",
    collections: "مجموعات هيوَا",
    collectionsIntro: "لبيت لا يشبه أي بيت آخر.",
    discover: "عرض المجموعة",
    benefitsTitle: "ثقة في كل اختيار مميز",
    benefits: [
      ["فحص الأصالة", "مراجعة دقيقة لعمر كل قطعة وجودتها وتفاصيلها"],
      ["تغليف آمن", "تجهيز احترافي لتصل القطعة بأمان"],
      ["توصيل موثوق", "توصيل قابل للتتبع في جميع أنحاء إيران"],
    ],
  },
} as const;

const BENEFIT_ICONS = [BadgeCheck, PackageCheck, Truck];

export async function LandingSections({ locale }: { locale: string }) {
  const copy = COPY[(locale in COPY ? locale : "fa") as Locale];
  const t = await getTranslations({ locale, namespace: "products" });

  return (
    <main className="overflow-hidden">
      <section className="bg-secondary/40 py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-primary text-sm font-semibold">
                {copy.collections}
              </p>
              <h2 className="text-foreground mt-2 text-3xl font-bold sm:text-4xl">
                {copy.collectionsIntro}
              </h2>
            </div>
            <Link
              href="/products"
              className="text-primary inline-flex items-center gap-2 text-sm font-semibold hover:underline"
            >
              {copy.explore}
              <ArrowLeft className="size-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
            {CATEGORY_KEYS.map((category) => (
              <Link
                key={category}
                href={`/products?category=${category}`}
                className="group bg-background/10 border-border/10 relative min-h-72 overflow-hidden rounded-2xl border backdrop-blur-sm md:min-h-96"
              >
                <div className="absolute inset-x-3 top-3 bottom-28 md:inset-x-6 md:top-6 md:bottom-32">
                  <Image
                    src={
                      PRODUCTS.find(
                        (product) => product.categoryKey === category
                      )!.images[0]
                    }
                    alt={t(`categories.${category}`)}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-contain transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="text-foreground absolute inset-x-3 bottom-3 md:inset-x-6 md:bottom-6">
                  <h3 className="text-base font-bold md:text-2xl">
                    {t(`categories.${category}`)}
                  </h3>
                  <p className="text-muted-foreground mt-1 line-clamp-2 text-xs md:mt-2 md:text-sm">
                    {t(`subcategories.${category}.collection`)}
                  </p>
                  <span className="text-primary mt-3 inline-flex items-center gap-1 text-xs font-semibold md:mt-5 md:gap-2 md:text-sm">
                    {copy.discover}
                    <ArrowLeft className="size-4 rtl:rotate-180" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card/30 border-border border-y py-8 backdrop-blur-md sm:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-foreground mb-9 text-center text-2xl font-bold sm:text-3xl">
            {copy.benefitsTitle}
          </h2>
          <div className="grid gap-7 md:grid-cols-3">
            {copy.benefits.map(([title, text], index) => {
              const Icon = BENEFIT_ICONS[index];
              return (
                <div key={title} className="flex gap-4">
                  <span className="bg-primary/10 text-primary flex size-11 shrink-0 items-center justify-center rounded-full">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-foreground font-bold">{title}</h3>
                    <p className="text-muted-foreground mt-1 text-sm leading-6">
                      {text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CommerceExtras locale={locale} />

      <FaqAndFooter locale={locale} />
    </main>
  );
}
