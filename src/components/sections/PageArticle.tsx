import Link from 'next/link';
import { pageContent } from '@/data/page-content';

const serviceLinks: [string, string][] = [
  ['/hasarli-arac-alim', 'Hasarlı Araç Alımı'],
  ['/kazali-arac-alim', 'Kazalı Araç Alımı'],
  ['/pert-arac-alim', 'Pert Araç Alımı'],
  ['/hurda-arac-alim', 'Hurda Araç Alımı'],
  ['/cekme-belgeli-arac-alim', 'Çekme Belgeli Araç Alımı'],
  ['/arizali-motor-hasarli-arac-alim', 'Arızalı ve Motor Hasarlı Araç'],
  ['/yanik-sel-hasarli-arac-alim', 'Yanık ve Sel Hasarlı Araç'],
];
const cityLinks: [string, string][] = [
  ['/sehirler/istanbul', 'İstanbul'], ['/sehirler/ankara', 'Ankara'], ['/sehirler/izmir', 'İzmir'],
  ['/sehirler/bursa', 'Bursa'], ['/sehirler/antalya', 'Antalya'],
];

/** Editorial article block (intro, five sections, related links) for a service or city page. */
export default function PageArticle({ slug, currentPath }: { slug: string; currentPath: string }) {
  const c = pageContent[slug];
  if (!c) return null;
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="container max-w-3xl">
        <div className="md-post" dangerouslySetInnerHTML={{ __html: c.intro }} />
        {c.sections.map((s) => (
          <div key={s.title} className="md-post">
            <h2>{s.title}</h2>
            <div dangerouslySetInnerHTML={{ __html: s.html }} />
          </div>
        ))}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 border-t border-gray-200 pt-8">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">İlgili hizmetler</h2>
            <ul className="space-y-2">
              {serviceLinks.filter(([href]) => href !== currentPath).map(([href, label]) => (
                <li key={href}><Link href={href} className="text-primary hover:underline">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">Hizmet verdiğimiz şehirler</h2>
            <ul className="space-y-2">
              {cityLinks.filter(([href]) => href !== currentPath).map(([href, label]) => (
                <li key={href}><Link href={href} className="text-primary hover:underline">{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
