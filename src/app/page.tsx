import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import ElasticSystem from '@/components/ElasticSystem';
import IdentityGrowth from '@/components/IdentityGrowth';
import Awareness from '@/components/Awareness';
import Support from '@/components/Support';
import BuiltFor from '@/components/BuiltFor';
import Pricing from '@/components/Pricing';
import EmailCapture from '@/components/EmailCapture';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFAFA] text-[#1F2933]">
      <Hero />
      <Problem />
      <ElasticSystem />
      <IdentityGrowth />
      <Awareness />
      <Support />
      <BuiltFor />
      <Pricing />
      <EmailCapture />
      <Footer />
    </main>
  );
}
