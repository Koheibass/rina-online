import Image from "next/image";

// 画像が1枚のうちはカルーセルにしない。複数枚に戻すときは Swiper を入れ直す
export function HeroCarousel() {
  return (
    <Image
      src="/images/Top1.webp"
      alt="おといのちオンライン"
      width={1920}
      height={1080}
      className="w-full h-auto"
      priority
    />
  );
}
