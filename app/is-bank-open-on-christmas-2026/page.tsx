import { Page } from '@/components/page';
import { ChristmasView, xmasTitle, xmasDescription, xmasFaq, xmasData } from '@/components/christmas';
import { meta } from '@/lib/meta';
import { JsonLd, faqLd, crumbLd } from '@/components/ui';
import { webPageLd } from '@/lib/ld';
import { RBI, NSE, INDIAPOST } from '@/lib/data';

export const revalidate = 3600;
const PATH = '/is-bank-open-on-christmas-2026';
export function generateMetadata() {
  const { closed, total } = xmasData();
  return meta({
    title: xmasTitle(),
    description: xmasDescription(),
    path: PATH, en: PATH,
    og: { t: 'Christmas 2026 bank holiday', s: `25 Dec · banks closed at ${closed.length} of ${total} centres`, v: 'no' },
  });
}
export default function P() {
  return (
    <Page>
      <JsonLd data={[
        webPageLd({ name: 'Are banks open on Christmas 2026?', path: PATH, basedOn: [RBI.source, NSE.source, INDIAPOST.source], published: '2026-12-10T00:00:00+05:30' }),
        faqLd(xmasFaq()),
        crumbLd([{ name: 'Home', path: '/' }, { name: 'Bank holidays December 2026', path: '/bank-holidays/december-2026' }, { name: 'Christmas 2026', path: PATH }]),
      ]} />
      <ChristmasView />
    </Page>
  );
}
