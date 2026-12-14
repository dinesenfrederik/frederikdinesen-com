'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import TestMixModal, { type ServiceKey } from './TestMixModal';

interface TestMixModalContextType {
  openModal: (service?: ServiceKey) => void;
  closeModal: () => void;
  isOpen: boolean;
}

const TestMixModalContext = createContext<TestMixModalContextType>({
  openModal: () => {},
  closeModal: () => {},
  isOpen: false,
});

export function TestMixModalProvider({ children, lang = 'da' }: { children: React.ReactNode; lang?: 'da' | 'en' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [service, setService] = useState<ServiceKey>('test');

  const openModal = useCallback((s: ServiceKey = 'test') => {
    setService(s);
    setIsOpen(true);
  }, []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  return (
    <TestMixModalContext.Provider value={{ openModal, closeModal, isOpen }}>
      {children}
      <TestMixModal isOpen={isOpen} onClose={closeModal} lang={lang} defaultService={service} />
    </TestMixModalContext.Provider>
  );
}

export function useTestMixModal() {
  return useContext(TestMixModalContext);
}
