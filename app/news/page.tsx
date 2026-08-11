import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";

type NewsArticle = {
  id: string;
  title: string;
  slug: string;
  content_body: string;
  author_name: string;
  cover_image: string;
  published_at: string;
};

async function getNewsArticles(): Promise<NewsArticle[]> {
  const { data, error } = await supabase
    .from("news_articles")
    .select(
      "id, title, slug, content_body, author_name, cover_image, published_at"
    )
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Error fetching news articles:", error.message);
    return [];
  }

  return data ?? [];
}

function getExcerpt(content: string, maxLength = 140) {
  const stripped = content.replace(/<[^>]*>/g, "");
  return stripped.length > maxLength
    ? `${stripped.slice(0, maxLength).trim()}...`
    : stripped;
}

export default async function NewsPage() {
  const articles = await getNewsArticles();

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold text-foreground">
            Latest News
          </h1>
          <p className="mt-3 text-muted-foreground">
            Updates and announcements from the HuSec Protocol.
          </p>
        </div>

        {articles.length === 0 ? (
          <p className="text-center text-muted-foreground">
            No articles published yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={`/news/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-[#A78BFA]/40"
              >
                <div className="relative h-48 w-full overflow-hidden bg-secondary">
                  <Image
                    src={article.cover_image || "/placeholder-cover.png"}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-base font-semibold text-foreground">
                    {article.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {getExcerpt(article.content_body)}
                  </p>

                  <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{article.author_name}</span>
                    <time dateTime={article.published_at}>
                      {new Date(article.published_at).toLocaleDateString(
                        "en-US",
                        { year: "numeric", month: "short", day: "numeric" }
                      )}
                    </time>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}