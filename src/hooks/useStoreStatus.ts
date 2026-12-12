import { useEffect, useState } from 'react';
import { getStoreStatus, type StoreStatus } from '../utils/hours';

/** Status aberto/fechado atualizado a cada minuto (fuso de São Paulo). */
export function useStoreStatus(): StoreStatus {
  const [status, setStatus] = useState(() => getStoreStatus());
  useEffect(() => {
    const id = window.setInterval(() => setStatus(getStoreStatus()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}
