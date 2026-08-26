import { internationalContacts } from '@/data/contact/internationalContacts';
import { regionalOffices } from '@/data/contact/regionalOffices';
import ContactHero from '@/features/contact/components/ContactHero';
import ContactMain from '@/features/contact/components/ContactMain';
import InternationalContacts from '@/features/contact/components/InternationalContacts';
import RegionalPresence from '@/features/contact/components/RegionalPresence';
import SocialMediaSection from '@/features/contact/components/SocialMediaSection';

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactMain />

      <InternationalContacts contacts={internationalContacts} />
      <RegionalPresence offices={regionalOffices}/>
      <SocialMediaSection/>
    </main>
  );
}