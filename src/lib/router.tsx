'use client';
import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type Page =
  | 'home'
  | 'study-abroad'
  | 'skilled-migration'
  | 'work-permit'
  | 'tourist-visa'
  | 'hajj-umrah'
  | 'about'
  | 'contact'
  | 'country-malta'
  | 'country-new-zealand'
  | 'country-hungary'
  | 'country-australia'
  | 'country-italy'
  | 'country-austria'
  | 'country-czech-republic'
  | 'country-malaysia';

interface RouterContextType {
  currentPage: Page;
  navigate: (page: Page) => void;
  goHome: () => void;
}

const RouterContext = createContext<RouterContextType>({
  currentPage: 'home',
  navigate: () => {},
  goHome: () => {},
});

export function useRouter() {
  return useContext(RouterContext);
}

function getInitialPage(): Page {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as Page;
  if (hash && ['home','study-abroad','skilled-migration','work-permit','tourist-visa','hajj-umrah','about','contact','country-malta','country-new-zealand','country-hungary','country-australia','country-italy','country-austria','country-czech-republic','country-malaysia'].includes(hash)) {
    return hash;
  }
  return 'home';
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<Page>(getInitialPage);

  const navigate = useCallback((page: Page) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goHome = useCallback(() => navigate('home'), [navigate]);

  return (
    <RouterContext.Provider value={{ currentPage, navigate, goHome }}>
      {children}
    </RouterContext.Provider>
  );
}
