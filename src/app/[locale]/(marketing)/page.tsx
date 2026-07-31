import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { KiayaAbout } from '@/components/KiayaAbout';
import { KiayaBrands } from '@/components/KiayaBrands';
import { KiayaContact } from '@/components/KiayaContact';
import { KiayaFooter } from '@/components/KiayaFooter';
import { KiayaHero } from '@/components/KiayaHero';
import { KiayaLeadership } from '@/components/KiayaLeadership';
import { KiayaNav } from '@/components/KiayaNav';
import { KiayaServiceAreas } from '@/components/KiayaServiceAreas';
import { KiayaStats } from '@/components/KiayaStats';
import { KiayaTestimonials } from '@/components/KiayaTestimonials';
import { KiayaWhyUs } from '@/components/KiayaWhyUs';

type IndexPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: IndexPageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const isJa = locale === 'ja';

  return {
    title: isJa
      ? 'KIAYA Inc. — 日本を代表するプライベート交通グループ'
      : "KIAYA Inc. — Japan's Premier Private Transportation Group",
    description: isJa
      ? 'KIAYA Inc.は、北海道を拠点とする日本の認定輸送グループです。Kaiya TaxiとHokkaido Taxiの親会社として、2018年から安全で信頼性の高い交通サービスを提供しています。'
      : "KIAYA Inc. is Japan's trusted licensed transportation group — parent company of Kaiya Taxi and Hokkaido Taxi. Delivering safe, reliable, and premium private travel across Hokkaido since 2018.",
  };
}

export default async function IndexPage(props: IndexPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return (
    <div style={{ background: 'var(--color-bg)' }}>
      <KiayaNav />
      <KiayaHero />
      <KiayaAbout />
      <KiayaStats />
      <KiayaBrands />
      <KiayaWhyUs />
      <KiayaServiceAreas />
      <KiayaLeadership />
      <KiayaTestimonials />
      <KiayaContact />
      <KiayaFooter />
    </div>
  );
}
