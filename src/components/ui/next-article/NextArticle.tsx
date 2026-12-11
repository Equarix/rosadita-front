import Image from "next/image";
import Link from "next/link";

export interface NextArticleProps {
  title: string;
  header: string;
  buttonText: string;
  articleUrl: string;
}

export default function NextArticle({
  title,
  header,
  buttonText,
  articleUrl,
}: NextArticleProps) {
  const href = articleUrl || "#";
  const isInternal = href.startsWith("/");

  const buttonClasses =
    "mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:scale-[1.03] active:scale-[0.97] transition-all duration-150 ease-out";

  return (
    <section className="relative py-24 w-full flex justify-center items-center overflow-hidden">
      <Image
        src="/images/fondoarticle.png"
        alt="Artículo destacado"
        className="absolute inset-0 w-full h-full object-cover z-0"
        width={1920}
        height={1080}
      />

      <div className="absolute inset-0 bg-linear-to-r from-black via-black/80 to-black/20"></div>

      <div className="flex flex-col z-20 text-left px-6">
        <div className="flex flex-col max-w-2xl">
          <span className="mb-4 text-xs font-semibold text-blue-400">
            {header}
          </span>

          <h1 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">
            {title}
          </h1>
        </div>

        <div>
          {isInternal ? (
            <Link href={href} className={buttonClasses}>
              <span>{buttonText} →</span>
            </Link>
          ) : (
            <a href={href} className={buttonClasses}>
              <span>{buttonText} →</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
