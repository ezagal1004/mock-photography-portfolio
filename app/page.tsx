// page.tsx
import { Navbar } from "./components/navbar/Navbar";
import { PhotographerBio } from "./components/photographer/PhotographerBio";
import { PortfolioStats } from "./components/photographer/PortfolioStats";
import { PhotographerContact } from "./components/photographer/PhotographerContacts";
import { ShutterHero } from "./components/shutter/ShutterHero";

export default function Home() {
  return (
    <div data-page-content className="relative h-screen w-full overflow-hidden bg-black">
      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")'
        }}
      />

      <Navbar />

      {/* Main content - clean three column layout */}
      <div className="flex justify-center items-center h-full gap-32 px-24">
        <div id="photographer-bio">
          <PhotographerBio />
        </div>
        <ShutterHero />
        <div id="portfolio-stats">
          <PortfolioStats />
        </div>
      </div>

      {/* Bottom contact */}
      <div id="photographer-contact" className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <PhotographerContact />
      </div>
    </div>
  );
}