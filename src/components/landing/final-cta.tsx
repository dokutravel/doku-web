import { Container } from '@/components/container';
import { StoreButtons } from '@/components/store-buttons';
import type { Dictionary } from '@/i18n/en';

export function FinalCta({ t }: { t: Dictionary }) {
  return (
    <section className="border-t border-border bg-surface py-16 sm:py-24">
      <Container>
        <div className="rounded-lg border border-card-border bg-brand-soft px-6 py-10 text-center sm:px-12 sm:py-16">
          <h2 className="text-headline-medium text-text sm:text-headline-large">
            {t.finalCta.title}
          </h2>
          <p className="mt-3 text-body-large text-text-secondary">{t.finalCta.body}</p>
          <div className="mt-8 flex justify-center">
            <StoreButtons t={t} />
          </div>
        </div>
      </Container>
    </section>
  );
}
