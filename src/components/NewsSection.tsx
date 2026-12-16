import Link from "next/link";
import DiscordNews from "./DiscordNews";
import { newsArticles, formatNewsDate } from "@/lib/newsData";

export function NewsSection() {
  return (
    <section className="mb-8">
      {/* Latest Info */}
      <div className="mt-6 lg:mt-10 bg-white rounded-2xl shadow-card p-6 lg:p-10">
        <h3 className="text-center text-ink mb-6">
          <div className="text-[15px] lg:text-[22px] font-medium tracking-[0.15em]">最新情報</div>
          <div className="section-subtitle">News</div>
        </h3>
        <DiscordNews />
        <div className="text-[13px] lg:text-[20px] text-ink">
          {newsArticles.map((article) => {
            const { date, day } = formatNewsDate(article.date);
            return (
              <div key={article.slug} className="mb-2">
                <div className="text-ink-soft">
                  {date}
                  <small> ({day})</small>
                </div>
                {article.content !== null ? (
                  <Link
                    href={`/news/${article.slug}`}
                    className="text-mauve-deep underline decoration-mauve-soft"
                  >
                    {article.title}
                  </Link>
                ) : (
                  <span>{article.title}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* About */}
      <div className="mt-10 bg-white rounded-2xl shadow-card p-6 lg:p-10">
        <h3 className="text-center text-ink mb-6">
          <div className="text-[15px] lg:text-[22px] font-medium tracking-[0.15em]">
            おといのちオンラインとは
          </div>
          <div className="section-subtitle">About</div>
        </h3>
        <div className="text-[13px] lg:text-[20px] text-ink leading-relaxed">
          <p>
            　おといのちオンラインは、
            &quot;年齢や性別はもちろん、音楽演奏歴や愛好歴もさまざまなクラシック音楽愛好家が、音楽好きな仲間と出会って語り合える、
            日本一平和なコミュニティ&quot;を目指しています。
          </p>
          <p className="mt-6">
            　ここでは、毎日の気軽な練習報告や、練習中に発見したこと、
            <br />
            好きな音楽について存分に語り合っていただけたら嬉しいです♪
            <br />
            文字だけでも、動画をアップすることもできるので、毎日の進捗報告はもちろん、レッスン前や本番前に励まし合える仲間をつくることができます。
          </p>
          <p className="mt-6">
            そういった投稿を気軽にできるのはもちろん、見るだけでもモチベーションアップに繋がりますし、参加するだけでより一段とあなたの音楽ライフを充実させることができます！
          </p>
        </div>
      </div>
    </section>
  );
}
