import React, { useState, useCallback } from 'react';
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

  return (
    <QuoteModalContext.Provider
      value={{
        isOpen: state.isOpen,
        openCount: state.openCount,
        defaultProject: state.defaultProject,
        openQuoteModal,
        closeQuoteModal,
      }}
    >
      {children}
    </QuoteModalContext.Provider>
  );
}
