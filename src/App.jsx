import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Statistics from './components/Statistics';
import Profile from './components/Profile';
import Organization from './components/Organization';
import Services from './components/Services';
import Budget from './components/Budget';
import Activities from './components/Activities';
import LocationMap from './components/LocationMap';
import KknStructure from './components/KknStructure';
import Footer from './components/Footer';
import { usePublicData } from './hooks/usePublicData';

export default function App() {
  const { statistics, profile, budget, logoUrl, budgetState } = usePublicData();

  return (
    <>
      <a href="#konten-utama" className="skip-link">
        Langsung ke konten utama
      </a>

      <Navbar logoUrl={logoUrl} />

      <main id="konten-utama">
        <Hero profile={profile} />

        <Statistics statistics={statistics} profile={profile} />

        <Profile profile={profile} />

        <Organization profile={profile} />

        <Services profile={profile} />

        <Budget
          budget={budget}
          loading={budgetState.loading}
          refreshing={budgetState.refreshing}
          error={budgetState.error}
          onRetry={budgetState.refresh}
        />

        <Activities profile={profile} />

        <LocationMap profile={profile} />

        <KknStructure profile={profile} />
      </main>

      <Footer profile={profile} logoUrl={logoUrl} />
    </>
  );
}
