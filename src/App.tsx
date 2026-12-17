/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { Navigate, Route, Routes } from 'react-router';
import { Layout } from './Layout.tsx';
import { CharacterListPage } from './pages/CharacterListPage.tsx';
import { CharacterDetailPage } from './pages/CharacterDetailPage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/character?page=1" replace />} />
        <Route path="/character" element={<CharacterListPage />}>
          <Route path=":id" element={<CharacterDetailPage />} />
        </Route>
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
