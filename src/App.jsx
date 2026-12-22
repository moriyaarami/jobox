import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { lazy } from 'react';

import { SearchProvider } from './contexts/SearchContext';
import { PaymentProvider } from './contexts/PaymentContext';
import { PrivacyProvider } from './contexts/PrivacyContext';
import { AdminProvider } from './contexts/AdminContext';
import { AccessibilityProvider } from './components/AccessibilityProvider';
import Layout from './components/Layout';
import LazyWrapper from './components/LazyWrapper';
import { Routes as AppRoutes } from './lib/routes';
import './App.css';
import SettingPage from './pages/SettingPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Toaster } from './components/ui/sonner';


// Lazy load components for better performance
const HomePage = lazy(() => import('./pages/HomePage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const SignupPage = lazy(() => import('./pages/SignupPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const ChatPage = lazy(() => import('./pages/ChatPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const ProfilePageEmployer = lazy(() => import('./pages/ProfilePageEmployer'));
const OnBoardingPage = lazy(() => import('./pages/OnBoarding'));
const OnboardingWizard = lazy(() => import('./pages/OnboardingWizard'));
const TermsPage = lazy(() => import('./pages/TermsPage'));

function App() {

  return (
    <AccessibilityProvider>
      <SearchProvider>
        <PaymentProvider>
          <PrivacyProvider>
            <AdminProvider>
              <Toaster position="top-right" />
              <Router>
                <Routes>
                  {/* Routes without layout (login, signup) — guests only */}
                  <Route path={AppRoutes.login} element={
                    <ProtectedRoute guestOnly redirectTo={AppRoutes.home}>
                      <LazyWrapper>
                        <LoginPage />
                      </LazyWrapper>
                    </ProtectedRoute>
                  } />
                  <Route path={AppRoutes.signup} element={
                    <ProtectedRoute guestOnly redirectTo={AppRoutes.home}>
                      <LazyWrapper>
                        <SignupPage />
                      </LazyWrapper>
                    </ProtectedRoute>
                  } />
                  <Route path={AppRoutes.onboarding} element={
                    <LazyWrapper>
                      <OnBoardingPage />
                    </LazyWrapper>
                  } />

                  <Route path={AppRoutes.OnboardingWizard} element={
                    <LazyWrapper>
                      <OnboardingWizard />
                    </LazyWrapper>
                  } />
                  <Route path={AppRoutes.terms} element={
                    <LazyWrapper>
                      <TermsPage />
                    </LazyWrapper>} />

                  {/* Routes with layout */}

                  <Route path="/" element={<Layout />}>
                    <Route index element={
                      <LazyWrapper>
                        <HomePage />
                      </LazyWrapper>
                    } />

                    {/* Private routes — guests are redirected to login */}
                    <Route path={AppRoutes.search} element={
                      <ProtectedRoute>
                        <LazyWrapper>
                          <SearchPage />
                        </LazyWrapper>
                      </ProtectedRoute>
                    } />
                    <Route path='/employer/profile/:id' element={
                      <ProtectedRoute>
                        <LazyWrapper>
                          <ProfilePageEmployer />
                        </LazyWrapper>
                      </ProtectedRoute>
                    } />
                    <Route path="/profile/:id" element={
                      <ProtectedRoute>
                        <LazyWrapper>
                          <ProfilePage />
                        </LazyWrapper>
                      </ProtectedRoute>
                    } />
                    <Route path={AppRoutes.messages} element={
                      <ProtectedRoute>
                        <LazyWrapper>
                          <ChatPage />
                        </LazyWrapper>
                      </ProtectedRoute>
                    } />
                    <Route path={AppRoutes.settings} element={
                      <ProtectedRoute>
                        <SettingPage />
                      </ProtectedRoute>
                    } />
                    <Route path={AppRoutes.notFound} element={
                      <LazyWrapper>
                        <NotFoundPage />
                      </LazyWrapper>
                    } />

                    {/* Catch all route - redirect to 404 */}
                    <Route path="*" element={<Navigate to={AppRoutes.notFound} replace />} />
                  </Route>

                </Routes>
              </Router>

            </AdminProvider>
          </PrivacyProvider>
        </PaymentProvider>
      </SearchProvider>

    </AccessibilityProvider>
  );
}

export default App;
