import type { Metadata } from 'next';
import { business } from '../../content/business';
import { CopyEmail } from '../../components/copy-email';
import { MailIcon, PhoneIcon } from '../../components/icons';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { VisitBlock } from '../../components/visit-block';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: business.enquiries.introduction,
  alternates: { canonical: absoluteUrl('/contact/') },
};

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);

  return (
    <>
      <PageHead eyebrow="Stock enquiries" title={business.enquiries.title}>
        <p>{business.enquiries.introduction}</p>
      </PageHead>

      <div className="wrap grid gap-10 py-12 lg:grid-cols-12">
        {/* Left column: useful to include tag list, always-visible email, phone & visit block */}
        <aside aria-label="Contact details and yard hours" className="grid content-start gap-8 lg:col-span-5">
          <div className="stake-tag-body p-6">
            <h2 className="font-display text-lg font-bold text-tag-ink">Useful to include</h2>
            <p className="mt-1 text-xs text-tag-muted">
              A few details in your message help us check the right bench faster:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-tag-ink">
              {business.enquiries.usefulToInclude.map(tip => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="rounded border border-line bg-surface p-6">
            <h2 className="font-display text-lg font-bold text-ink">Direct desk</h2>
            <div className="mt-3 grid gap-3 text-sm">
              <a
                className="inline-flex items-center gap-2 text-link wrap-anywhere"
                href={`mailto:${business.email}`}
              >
                <MailIcon size={16} />
                {business.email}
              </a>
              <div className="flex flex-wrap items-center gap-3">
                <CopyEmail email={business.email} />
              </div>
              {business.phone ? (
                <a
                  className="inline-flex items-center gap-2 font-semibold text-ink underline hover:text-primary"
                  href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}
                >
                  <PhoneIcon size={16} />
                  {business.phone}
                </a>
              ) : null}
            </div>
          </div>

          <VisitBlock compact hideContactLinks />
        </aside>

        {/* Right column: hosted Jamstacks form (or email fallback) on potting-bench surface */}
        <section aria-label="Enquiry form" className="lg:col-span-7">
          <div className="rounded-lg border-2 border-bench-edge/40 bg-surface p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-ink">Send an enquiry</h2>
            <p className="mt-2 text-sm text-muted">
              Checking bench availability, asking us to set a plant aside, sourcing a size or arranging Denver delivery
              all start here. Nothing is reserved or scheduled until we confirm by email.
            </p>

            <div className="mt-6">
              {hosted ? (
                <JamstacksSupportForm
                  siteId={site.jamstacksSite}
                  embedUrl={site.jamstacksEmbedUrl}
                  email={business.email}
                />
              ) : (
                <div className="rounded border border-line bg-paper p-6">
                  <h3 className="font-display text-lg font-bold text-ink">Write to us directly</h3>
                  <p className="mt-2 text-sm text-muted">
                    The online enquiry form is not connected yet. Send your plant list or question straight to{' '}
                    <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>
                      {business.email}
                    </a>{' '}
                    and we&apos;ll reply, usually within one working day.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
