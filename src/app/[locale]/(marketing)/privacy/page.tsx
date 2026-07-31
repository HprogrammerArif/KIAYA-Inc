import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { KiayaFooter } from '@/components/KiayaFooter';
import { KiayaNav } from '@/components/KiayaNav';

type PageProps = {
  params: Promise<{ locale: string }>;
};

/**
 * Metadata generator for Privacy Policy page.
 * @param props Page props.
 * @returns Metadata object.
 */
export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const isJa = locale === 'ja';

  return {
    title: isJa ? 'プライバシーポリシー — KIAYA Inc.' : 'Privacy Policy — KIAYA Inc.',
    description: isJa
      ? 'KIAYA Inc.のプライバシーポリシー。個人情報の取扱について定めています。'
      : 'Privacy policy governing the collection, use, and protection of personal data by KIAYA Inc. and its brands.',
  };
}

/**
 * Privacy Policy page for KIAYA Inc.
 * @param props Page props containing locale param.
 * @returns React.ReactNode representing the privacy page.
 */
export default async function PrivacyPage(props: PageProps) {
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
            {isJa ? 'プライバシーポリシー' : 'Privacy Policy'}
          </h1>
          <p className="mx-auto max-w-2xl text-base text-white/60">
            {isJa ? '最終更新日：2025年1月' : 'Last updated: January 2025'}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-12 text-sm leading-relaxed text-white/70">
          <div className="space-y-3">
            <h2
              className="text-2xl font-light text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              1. {isJa ? '個人情報の収集' : 'Collection of Information'}
            </h2>
            <p>
              {isJa
                ? '当社および運営ブランド（Kaiya Taxi, Hokkaido Taxi）は、予約手続き、お問合せへの対応、およびサービスの安全な提供のため、氏名、連絡先（電話番号、メールアドレス）、送迎場所、決済情報などの個人情報を収集します。'
                : 'We and our operating brands (Kaiya Taxi, Hokkaido Taxi) collect personal information, including names, contact details (email, phone number), locations, and payment details to process bookings, respond to enquiries, and deliver safe transportation services.'}
            </p>
          </div>

          <div className="space-y-3">
            <h2
              className="text-2xl font-light text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              2. {isJa ? '情報の利用目的' : 'Use of Information'}
            </h2>
            <p>
              {isJa
                ? '収集した情報は、主に予約の処理、運行管理、カスタマーサポート、緊急連絡、およびサービス改善のための分析のみに利用します。目的外での利用はいたしません。'
                : 'We use the collected information primarily to manage bookings, track operations, communicate support, send updates, and analyze aggregate metrics to improve our group offerings.'}
            </p>
          </div>

          <div className="space-y-3">
            <h2
              className="text-2xl font-light text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              3. {isJa ? '情報の第三者提供' : 'Information Sharing'}
            </h2>
            <p>
              {isJa
                ? '当社は、利用者の事前の同意がある場合、または法令に基づく場合を除き、個人情報を第三者に提供または開示することはありません。'
                : 'We do not sell or trade your personal information. We only share details with trusted partners who assist in processing payments or operating vehicles under strict confidentiality agreements, or as required by law.'}
            </p>
          </div>

          <div className="space-y-3">
            <h2
              className="text-2xl font-light text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              4. {isJa ? 'データセキュリティ' : 'Data Security'}
            </h2>
            <p>
              {isJa
                ? '当社は、個人情報への不正アクセス、紛失、破壊、改ざん、および漏洩を防止するため、合理的な技術的・組織的安全対策を講じています。'
                : 'We implement industry-standard administrative and technical security measures to safeguard your personal data against unauthorized access, loss, alteration, or disclosure.'}
            </p>
          </div>

          <div className="space-y-3">
            <h2
              className="text-2xl font-light text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              5. {isJa ? 'お問合せ先' : 'Contact Information'}
            </h2>
            <p>
              {isJa
                ? '個人情報の開示、訂正、削除に関するご請求、または当社のプライバシーポリシーに関するご質問は、当社窓口（c.contact@kaiya.taxi）までご連絡ください。'
                : 'If you have any questions about this Privacy Policy or wish to request deletion or correction of your personal data, please contact our privacy compliance desk at c.contact@kaiya.taxi.'}
            </p>
          </div>
        </div>
      </section>

      <KiayaFooter />
    </div>
  );
}
