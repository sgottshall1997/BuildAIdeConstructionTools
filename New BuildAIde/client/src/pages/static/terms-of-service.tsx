import SharedHero from "@/sections/shared-hero/shared-hero";
import about from "@/assets/image/about.jpg";
import EarlyAccess from "@/components/early-access";
import Footer from "@/sections/home-new/footer";
import TermsOfService from "@/components/terms-of-service";

export default function TermsOfServicePage() {
  return (
    <div>
      <div>
        <SharedHero image={about} title="Terms of Service" path="Home / Terms of Service" />
        <TermsOfService />
        <EarlyAccess showIconOnLargeScreens={false} />
        <Footer />
      </div>
    </div>
  );
}