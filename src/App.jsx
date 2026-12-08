import { LanguageProvider } from './i18n/LanguageProvider';
import LandingPage from './LandingPage';

export default function App() {
  return (
    <LanguageProvider prerendered>
      <LandingPage />
    </LanguageProvider>
  );
}
