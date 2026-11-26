import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { Collection } from '@/components/Collection';
import { Quiz } from '@/components/Quiz';
import { Diferenciais, ComoFunciona, Loja, FAQ, Footer } from '@/components/Sections';
import { FinalCTA } from '@/components/FinalCTA';
import { Dicas } from '@/components/Dicas';
import { FloatingWhats } from '@/components/FloatingWhats';
import { CampaignBanner } from '@/components/CampaignBanner';
import { getActiveCampaign } from '@/lib/campaign';
import { AdminGate } from '@/components/admin/AdminGate';

// Revalida a página a cada 5 min para refletir trocas de campanha feitas no Supabase.
export const revalidate = 300;

export default async function Home() {
  const campaign = await getActiveCampaign();
  return (
    <>
      <Header />
      <main id="topo" className="pt-[72px]">
        {campaign && <CampaignBanner campaign={campaign} />}
        <Hero />
        <Marquee />
        <Collection />
        <Quiz />
        <Diferenciais />
        <Dicas />
        <ComoFunciona />
        <Loja />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhats />
      <AdminGate />
    </>
  );
}
