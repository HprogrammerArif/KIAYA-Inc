import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { KiayaFooter } from '@/components/KiayaFooter';
import { KiayaNav } from '@/components/KiayaNav';

type PageProps = {
  params: Promise<{ locale: string }>;
};

/**
 * Metadata generator for Commercial Disclosure page.
 * @param props Page props.
 * @returns Metadata object.
 */
export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const isJa = locale === 'ja';

  return {
    title: isJa ? '特定商取引法に基づく表記 — KIAYA Inc.' : 'Commercial Disclosure — KIAYA Inc.',
    description: isJa
      ? '特定商取引法に基づく表記に関する詳細。'
      : 'Legal commercial disclosure required under the Act on Specified Commercial Transactions of Japan.',
  };
}

/**
 * Commercial Disclosure page for KIAYA Inc.
 * @param props Page props containing locale param.
 * @returns React.ReactNode representing the disclosure page.
 */
export default async function DisclosurePage(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const isJa = locale === 'ja';

  return (
    <div style={{ background: 'var(--color-bg)', color: 'var(--color-text)' }}>
      <KiayaNav />

      {/* Hero Header */}
      <section className="relative flex min-h-[40vh] items-center justify-center overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(245,183,50,0.06) 0%, transparent 70%)',
            }}
          />
        </div>
        <div className="relative z-10 w-full px-4 text-center sm:px-6 lg:px-8">
          <h1
            className="mb-6 text-4xl font-light text-white sm:text-5xl md:text-6xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {isJa ? '特定商取引法に基づく表記' : 'Commercial Disclosure'}
          </h1>
          <p className="mx-auto max-w-2xl text-base text-white/60">
            {isJa
              ? '特定商取引法に基づく表示に関する詳細情報です。'
              : 'Specified Commercial Transactions Act Disclosure'}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-8 text-sm leading-relaxed text-white/70">
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-white">
              {isJa ? '事業者情報' : 'Business Information'}
            </h2>
            <div className="space-y-3">
              <p>
                <span className="font-semibold text-[#F5B732]">
                  {isJa ? '会社名 / 運営事業者: ' : 'Company / Operator: '}
                </span>
                KIAYA Inc.
              </p>
              <p>
                <span className="font-semibold text-[#F5B732]">
                  {isJa ? '所在地: ' : 'Address: '}
                </span>
                Shinano 4-11-4-2F-C, Chitose, Hokkaido 066-0062, Japan
              </p>
              <p>
                <span className="font-semibold text-[#F5B732]">
                  {isJa ? '電話番号: ' : 'Phone: '}
                </span>
                +81-80-8293-8862
              </p>
              <p>
                <span className="font-semibold text-[#F5B732]">
                  {isJa ? 'メールアドレス: ' : 'Email: '}
                </span>
                c.contact@kaiya.taxi
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h3
              className="text-xl font-light text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {isJa ? 'サービスの提供時期' : 'Delivery of Services'}
            </h3>
            <p>
              {isJa
                ? 'ご予約確定時に指定された日時・乗車場所に準じます。'
                : 'Services are delivered on the date, time, and pickup location specified during booking confirmation.'}
            </p>
          </div>

          <div className="space-y-3">
            <h3
              className="text-xl font-light text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {isJa ? '代金の支払方法と時期' : 'Payment Methods & Timing'}
            </h3>
            <p>
              {isJa
                ? 'クレジットカード決済、銀行振込、または乗車時の現金支払いに対応しています。お支払時期はご予約時の合意条件によります。'
                : 'We accept credit cards, bank transfers, and cash payments. Payment timing is subject to the agreed terms set during booking.'}
            </p>
          </div>

          <div className="space-y-3">
            <h3
              className="text-xl font-light text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {isJa ? 'キャンセルポリシー' : 'Cancellation Policy'}
            </h3>
            <p>
              {isJa
                ? '乗車日時の24時間前までのキャンセルは無料です。それ以降のキャンセルについてはサービス料金の全額が発生する場合があります。個々の予約約款をご確認ください。'
                : 'Cancellations made 24+ hours before departure incur no charge. Cancellations within 24 hours may incur up to 100% of the booking fee as detailed in our booking policy.'}
            </p>
          </div>
        </div>
      </section>

      <KiayaFooter />
    </div>
  );
}
