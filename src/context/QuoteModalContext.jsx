import React, { useState, useCallback, useMemo } from 'react';
import { QuoteModalContext } from './quoteModalState';

export function QuoteModalProvider({ children }) {
  const [state, setState] = useState({
    isOpen: false,
    openCount: 0,
    defaultProject: '',
  });

  const openQuoteModal = useCallback((projectHint = '') => {
    setState((prev) => ({
      isOpen: true,
      openCount: prev.openCount + 1,
      defaultProject: typeof projectHint === 'string' ? projectHint : '',
    }));
  }, []);

  const closeQuoteModal = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isOpen: false,
    }));
  }, []);

  const value = useMemo(
    () => ({
      isOpen: state.isOpen,
      openCount: state.openCount,
      defaultProject: state.defaultProject,
      openQuoteModal,
      closeQuoteModal,
    }),
    [state.isOpen, state.openCount, state.defaultProject, openQuoteModal, closeQuoteModal]
  );

  return (
    <QuoteModalContext.Provider value={value}>
      {children}
    </QuoteModalContext.Provider>
  );
}
