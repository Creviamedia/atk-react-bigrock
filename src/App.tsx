import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const SustainabilityPage = lazy(() => import('./pages/SustainabilityPage'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function lazyRoute(element: JSX.Element) {
  return <Suspense fallback={null}>{element}</Suspense>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={lazyRoute(<AboutPage />)} />
        <Route path="/contact" element={lazyRoute(<ContactPage />)} />
        <Route path="/services" element={lazyRoute(<ServicesPage />)} />
        <Route path="/sustainability" element={lazyRoute(<SustainabilityPage />)} />
        <Route path="/testimonials" element={lazyRoute(<TestimonialsPage />)} />
        <Route path="/work" element={lazyRoute(<WorkPage />)} />
        <Route path="/work/:slug" element={lazyRoute(<ProjectPage />)} />
        <Route path="/blog" element={lazyRoute(<BlogPage />)} />
        <Route path="/blog/:slug" element={lazyRoute(<BlogPostPage />)} />
        <Route path="*" element={lazyRoute(<NotFoundPage />)} />
      </Route>
    </Routes>
  );
}
