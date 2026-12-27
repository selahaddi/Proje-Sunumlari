import { ExternalLink, Section, linkClass, primaryButton, secondaryButton } from '../components/ui';
import { contact, contactCopy, paperUrl } from '../data/profile';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';

export function Contact() {
  const { t } = useLang();
  return (
    <Section id="contact" title={t(contactCopy.title)}>
      <p className="max-w-prose text-lg leading-relaxed">{t(contactCopy.body)}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={`mailto:${contact.email}`} className={primaryButton}>
          {contact.email}
        </a>
        <a href={contact.phoneHref} className={secondaryButton}>
          {contact.phone}
        </a>
      </div>
      <p className="mt-8 flex flex-wrap gap-6">
        <ExternalLink href={contact.linkedin} className={linkClass}>
          LinkedIn
        </ExternalLink>
        <ExternalLink href={contact.github} className={linkClass}>
          GitHub
        </ExternalLink>
        <ExternalLink href={paperUrl} className={linkClass}>
          {t(ui.paper)}
        </ExternalLink>
      </p>
    </Section>
  );
}
