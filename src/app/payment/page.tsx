import { Metadata } from "next";
import Link from "next/link";
import { HeaderSimple } from "@/components/HeaderSimple";
import { Footer } from "@/components/Footer";
import { PriceBox } from "@/components/PriceBox";
import { EXTERNAL_LINKS, COURSES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "おといのち公式 - お支払い",
};

export default function PaymentPage() {
  return (
    <>
      <HeaderSimple />
      <main className="grow bg-paper px-4 lg:px-20">
        <section className="py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-12">
            {/* おとまなびを先（パソコンでは左）に */}
            <div>
              <h3 className="text-center text-ink my-4">
                <div className="text-lg lg:text-xl font-bold">
                  {COURSES.otoManabi.name}
                </div>
              </h3>
              <div className="text-center text-[15px] lg:text-base text-ink mb-4">
                {/* 狭い画面では区切り（inline-block）の間でだけ折り返す */}
                <span className="inline-block">＼ オフ会でより濃く繋がれる♪</span>
                <span className="inline-block">学びのコンテンツ多数！／</span>
              </div>
              <PriceBox
                planName={COURSES.otoManabi.planName}
                price={COURSES.otoManabi.price}
                priceUnit={COURSES.otoManabi.priceUnit}
                buttonHref={EXTERNAL_LINKS.squareOtoManabi}
                badge={["メンバーの9割以上の方が", "おとまなびコースを選ばれています"]}
                buttonText="入会する"
                external
                closed={!COURSES.otoManabi.acceptingNewMembers}
              />
            </div>
            <div>
              <h3 className="text-center text-ink my-4">
                <div className="text-lg lg:text-xl font-bold">
                  {COURSES.otoNakama.name}
                </div>
              </h3>
              <div className="text-center text-[15px] lg:text-base text-ink mb-4">
                <span className="inline-block">＼ 練習内容などを共有できて</span>
                <span className="inline-block">モチベーションアップ！ ／</span>
              </div>
              <PriceBox
                planName={COURSES.otoNakama.planName}
                price={COURSES.otoNakama.price}
                priceUnit={COURSES.otoNakama.priceUnit}
                buttonHref={EXTERNAL_LINKS.squareOtoNakama}
                buttonText="入会する"
                external
                closed={!COURSES.otoNakama.acceptingNewMembers}
              />
            </div>
          </div>
          <div className="text-center my-8">
            <Link href="/" className="text-mauve-deep underline">
              Topに戻る
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
