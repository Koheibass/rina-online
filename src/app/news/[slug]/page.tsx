import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { newsArticles, getNewsArticle, formatNewsDate } from "@/lib/newsData";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return newsArticles
    .filter((article) => article.content !== null)
    .map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsArticle(slug);
  return { title: article?.title ?? "ニュース" };
}

export const dynamicParams = false;

export default async function NewsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getNewsArticle(slug);

  if (!article) {
    notFound();
  }
  const { date, day } = formatNewsDate(article.date);

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="border border-line rounded-md p-6">
        <h1 className="text-lg lg:text-2xl font-bold text-ink mb-2">
          {article.title}
        </h1>
        <div className="text-[14px] lg:text-sm text-ink-soft mb-4">
          {date} <small>({day})</small>
        </div>
        {article.image && (
          <Image
            src={article.image}
            alt={article.title}
            width={800}
            height={600}
            className="w-full h-auto mb-4"
          />
        )}
        <hr className="border-line mb-4" />
        <div className="text-[15px] text-ink whitespace-pre-line leading-relaxed">
          {article.content}
        </div>
      </div>
      <div className="text-center my-8">
        <Link href="/" className="text-mauve-deep underline">
          Topに戻る
        </Link>
      </div>
    </div>
  );
}
