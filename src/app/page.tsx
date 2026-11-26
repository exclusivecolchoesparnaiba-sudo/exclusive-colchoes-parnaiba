import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { Collection } from '@/components/Collection';
import { Quiz } from '@/components/Quiz';
import { Diferenciais, ComoFunciona, Loja, FAQ, Footer } from '@/components/Sections';
import { FinalCTA } from '@/components/FinalCTA';
import { Dicas } from '@/components/Dicas';
import { FloatingWhats } from '@/components/FloatingWhats';

export default function Home() {
  return (
    <>
      <Header />
      <main>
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
    </>
  );
}
