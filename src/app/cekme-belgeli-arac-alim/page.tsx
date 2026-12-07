import { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingButtons from '@/components/layout/FloatingButtons';
import { getServiceBySlug } from '@/data/services';
import HeroSection from '@/components/sections/HeroSection';
import TrustBadgesSection from '@/components/sections/TrustBadgesSection';
import PageArticle from '@/components/sections/PageArticle';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import FourStepsProcess from '@/components/sections/FourStepsProcess';
import PaymentMethodsShowcase from '@/components/sections/PaymentMethodsShowcase';
import GuaranteePromises from '@/components/sections/GuaranteePromises';
import FAQAccordion from '@/components/sections/FAQAccordion';
import CTASection from '@/components/sections/CTASection';
import { ctaSections } from '@/data/cta';

const service = getServiceBySlug('cekme-belgeli-arac-alim');

export const metadata: Metadata = {
  alternates: { canonical: '/cekme-belgeli-arac-alim' },
  title: service?.metaTitle ? { absolute: service.metaTitle } : 'Çekme Belgeli Araç Alımı',
  description: service?.metaDescription || '',
  keywords: service?.keywords || [],
};

export default function CekmeBelgeliAracPage() {
  if (!service) {
    return <div>Service not found</div>;
  }

  return (
    <>
      <Header />
      <main>
        <HeroSection
          badge={service.hero.badge}
          title={
            <>
              {service.hero.title} <span className="text-accent">{service.hero.titleHighlight}</span>
            </>
          }
          subtitle={service.hero.subtitle}
        />

        <TrustBadgesSection />

        <PageArticle slug="cekme-belgeli-arac-alim" currentPath="/cekme-belgeli-arac-alim" />

        <WhyChooseUs
          title="Süreçte Neler Var?"
          description="Çekme Belgeli Araç Alımı için size sunduğumuz hizmetler."
          features={service.features.map(f => ({
            icon: f.icon,
            title: f.title,
            description: f.description,
            color: 'text-primary-600',
            bg: 'bg-primary-50',
            border: 'border-l-primary-500'
          }))}
        />

        <FourStepsProcess />
        <PaymentMethodsShowcase />
        <GuaranteePromises />

        <FAQAccordion
          faqs={service.faqs}
          title="Çekme Belgeli Araç Alımı Hakkında SSS"
          subtitle="En çok merak edilen sorular ve cevapları"
        />

        <CTASection data={ctaSections[0]} />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
