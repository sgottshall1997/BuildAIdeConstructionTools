import SharedHero from "@/sections/shared-hero/shared-hero";
import about from "@/assets/image/about.jpg";
import EarlyAccess from "@/components/early-access";
import Footer from "@/sections/home-new/footer";
import PrivacyPolicy from "@/components/privacy-policy";
export default function () {
  return (
    <div>
      <div>
        <SharedHero image={about} title="Privacy Policy" path="Home / Privacy Policy" />
        <PrivacyPolicy/>
        <EarlyAccess showIconOnLargeScreens={false} />
        <Footer />
      </div>
    </div>
  );
}