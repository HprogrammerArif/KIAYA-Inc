import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { KiayaFooter } from '@/components/KiayaFooter';
import { KiayaNav } from '@/components/KiayaNav';

type PageProps = {
  params: Promise<{ locale: string }>;
};

/**
 * Metadata generator for Terms & Conditions page.
 * @param props Page props.
 * @returns Metadata object.
 */
export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const isJa = locale === 'ja';

  return {
    title: isJa ? '利用規約 — KIAYA Inc.' : 'Terms of Service — KIAYA Inc.',
    description: isJa
      ? 'KIAYA Inc.の利用規約。グループの輸送サービスの条件を定めています。'
      : 'Terms and conditions governing the use of KIAYA Inc. holding company and operating brands.',
  };
}

/**
 * Terms and Conditions page for KIAYA Inc.
 * @param props Page props containing locale param.
 * @returns React.ReactNode representing the terms page.
 */
export default async function TermsPage(props: PageProps) {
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
            {isJa ? '利用規約' : 'Terms of Service'}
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
              1. {isJa ? '規約の承諾' : 'Acceptance of Terms'}
            </h2>
            <p>
              {isJa
                ? 'KIAYA Inc.（以下「当社」）のウェブサイトおよびサービスをご利用いただくことで、本規約に同意したものとみなされます。本規約に同意いただけない場合は、当社のサービスのご利用をお控えください。'
                : 'By accessing and using the services of KIAYA Inc. ("Company", "we", "us"), you agree to be bound by these Terms of Service. If you do not agree to all of these terms, please do not use our services.'}
            </p>
          </div>

          <div className="space-y-3">
            <h2
              className="text-2xl font-light text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              2. {isJa ? 'サービス範囲' : 'Scope of Services'}
            </h2>
            <p>
              {isJa
                ? '当社は持株会社であり、Kaiya TaxiおよびHokkaido Taxiを含む当社のグループブランドを通じて運営サービスを提供しています。個別の運行サービスには、それぞれの運送約款および規定が適用されます。'
                : 'KIAYA Inc. is a holding company providing services through its operating brands, including Kaiya Taxi and Hokkaido Taxi. Individual bookings and transportation services are subject to their respective brand carriage contracts and regulations.'}
            </p>
          </div>

          <div className="space-y-3">
            <h2
              className="text-2xl font-light text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              3. {isJa ? '適正使用' : 'Acceptable Use'}
            </h2>
            <p>
              {isJa
                ? '利用者は、本サイトおよびサービスを日本の法令および公序良俗に従って利用するものとします。不正なアクセス、データの改ざん、またはシステムへの負荷をかける行為は固く禁じられています。'
                : 'You agree to use our website and services only for lawful purposes. Any unauthorized use, hacking attempt, data harvesting, or action causing system overload is strictly prohibited.'}
            </p>
          </div>

          <div className="space-y-3">
            <h2
              className="text-2xl font-light text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              4. {isJa ? '免責事項' : 'Disclaimer of Warranties'}
            </h2>
            <p>
              {isJa
                ? '当社のサービスおよびウェブサイトの情報は、現状有姿のまま提供されます。細心の注意を払っておりますが、情報の完全性や正確性について明示的または黙示的な保証を行うものではありません。'
                : 'Our website content and services are provided on an "as is" and "as available" basis. While we strive for accuracy, KIAYA Inc. makes no warranties, expressed or implied, regarding reliability, uptime, or correctness.'}
            </p>
          </div>

          <div className="space-y-3">
            <h2
              className="text-2xl font-light text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              5. {isJa ? '準拠法および管轄裁判所' : 'Governing Law'}
            </h2>
            <p>
              {isJa
                ? '本規約の解釈および適用は日本法に準拠するものとし、本規約に関して生じる一切の紛争については、札幌地方裁判所を第一審の専属的合意管轄裁判所とします。'
                : 'These terms shall be governed by and construed in accordance with the laws of Japan. Any disputes arising in connection with these terms shall be subject to the exclusive jurisdiction of the Sapporo District Court.'}
            </p>
          </div>
        </div>
      </section>

      <KiayaFooter />
    </div>
  );
}
