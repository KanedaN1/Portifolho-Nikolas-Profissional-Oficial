import { HOME_STATEMENT, type Language } from '../../data/content';

interface HomeSectionProps {
  lang: Language;
}

export function HomeSection({ lang }: HomeSectionProps) {
  return (
    <section className="page" data-page="home">
      <div className="home">
        <p className="home_statement">
          {HOME_STATEMENT[lang].map((line, idx) => (
            <span key={idx}>{line}</span>
          ))}
        </p>
      </div>
    </section>
  );
}
