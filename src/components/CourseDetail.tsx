import { SectionTitle } from "./SectionTitle";
import { PriceBox } from "./PriceBox";

interface CourseFeature {
  label: string;
  description: string;
}

interface CourseDetailProps {
  id: string;
  titleJa: string;
  titleEn: string;
  preamble?: React.ReactNode;
  features: CourseFeature[];
  extraContent?: React.ReactNode;
  recommendations: string[];
  planName: string;
  price: string;
  priceUnit: string;
  buttonHref: string;
  highlightClass: string;
  closed?: boolean;
}

export function CourseDetail({
  id,
  titleJa,
  titleEn,
  preamble,
  features,
  extraContent,
  recommendations,
  planName,
  price,
  priceUnit,
  buttonHref,
  highlightClass,
  closed = false,
}: CourseDetailProps) {
  return (
    <section className="mb-8 lg:mb-16">
      <SectionTitle title={titleJa} subtitle={titleEn} id={id} />
      <div>
        <div className="bg-white rounded-2xl shadow-card p-6 lg:p-10 mb-8">
          <h3 className="text-center text-ink mb-6">
            <div className="text-sm lg:text-base font-bold bg-mauve-soft inline-block px-5 py-1.5 rounded-full">
              {titleJa}でできること
            </div>
          </h3>
          <div className="text-[13px] lg:text-[20px] text-ink leading-relaxed">
            {preamble}
            {features.map((feature) => (
              <div key={feature.label} className="mb-4">
                <div className={`${highlightClass} font-bold py-1 px-4 rounded-full inline-block mb-1`}>
                  {feature.label}
                </div>
                <p>{feature.description}</p>
              </div>
            ))}
            {extraContent}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-card p-6 lg:p-10 mb-8">
          <h3 className="text-center text-ink mb-6">
            <div className="text-sm lg:text-base font-bold bg-mauve-soft inline-block px-5 py-1.5 rounded-full">
              {titleJa}は、こんな方にオススメ！
            </div>
          </h3>
          <div className="text-center text-[13px] lg:text-[20px] text-ink leading-loose">
            {recommendations.map((rec) => (
              <div key={rec}>✩ {rec}</div>
            ))}
          </div>
        </div>

        <PriceBox
          planName={planName}
          price={price}
          priceUnit={priceUnit}
          buttonHref={buttonHref}
          buttonText="参加する"
          closed={closed}
        />
      </div>
    </section>
  );
}
