import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { FoundersPage } from './pages/FoundersPage';
import { NetworkingTipsPage } from './pages/NetworkingTipsPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { MembersPage } from './pages/MembersPage';
import { MemberDetailPage } from './pages/MemberDetailPage';
import { ContactPage } from './pages/ContactPage';
import { JoinPage } from './pages/JoinPage';
import { RulesPage } from './pages/RulesPage';
import { EventsPage } from './pages/EventsPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-28 text-center sm:px-6">
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">404</span>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-[#14191F]">Page Not Found</h1>
      <p className="mt-3 text-sm text-[#525B66]">
        The page you requested does not exist on Jhunjhunu Leaders Forum.
      </p>
      <Link
        to="/"
        className="mt-7 inline-block bg-[#14191F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] transition-colors hover:bg-[#1B3B36]"
      >
        Return Home
      </Link>
    </section>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#FAF8F4] text-[#14191F]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/founders" element={<FoundersPage />} />
            <Route path="/networking-tips" element={<NetworkingTipsPage />} />
            <Route path="/networking-tips/:slug" element={<ArticleDetailPage />} />
            <Route path="/members" element={<MembersPage />} />
            <Route path="/members/:slug" element={<MemberDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/join" element={<JoinPage />} />
            <Route path="/rules" element={<RulesPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
