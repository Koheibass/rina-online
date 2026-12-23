import Image from "next/image";
import { SectionTitle } from "./SectionTitle";
import { StepBox } from "./StepBox";
import { PillButton } from "./PillButton";
import { EXTERNAL_LINKS } from "@/lib/constants";

/** スマホだけ改行する（PCでは文章を続けて表示） */
function SpBr() {
  return <br className="lg:hidden" />;
}

/** 各ステップの本文（段落ごとに少し間をあける） */
const BODY_CLASS =
  "space-y-4 text-[15px] lg:text-[20px] text-ink leading-[1.9]";

export function JoinSection() {
  return (
    <section className="mb-8 lg:mb-16">
      <SectionTitle title="ご入会までの流れ" subtitle="Flow" id="join" />

      <StepBox title="Step1 Discord登録">
        <div className={BODY_CLASS}>
          <p>Discordアプリをダウンロード</p>

          {/* ラベルの幅を揃えて、ストアのボタンを縦に並べる */}
          <div className="grid grid-cols-[auto_auto] justify-start items-center gap-x-3 gap-y-3 pl-2">
            <span>iOSの方 →</span>
            <a href={EXTERNAL_LINKS.iosApp} target="_blank" rel="noopener noreferrer">
              <Image
                src="/images/ioswhite.svg"
                alt="App Store"
                width={120}
                height={40}
                className="h-8 w-auto"
              />
            </a>
            <span>Androidの方 →</span>
            <a href={EXTERNAL_LINKS.androidApp} target="_blank" rel="noopener noreferrer">
              <Image
                src="/images/google-play-badge.png"
                alt="Google Play で手に入れよう"
                width={120}
                height={40}
                className="h-8 w-auto"
              />
            </a>
          </div>

          <p>
            ダウンロード後、
            <SpBr />
            以下のボタンよりアクセスし、
            <SpBr />
            Discordにログイン、
            <SpBr />
            または会員登録をお願いします。
          </p>
          <p className="font-bold text-mauve-deep">
            ※必ず以下のリンクから
            <SpBr />
            アクセスしてください。
          </p>
        </div>
        <div className="text-center mt-6">
          <PillButton href={EXTERNAL_LINKS.discord} external>
            こちらから
          </PillButton>
        </div>
      </StepBox>

      <StepBox title="Step2 お支払い">
        <div className={BODY_CLASS}>
          <p>
            以下のボタンより、
            <SpBr />
            お支払い手続きをお願いします。
          </p>
          <p>
            その際に、
            <span className="font-bold text-mauve-deep">
              必ず
              <SpBr />
              氏名（姓名）を入力
            </span>
            してください。
            <br />
            <span className="text-[14px] lg:text-[18px] text-ink-soft">
              （このあとお名前が必要になります）
            </span>
          </p>
        </div>
        <div className="text-center mt-6">
          <PillButton href="/payment">お支払いへ</PillButton>
        </div>
      </StepBox>

      <StepBox title="Step3 DM送信">
        <div className={BODY_CLASS}>
          <p>
            お支払い時にご入力いただいた
            <SpBr />
            お名前を、あかぼしりな宛に
            <SpBr />
            Discord内のDMで
            <SpBr />
            <span className="font-bold text-mauve-deep">
              必ず送信
            </span>
            してください。
          </p>
          <p>
            その後24時間以内に、
            <SpBr />
            ご参加可能となります。
          </p>
          <p>
            ぜひ最初は自己紹介から
            <SpBr />
            お気軽に書き込んでみてください♪
          </p>
        </div>
      </StepBox>

      <p className="text-center text-[15px] lg:text-[20px] text-ink leading-[1.9] mt-4">
        ※入会方法でお困りの方は
        <SpBr />
        <a href={EXTERNAL_LINKS.email} className="font-bold underline">
          こちら (info@rina-akaboshi.com)
        </a>
        <SpBr />
        までご連絡ください。
      </p>
    </section>
  );
}
