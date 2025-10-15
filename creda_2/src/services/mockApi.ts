import { CreditCard, Transaction, UserProfile } from '../types';

// MOCK DATA - In a real app, this would come from a backend API.
const MOCK_CARDS: CreditCard[] = [
  { id: 'c1', last4: '4242', cardType: 'visa', bankName: 'Quantum Bank', cardHolder: 'Vedant Sharma', expiry: '12/28', outstanding: 15750.55, dueDate: '25 Oct 2025', limit: 150000, bgColor: 'bg-gradient-to-tr from-blue-900 to-blue-500' },
  { id: 'c2', last4: '8016', cardType: 'mastercard', bankName: 'Apex Financial', cardHolder: 'Vedant Sharma', expiry: '08/27', outstanding: 3250.00, dueDate: '28 Oct 2025', limit: 75000, bgColor: 'bg-gradient-to-tr from-gray-800 to-red-600' },
  { id: 'c3', last4: '1121', cardType: 'amex', bankName: 'Prestige Holdings', cardHolder: 'Vedant Sharma', expiry: '02/29', outstanding: 89900.20, dueDate: '30 Oct 2025', limit: 300000, bgColor: 'bg-gradient-to-tr from-gray-600 to-green-500' },
];

const MOCK_TRANSACTIONS: Transaction[] = [
    { id: 't1', cardId: 'c1', merchant: 'Zomato', amount: 450.00, date: '2025-10-14', category: 'Food' },
    { id: 't2', cardId: 'c1', merchant: 'Myntra', amount: 3200.00, date: '2025-10-13', category: 'Shopping' },
    { id: 't3', cardId: 'c2', merchant: 'Uber', amount: 280.50, date: '2025-10-12', category: 'Travel' },
    { id: 't4', cardId: 'c1', merchant: 'Airtel Bill', amount: 1199.00, date: '2025-10-11', category: 'Bills' },
    { id: 't5', cardId: 'c3', merchant: 'Emirates Airlines', amount: 45000.00, date: '2025-10-10', category: 'Travel' },
];

const MOCK_PROFILE: UserProfile = {
  firstName: 'Vedant',
  lastName: 'Sharma',
  email: 'vedant.s@example.com',
  phoneNumber: '9876543210',
  address: '123 Fintech Avenue, Mumbai, India',
  cibilScore: 785,
};

// SIMULATE API CALLS
export const fetchCards = async (): Promise<CreditCard[]> => {
  console.log("API CALL: Fetching cards...");
  return new Promise(resolve => setTimeout(() => resolve(MOCK_CARDS), 800));
};

export const fetchTransactions = async (cardId: string): Promise<Transaction[]> => {
  console.log(`API CALL: Fetching transactions for card ${cardId}...`);
  const filtered = MOCK_TRANSACTIONS.filter(t => t.cardId === cardId);
  return new Promise(resolve => setTimeout(() => resolve(filtered), 600));
};

export const fetchProfile = async (): Promise<UserProfile> => {
  console.log("API CALL: Fetching profile...");
  return new Promise(resolve => setTimeout(() => resolve(MOCK_PROFILE), 500));
};
