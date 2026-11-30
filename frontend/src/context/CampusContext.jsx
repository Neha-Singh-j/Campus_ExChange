import { useCallback, useEffect, useMemo, useState } from 'react';
import { CAMPUSES, DEFAULT_CAMPUS_ID, makeCustomCampus } from '../data/campuses';
import { CampusContext } from './useCampus';

const ID_KEY = 'campuszon.campusId';
const CUSTOM_KEY = 'campuszon.customCampuses';

const readJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function CampusProvider({ children }) {
  const [customCampuses, setCustomCampuses] = useState(() => readJSON(CUSTOM_KEY, []));
  const [campusId, setCampusId] = useState(() => {
    try {
      return localStorage.getItem(ID_KEY) || DEFAULT_CAMPUS_ID;
    } catch {
      return DEFAULT_CAMPUS_ID;
    }
  });

  const campuses = useMemo(() => [...CAMPUSES, ...customCampuses], [customCampuses]);
  const campus = campuses.find((c) => c.id === campusId) ?? CAMPUSES[0];

  useEffect(() => {
    try {
      localStorage.setItem(ID_KEY, campus.id);
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(customCampuses));
    } catch {
      /* storage unavailable - selection just won't persist */
    }
  }, [campus.id, customCampuses]);

  useEffect(() => {
    document.title = `Campus Exchange • ${campus.name}`;
  }, [campus.name]);

  const selectCampus = useCallback(
    (idOrLabelOrName) => {
      const hit = campuses.find(
        (c) => c.id === idOrLabelOrName || c.label === idOrLabelOrName || c.name === idOrLabelOrName
      );
      if (hit) setCampusId(hit.id);
    },
    [campuses]
  );

  const addCustomCampus = useCallback((name) => {
    const created = makeCustomCampus(name);
    setCustomCampuses((prev) => (prev.some((c) => c.id === created.id) ? prev : [...prev, created]));
    setCampusId(created.id);
    return created;
  }, []);

  const value = useMemo(
    () => ({ campus, campuses, selectCampus, addCustomCampus }),
    [campus, campuses, selectCampus, addCustomCampus]
  );

  return <CampusContext.Provider value={value}>{children}</CampusContext.Provider>;
}
