import GlobalContact from "@/shared/component/GlobalContact";
import AccessAvailabilitySection from "../components/AccessAvailabilitySection";
import AccessCoreSolutions from "../components/AccessCoreSolutions";
import AccessHero from "../components/AccessHero";
import AccessOtherSolutions from "../components/AccessOtherSolutions";
import AccessRentBuySection from "../components/AccessRentBuySection";
import ContactImage from '@/assets/images/rent&service/service.png';
import AccessAbout from "../components/AccessAbout";
export default function AccessPage() {
  return (
    <main>
      <AccessHero />

      <AccessCoreSolutions/>

      <AccessOtherSolutions/>

  {/* <AccessRentBuySection/> */}
<AccessAvailabilitySection/>
      {/* Why Choose MACO */}
<AccessAbout/>
      {/* Industries Served */}

      {/* Global Contact */}
<GlobalContact
  title="Let's Build Safer Access Solutions Together"
  description="Connect with our access equipment specialists for rental, sales and project support. We'll help you choose the right equipment for safe and efficient operations."
  image={ContactImage}
  processOptions={[
    "Aerial Work Platforms",
    "Ground Protection Mats",
    "Vacuum Lifting Solutions",
    "Pick & Carry Cranes",
    "Portable Lighting Towers",
    "Material Handling",
    "Plant Maintenance",
    "Shutdown Projects",
  ]}
  productOptions={[
    "Boom Lifts",
    "Scissor Lifts",
    "Vertical Mast Lifts",
    "Telehandlers",
    "HDPE Ground Mats",
    "Vacuum Lifters",
    "Electric Pick & Carry Cranes",
    "Lighting Towers",
  ]}
/>
    </main>
  );
}