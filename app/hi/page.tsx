import { headers } from 'next/headers';
import { Page } from '@/components/page';
import { HomeView } from '@/components/home';
import { cityBySlug } from '@/lib/places';
import { todayIST } from '@/lib/date';
import { cityFromHeader } from '@/lib/geo';
import { meta } from '@/lib/meta';
import { bankNationalMeta, clip } from '@/lib/titles';

export const dynamic = 'force-dynamic';
export function generateMetadata() {
  const m = bankNationalMeta(todayIST(), 'hi', 'today');
  return meta({
    title: m.title.length <= 62 ? `${m.title} | खुला है` : m.title,
    description: clip(`${m.description} अपना शहर चुनें।`, 220),
    path: '/hi', en: '/', hi: '/hi',
    og: { t: m.title, s: 'बैंक · शेयर बाज़ार · डाकघर', v: m.ogV },
  });
}
export default async function HiHome() {
  const h = await headers();
  const city = cityBySlug(cityFromHeader(h.get('x-vercel-ip-city')) ?? 'mumbai')!;
  return <Page lang="hi" alt="/"><HomeView city={city} today={todayIST()} lang="hi" /></Page>;
}
