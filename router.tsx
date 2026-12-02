import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  search: '',
  navigate: () => {},
});

export function normalizePathname(rawPath: string): string {
  const withoutQuery = rawPath.split('?')[0].split('#')[0] || '/';
  if (withoutQuery.length > 1 && withoutQuery.endsWith('/')) {
    return withoutQuery.slice(0, -1);
  }
  return withoutQuery || '/';
}

function splitTarget(to: string): { pathname: string; search: string; hash: string } {
  let remaining = to;
  let hash = '';
  const hashIdx = remaining.indexOf('#');
  if (hashIdx !== -1) {
    hash = remaining.slice(hashIdx + 1);
    remaining = remaining.slice(0, hashIdx);
  }
  let search = '';
  const queryIdx = remaining.indexOf('?');
  if (queryIdx !== -1) {
    search = remaining.slice(queryIdx);
    remaining = remaining.slice(0, queryIdx);
  }
  return {
    pathname: normalizePathname(remaining || '/'),
    search,
    hash,
  };
}

interface RouterProviderProps {
  initialPath?: string;
  children: React.ReactNode;
}

export const RouterProvider: React.FC<RouterProviderProps> = ({ initialPath = '/', children }) => {
  const [locationState, setLocationState] = useState<{ pathname: string; search: string }>(() => {
    if (typeof window !== 'undefined') {
      return {
        pathname: normalizePathname(window.location.pathname),
        search: window.location.search || '',
      };
    }
    const parsed = splitTarget(initialPath);
    return { pathname: parsed.pathname, search: parsed.search };
  });

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: normalizePathname(window.location.pathname),
        search: window.location.search || '',
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    if (typeof window === 'undefined') return;
    const { pathname, search, hash } = splitTarget(to);
    const fullTarget = `${pathname}${search}${hash ? `#${hash}` : ''}`;

    const isSamePath = pathname === normalizePathname(window.location.pathname);

    if (options?.replace) {
      window.history.replaceState({}, '', fullTarget);
    } else {
      window.history.pushState({}, '', fullTarget);
    }

    setLocationState({ pathname, search });

    if (hash) {
      const scrollToTarget = () => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return true;
        }
        return false;
      };
      if (!isSamePath || !scrollToTarget()) {
        requestAnimationFrame(() => {
          setTimeout(scrollToTarget, 60);
        });
      }
    } else if (!isSamePath) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname: locationState.pathname, search: locationState.search, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  replace?: boolean;
}

export const Link: React.FC<LinkProps> = ({ to, replace, onClick, target, children, ...rest }) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(e);
    }
    if (
      e.defaultPrevented ||
      target === '_blank' ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    navigate(to, { replace });
  };

  return (
    <a href={to} target={target} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
