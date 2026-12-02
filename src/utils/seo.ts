import { useEffect } from 'react';

export function usePageSEO(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | Crea College`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);
}
