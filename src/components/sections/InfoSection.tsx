import { INFO_CONTENT, type Language, type ShaderMode } from '../../data/content';

interface InfoSectionProps {
  lang: Language;
  shaderMode: ShaderMode;
  onChangeShaderMode: (mode: ShaderMode) => void;
}

export function InfoSection({
  lang,
  shaderMode,
  onChangeShaderMode,
}: InfoSectionProps) {
  return (
    <section className="page" data-page="info">
      <div className="infoPage">
        <div className="infoPage_wrap">
          <div>
            <h2 className="infoBlock_title">{INFO_CONTENT.colophonTitle[lang]}</h2>
            <p className="infoBlock_text">{INFO_CONTENT.colophonBody[lang]}</p>
          </div>

          <div>
            <h2 className="infoBlock_title">{INFO_CONTENT.shaderTitle[lang]}</h2>
            <div className="shaderSelector" role="radiogroup" aria-label="WebGL shader mode">
              <button
                type="button"
                role="radio"
                aria-checked={shaderMode === 'field'}
                className={`shaderSelector_btn ${shaderMode === 'field' ? 'is-active' : ''}`}
                onClick={() => onChangeShaderMode('field')}
              >
                {INFO_CONTENT.shaderModes.field[lang]}
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={shaderMode === 'topography'}
                className={`shaderSelector_btn ${shaderMode === 'topography' ? 'is-active' : ''}`}
                onClick={() => onChangeShaderMode('topography')}
              >
                {INFO_CONTENT.shaderModes.topography[lang]}
              </button>
            </div>
          </div>

          <div className="faq_list">
            {INFO_CONTENT.faqs.map((faq, index) => (
              <article key={index}>
                <h3 className="faq_q">{faq.q[lang]}</h3>
                <p className="faq_a">{faq.a[lang]}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
