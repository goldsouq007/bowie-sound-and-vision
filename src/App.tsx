import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { RouterProvider, useRouter } from '@/components/Router';
import { HomePage } from '@/pages/HomePage';
import { TimelinePage } from '@/pages/TimelinePage';
import { ErasPage } from '@/pages/ErasPage';
import { DiscographyPage } from '@/pages/DiscographyPage';
import { ToursPage } from '@/pages/ToursPage';
import { FilmsPage } from '@/pages/FilmsPage';
import { FavouritesPage } from '@/pages/FavouritesPage';
import { ArticlesPage } from '@/pages/ArticlesPage';
import { MediaPage } from '@/pages/MediaPage';
import { QuizPage } from '@/pages/QuizPage';
import { InterviewsPage } from '@/pages/InterviewsPage';
import { YearPage } from '@/pages/YearPage';
import { MemoirPage } from '@/pages/MemoirPage';
import { LedgerPage } from '@/pages/LedgerPage';
import { ExhibitionsPage, ExhibitionViewer } from '@/pages/ExhibitionsPage';
import { MyStoryPage } from '@/pages/MyStoryPage';
import { WritingsPage, WritingPage } from '@/pages/WritingsPage';
import { memoirs } from '@/data/brothers';

function Routes() {
  const { path } = useRouter();

  const lifeMatch = path.match(/^\/life\/(\d{4})$/);
  if (lifeMatch) {
    const year = Number(lifeMatch[1]);
    if (year >= 1981 && year <= new Date().getFullYear()) return <YearPage key={year} year={year} />;
  }

  const memoirMatch = path.match(/^\/bowie-years\/([a-z-]+)$/);
  if (memoirMatch) {
    const m = memoirs.find((x) => x.id === memoirMatch[1]);
    if (m) return <MemoirPage key={m.id} memoirId={m.id} />;
  }

  const writingMatch = path.match(/^\/writings\/([a-z0-9-]+)$/);
  if (writingMatch) return <WritingPage key={writingMatch[1]} id={writingMatch[1]} />;

  const exhibitionMatch = path.match(/^\/exhibitions\/([a-z0-9-]+)$/);
  if (exhibitionMatch) return <ExhibitionViewer key={exhibitionMatch[1]} id={exhibitionMatch[1]} />;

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
    case '/favourites':
      return <FavouritesPage />;
    case '/articles':
      return <ArticlesPage />;
    case '/media':
      return <MediaPage />;
    case '/quiz':
      return <QuizPage />;
    case '/interviews':
      return <InterviewsPage />;
    case '/life':
      return <MyStoryPage />;
    case '/ledger':
      return <LedgerPage />;
    case '/journey':
      return <MyStoryPage />;
    case '/writings':
      return <WritingsPage />;
    case '/exhibitions':
      return <ExhibitionsPage />;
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
