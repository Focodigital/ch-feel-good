import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';

export default function useSiteContent() {
  const [content, setContent] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const records = await base44.entities.SiteContent.list();
      const map = {};
      records.forEach(r => {
        map[r.section_key] = r;
      });
      setContent(map);
      setLoading(false);
    }
    load();
  }, []);

  const get = (key, fallback = '') => content[key]?.value || fallback;
  
  return { content, get, loading };
}