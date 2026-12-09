import { headers } from 'next/headers';
import { Page } from '@/components/page';
import { HomeView } from '@/components/home';
import { cityBySlug } from '@/lib/places';
import { todayIST } from '@/lib/date';
import { cityFromHeader } from '@/lib/geo';
import { meta } from '@/lib/meta';
import { bankNationalMeta, clip } from '@/lib/titles';
import { JsonLd } from '@/components/ui';
import { abs } from '@/lib/site';

export const dynamic = 'force-dynamic';
export function generateMetadata() {
  const m = bankNationalMeta(todayIST(), 'en', 'today');
  return meta({
    title: `${m.title} | Khula Hai`,
    description: clip(`${m.description} Pick your city for share market and post office status.`, 220),
    path: '/', en: '/', hi: '/hi',
    og: { t: m.title, s: 'Banks · Share market · Post office', v: m.ogV },
  });
}

export default async function Home() {
  const h = await headers();
  const slug = cityFromHeader(h.get('x-vercel-ip-city')) ?? 'mumbai';
  const city = cityBySlug(slug)!;
  const today = todayIST();
  return (
    <Page alt="/hi">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Khula Hai', url: abs('/'), inLanguage: ['en-IN', 'hi-IN'] }} />
      <HomeView city={city} today={today} />
    </Page>
  );
}
