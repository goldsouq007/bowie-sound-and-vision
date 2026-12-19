import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { RouterProvider, useRouter } from '@/components/Router';
import { HomePage } from '@/pages/HomePage';
import { TimelinePage } from '@/pages/TimelinePage';
import { ErasPage } from '@/pages/ErasPage';
import { DiscographyPage } from '@/pages/DiscographyPage';
import { ToursPage } from '@/pages/ToursPage';
import { FilmsPage } from '@/pages/FilmsPage';
import { MemoriesPage } from '@/pages/MemoriesPage';
import { JourneyPage } from '@/pages/JourneyPage';
import { InterviewsPage } from '@/pages/InterviewsPage';
import { YearPage } from '@/pages/YearPage';
import { LifeIndexPage } from '@/pages/LifeIndexPage';
import { FavouritesPage } from '@/pages/FavouritesPage';
import { ArticlesPage } from '@/pages/ArticlesPage';
import { MediaPage } from '@/pages/MediaPage';
import { QuizPage } from '@/pages/QuizPage';

function Routes() {
  const { path } = useRouter();

  const lifeMatch = path.match(/^\/life\/(\d{4})$/);
  if (lifeMatch) {
    const year = Number(lifeMatch[1]);
    if (year >= 1985 && year <= new Date().getFullYear()) return <YearPage key={year} year={year} />;
  }

  switch (path) {
    case '/timeline':
      return <TimelinePage />;
    case '/eras':
      return <ErasPage />;
    case '/discography':
      return <DiscographyPage />;
    case '/tours':
      return <ToursPage />;
    case '/films':
      return <FilmsPage />;
    case '/memories':
      return <MemoriesPage />;
    case '/journey':
      return <JourneyPage />;
    case '/interviews':
      return <InterviewsPage />;
    case '/life':
      return <LifeIndexPage />;
    case '/favourites':
      return <FavouritesPage />;
    case '/articles':
      return <ArticlesPage />;
    case '/media':
      return <MediaPage />;
    case '/quiz':
      return <QuizPage />;
    default:
      return <HomePage />;
  }
}

function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}

export default App;
