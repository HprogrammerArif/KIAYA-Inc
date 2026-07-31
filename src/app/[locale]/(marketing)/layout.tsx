import { setRequestLocale } from 'next-intl/server';

/**
 * Minimal passthrough layout for the KIAYA Inc. marketing page.
 * Nav and footer are handled directly in the page component.
 * @param props Layout properties containing children and params.
 * @returns React.ReactNode representing the rendered page shell.
 */
export default async function Layout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return <>{props.children}</>;
}
