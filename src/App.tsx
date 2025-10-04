import { useState } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import DestinationDetail from './pages/DestinationDetail';
import TravelTips from './pages/TravelTips';
import Experiences from './pages/Experiences';
import Blog from './pages/Blog';
import About from './pages/About';
import Contact from './pages/Contact';

type Page = 'home' | 'destinations' | 'destination-detail' | 'travel-tips' | 'experiences' | 'blog' | 'about' | 'contact';

interface PageParams {
  id?: string;
  destination?: string;
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [pageParams, setPageParams] = useState<PageParams>({});

  const handleNavigate = (page: string, params?: any) => {
    setCurrentPage(page as Page);
    setPageParams(params || {});
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'destinations':
        return <Destinations onNavigate={handleNavigate} />;
      case 'destination-detail':
        return (
          <DestinationDetail
            destinationId={pageParams.id || ''}
            onNavigate={handleNavigate}
          />
        );
      case 'travel-tips':
        return <TravelTips onNavigate={handleNavigate} />;
      case 'experiences':
        return <Experiences onNavigate={handleNavigate} />;
      case 'blog':
        return <Blog onNavigate={handleNavigate} />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact initialDestination={pageParams.destination} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-grow">{renderPage()}</main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
