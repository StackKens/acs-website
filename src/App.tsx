/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { AppProvider, useAppRouter } from './components/RouterContext';
import { appLoginUrl, appSignupUrl } from './site';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SignInModal } from './components/SignInModal';
import { HomePage } from './pages/HomePage';
import { FeaturesPage } from './pages/FeaturesPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsOfOperationPage } from './pages/TermsOfOperationPage';

function ExternalRedirect({ to, label }: { to: string; label: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-6 text-center">
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        Taking you to the ACS platform…
      </p>
      <a href={to} className="text-sm font-medium underline underline-offset-4">
        {label}
      </a>
    </div>
  );
}

function AppShell() {
  const { route } = useAppRouter();

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0D0D0D] dark:bg-black dark:text-white">
      <Navbar />
      <main className="flex-1">
        {route === '/' && <HomePage />}
        {route === '/features' && <FeaturesPage />}
        {route === '/how-it-works' && <HowItWorksPage />}
        {route === '/pricing' && <PricingPage />}
        {route === '/about' && <AboutPage />}
        {route === '/contact' && <ContactPage />}
        {route === '/privacy' && <PrivacyPolicyPage />}
        {route === '/terms' && <TermsOfOperationPage />}
        {route === '/login' && (
          <ExternalRedirect to={appLoginUrl} label="Sign in to the ACS platform" />
        )}
        {route === '/get-started' && (
          <ExternalRedirect to={appSignupUrl} label="Create your school account" />
        )}
      </main>
      <Footer />
      <SignInModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
