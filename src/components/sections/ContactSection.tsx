import { CONTACT_CONTENT, type Language } from '../../data/content';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  return (
    <section className="page" data-page="contact">
      <div className="contact">
        <div className="contact_wrap">
          <p className="contact_lead">{CONTACT_CONTENT.lead[lang]}</p>

          <div className="contact_list">
            {CONTACT_CONTENT.links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="contact_link text-btn"
              >
                <span className="contact_label">{item.label}</span>
                <span className="contact_value">{item.display} ↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
