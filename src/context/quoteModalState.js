import { createContext, useContext } from 'react';

export const QuoteModalContext = createContext({
  isOpen: false,
  openCount: 0,
  defaultProject: '',
  openQuoteModal: () => {},
  closeQuoteModal: () => {},
});

export const useQuoteModal = () => useContext(QuoteModalContext);
