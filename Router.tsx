import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type RouteState = { path: string; navigate: (to: string) => void };

const RouterContext = createContext<RouteState>({ path: '/', navigate: () => {} });

function currentPath() {
  const h = window.location.hash.replace(/^#/, '');
  return h === '' ? '/' : h;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(currentPath);

  useEffect(() => {
    const onHash = () => {
      setPath(currentPath());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (to: string) => {
    window.location.hash = to;
  };

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}
