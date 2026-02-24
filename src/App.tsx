import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { Protocol } from './sections/Protocol';
import { Features } from './sections/Features';
import { RoutingStrategies } from './sections/RoutingStrategies';
import { APIDebugging } from './sections/APIDebugging';
import { Architecture } from './sections/Architecture';
import { QuickStart } from './sections/QuickStart';
import { GitHubCTA } from './sections/GitHubCTA';
import { Footer } from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>
        <Hero />
        <Protocol />
        <Features />
        <RoutingStrategies />
        <APIDebugging />
        <Architecture />
        <QuickStart />
        <GitHubCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
