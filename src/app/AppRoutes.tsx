import { Routes, Route, Navigate } from 'react-router-dom';
import { SiteLayout } from '@/app/SiteLayout';
import { HomePage } from '@/pages/HomePage';
import { PracticesPage } from '@/pages/PracticesPage';
import { ExpertsPage } from '@/pages/ExpertsPage';
import { ForumProgramsPage } from '@/pages/ForumProgramsPage';
import { ForumProgramPage } from '@/pages/ForumProgramPage';
import { ServicePage } from '@/pages/ServicePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { InsightsPage } from '@/pages/InsightsPage';
import { InsightArticlePage } from '@/pages/InsightArticlePage';

/** Shared route tree for client and SSR prerender. */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/research" element={<Navigate to="/practices/market-research" replace />} />
        <Route path="/practices" element={<PracticesPage />} />
        <Route path="/practices/:serviceId" element={<ServicePage />} />
        <Route path="/experts" element={<ExpertsPage />} />
        <Route path="/forum-programs" element={<ForumProgramsPage />} />
        <Route path="/forum-programs/:slug" element={<ForumProgramPage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/insights/:slug" element={<InsightArticlePage />} />
        <Route path="/en" element={<HomePage />} />
        <Route path="/en/research" element={<Navigate to="/en/practices/market-research" replace />} />
        <Route path="/en/practices" element={<PracticesPage />} />
        <Route path="/en/practices/:serviceId" element={<ServicePage />} />
        <Route path="/en/experts" element={<ExpertsPage />} />
        <Route path="/en/forum-programs" element={<ForumProgramsPage />} />
        <Route path="/en/forum-programs/:slug" element={<ForumProgramPage />} />
        <Route path="/en/insights" element={<InsightsPage />} />
        <Route path="/en/insights/:slug" element={<InsightArticlePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
