import { useState } from 'react';
import { Mail, Phone } from '../components/icons';
import { Accent, primaryButton, secondaryButton } from '../components/ui';
import { contact, contactCopy } from '../data/profile';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';

export function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="reveal py-20 text-center md:py-32"
    >
      <h2 id="contact-title" className="mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-6xl">
        <Accent text={t(contactCopy.title)} />
      </h2>
      <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-ink-soft md:text-xl md:leading-relaxed">{t(contactCopy.body)}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <a
          href={`mailto:${contact.email}`}
          className={primaryButton}
        >
          <Mail />
          {contact.email}
        </a>
        <a href={contact.phoneHref} className={secondaryButton}>
          <Phone />
          {contact.phone}
        </a>
        {navigator.clipboard && (
          <button
            type="button"
            className={secondaryButton}
            onClick={() =>
              navigator.clipboard.writeText(contact.email).then(
                () => {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2500);
                },
                // İzin verilmezse adres düğmenin yanında zaten seçilebilir durumda.
                () => setCopied(false),
              )
            }
          >
            <span aria-live="polite">{t(copied ? ui.copied : ui.copyEmail)}</span>
          </button>
        )}
      </div>
    </section>
  );
}
