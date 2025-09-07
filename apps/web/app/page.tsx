import Footer from "@/components/homepage/footer";
import HeroSection from "@/components/homepage/heroSection";
import Navigation from "@/components/homepage/navigation";


export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
      </main>
      <Footer />
    </div>
  );
}
