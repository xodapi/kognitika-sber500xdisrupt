import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import ApplicationPage from './ApplicationPage';
import ArchitecturePage from './ArchitecturePage';
import CompetitorDetailPage from './CompetitorDetailPage';
import CompetitorsPage from './CompetitorsPage';
import GTMPage from './GTMPage';
import HypothesisPage from './HypothesisPage';
import SciencePage from './SciencePage';
import InvestorSummaryPage from './InvestorSummaryPage';
import MetricsPage from './MetricsPage';
import MethodologyPage from './MethodologyPage';
import PublicationDetailPage from './PublicationDetailPage';
import PublicationsPage from './PublicationsPage';
import ResearchHubPage from './ResearchHubPage';
import { findCompetitor, findPublication } from './research-data';
import { resolveResearchRoute } from './route-resolution';
import './styles.css';

const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
const route = resolveResearchRoute(pathname);

const page = route.kind === 'science' ? <SciencePage />
  : route.kind === 'summary' ? <InvestorSummaryPage />
    : route.kind === 'research' ? <ResearchHubPage />
      : route.kind === 'competitors' ? <CompetitorsPage />
        : route.kind === 'competitor-detail' ? <CompetitorDetailPage competitor={findCompetitor(route.slug)!} />
          : route.kind === 'publications' ? <PublicationsPage />
            : route.kind === 'publication-detail' ? <PublicationDetailPage publication={findPublication(route.slug)!} />
              : route.kind === 'methodology' ? <MethodologyPage />
                : route.kind === 'application' ? <ApplicationPage />
                  : route.kind === 'hypothesis' ? <HypothesisPage />
                    : route.kind === 'architecture' ? <ArchitecturePage />
                      : route.kind === 'metrics' ? <MetricsPage />
                        : route.kind === 'gtm' ? <GTMPage />
                          : <App />;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {page}
  </StrictMode>,
);
