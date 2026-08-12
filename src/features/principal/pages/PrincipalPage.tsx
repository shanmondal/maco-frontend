import GlobalContact from "@/shared/component/GlobalContact";

import PrincipalHero from "../components/PrincipalHero";
import PrincipalProductsSection from "../components/PrincipalProductsSection";
import PrincipalAbout from "../components/PrincipalAbout";

// import { miningSolutions } from "@/features/sbu/mining/data/solution";
// import { dtSolutions } from "@/features/sbu/D&T/data/solutions";
// import { oilGasSolutions } from "@/features/sbu/oilandgas/data/solution";
// import { railwaySolutions } from "@/features/sbu/railways/data/solutions";
// import { accessSolutions } from "@/features/sbu/access/data/solution";

import ContactImage from "@/assets/images/rent&service/service.png";
import { steelSolutions } from "@/features/sbu/steel/data";
import { principals } from "@/data/principals";
import DeublinPage from "../deublin/pages/DeublinPage";
import GeniePage from "../genie/pages/GeniePage";
// const allSBUs = [
//   miningSolutions,
//   dtSolutions,
//   oilGasSolutions,
//   railwaySolutions,
//   steelSolutions,
//    accessSolutions,
// ];

type PrincipalPageProps = {
  slug: string;
  media?: string;
};

export default function PrincipalPage({
  slug,
  media,
}: PrincipalPageProps) {
//   const principal = allSBUs
//     .flatMap((sbu) => sbu.solutions)
//     .find((item) => item.slug === slug);
// console.log("Principal:", principal);
// const allPrincipals = allSBUs.flatMap((sbu) => sbu.solutions);

// console.log(allPrincipals);

// const principal = allPrincipals.find((item) => item.slug === slug);

// console.log("Principal:", principal);
const principal = principals.find((item) => item.slug === slug);
  if (!principal) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <h2 className="text-3xl font-bold text-slate-600">
          Principal Not Found
        </h2>
      </div>
    );
  }
if (slug === "deublin") {
  console.log("Route media:",media);
 return (
  <DeublinPage
    principal={principal}
    media={media}
  />
);
}
if (slug === "genie") {
  console.log("Route media:",media);
 return (
  <GeniePage
    principal={principal}
    media={media}
  />
);
}
  return (
    <main className="bg-[#F8FAFC]">
      <PrincipalHero principal={principal} />

      <div className="container mx-auto">
      

        <PrincipalProductsSection
          title={`${principal.principal} Products`}
          description={principal.description}
          products={principal.products ?? []}
        />
          <PrincipalAbout principal={principal} />
      </div>

      <GlobalContact
        title={`Interested in ${principal.principal} Products?`}
        description="Get in touch with our product specialists for technical guidance, pricing and application support."
        image={ContactImage}
        processOptions={[]}
        productOptions={
          principal.products?.map((product) => product.title) ?? []
        }
      />
    </main>
  );
}