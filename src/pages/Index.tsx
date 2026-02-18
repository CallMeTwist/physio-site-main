import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import ServicesPreview from "@/components/home/ServicesPreview";
import TrustIndicators from "@/components/home/TrustIndicators";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <TrustIndicators />
      <ServicesPreview />
      {/* <Testimonials /> */}
      <CTASection />
    </Layout>
  );
};

export default Index;
