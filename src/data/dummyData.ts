import { DataRow } from '../types/data';
import { subDays, subMonths, addDays } from 'date-fns';

// Sample data arrays for generating realistic combinations
const firstNames = [
  'John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Lisa',
  'William', 'Jennifer', 'Richard', 'Linda', 'Joseph', 'Patricia', 'Thomas',
  'Barbara', 'Christopher', 'Elizabeth', 'Daniel', 'Helen', 'Matthew', 'Nancy',
  'Anthony', 'Betty', 'Mark', 'Sandra', 'Donald', 'Ashley', 'Steven', 'Kimberly'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez',
  'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
  'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark',
  'Ramirez', 'Lewis', 'Robinson', 'Walker'
];

const insuranceCarriers = [
  { name: 'BCBS OF COLORADO', plan: 'FEP PPO INN' },
  { name: 'AETNA', plan: 'PPO' },
  { name: 'CIGNA', plan: 'OPEN ACCESS PLUS' },
  { name: 'UNITEDHEALTHCARE', plan: 'CHOICE PLUS' },
  { name: 'HUMANA', plan: 'CHOICE CARE' },
  { name: 'KAISER PERMANENTE', plan: 'HMO' },
  { name: 'ANTHEM', plan: 'BLUE CROSS BLUE SHIELD' },
  { name: 'MOLINA', plan: 'MARKETPLACE' }
];

const statuses = [
  'NCOF - RESUBMITTED',
  'REJECTED',
  'PENDING',
  'CALL',
  'APPROVED',
  'DENIED',
  'PENDING REVIEW',
  'RESUBMITTED',
  'UNDER REVIEW',
  'COMPLETED'
];

const pmsSyncStatuses = [
  'Not synced',
  'Synced',
  'Sync pending',
  'Sync failed',
  'In progress'
];

const providerFirstNames = [
  'Dr. James', 'Dr. Mary', 'Dr. Robert', 'Dr. Patricia', 'Dr. John',
  'Dr. Jennifer', 'Dr. Michael', 'Dr. Linda', 'Dr. William', 'Dr. Elizabeth'
];

const providerLastNames = [
  'Anderson', 'Taylor', 'Thomas', 'Hernandez', 'Moore',
  'Martin', 'Jackson', 'Thompson', 'White', 'Harris'
];

// Helper function to get random item from array
const getRandomItem = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

// Helper function to get random number in range
const getRandomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Helper function to get random date within range
const getRandomDate = (start: Date, end: Date): Date => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
};

// Generate a single data row
const generateDataRow = (id: number): DataRow => {
  const firstName = getRandomItem(firstNames);
  const lastName = getRandomItem(lastNames);
  const insurance = getRandomItem(insuranceCarriers);
  const status = getRandomItem(statuses);
  const pmsStatus = getRandomItem(pmsSyncStatuses);
  const providerFirstName = getRandomItem(providerFirstNames);
  const providerLastName = getRandomItem(providerLastNames);
  
  const serviceDate = getRandomDate(subMonths(new Date(), 6), addDays(new Date(), 30));
  const lastUpdated = getRandomDate(subDays(serviceDate, 30), new Date());
  const dateSent = getRandomDate(subDays(serviceDate, 7), serviceDate);
  const dateSentOrig = dateSent;
  
  const userInitials = `${firstName.charAt(0)}${lastName.charAt(0)}`;
  
  return {
    id: `row-${id}`,
    patient: {
      id: getRandomNumber(10000, 99999),
      firstName,
      lastName
    },
    serviceDate,
    insuranceCarrier: {
      name: insurance.name,
      plan: insurance.plan,
      isPrimary: Math.random() > 0.3 // 70% chance of being primary
    },
    amount: getRandomNumber(1000, 50000) / 100, // Amounts between $10.00 and $500.00
    status,
    lastUpdated,
    user: {
      initials: userInitials,
      name: `${firstName} ${lastName}`
    },
    dateSent,
    dateSentOrig,
    pmsSyncStatus: pmsStatus,
    provider: {
      id: getRandomNumber(100000000000, 999999999999).toString(),
      firstName: providerFirstName,
      lastName: providerLastName
    }
  };
};

// Generate all dummy data
export const generateDummyData = (count: number = 250): DataRow[] => {
  const data: DataRow[] = [];
  for (let i = 1; i <= count; i++) {
    data.push(generateDataRow(i));
  }
  return data;
};

// Export the generated data
export const dummyData = generateDummyData();
