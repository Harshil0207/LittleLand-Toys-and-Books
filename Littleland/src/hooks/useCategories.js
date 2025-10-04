import { useEffect, useState } from "react";
import { getCategories } from "@/api/categories";

export function useCategories(params = {}) {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isActive = true;
    const load = async () => {
      try {
        setLoading(true);
        const data = await getCategories(params);
        // API returns { categories, subcategories }
        const cats = Array.isArray(data.categories) ? data.categories : [];
        const subs = Array.isArray(data.subcategories) ? data.subcategories : [];
        if (isActive) {
          setCategories(cats);
          setSubcategories(subs);
        }
      } catch (err) {
        if (isActive) setError(err);
      } finally {
        if (isActive) setLoading(false);
      }
    };
    load();
    return () => {
      isActive = false;
    };
  }, [JSON.stringify(params)]);

  return { categories, subcategories, loading, error };
}


