import Link from 'next/link';

export default function HomeHero({ dict, lang }) {
  return (
    <section className="bg-flaconi-bgSubtle pt-20 pb-12 md:pt-32 md:pb-24 overflow-hidden">
      <div className="container-flaconi">
        <div className="max-w-4xl">
          <h1 className="heading-hero mb-8">
            {dict.home.hero_title}
          </h1>
          <p className="text-xl md:text-2xl text-flaconi-dark font-medium mb-12 max-w-2xl">
            {dict.home.hero_subtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href={`/${lang}/jobs`} className="btn-primary">
              {dict.home.hero_cta_pink}
            </Link>
            <Link href={`/${lang}/how-we-hire`} className="btn-outline">
              {dict.home.hero_cta_dark}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
