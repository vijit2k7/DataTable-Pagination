# Data Table Pagination

A responsive React TypeScript application featuring a comprehensive data table with sorting, filtering, and pagination capabilities. Built to match a specific design specification with modern UI/UX practices.

## Features

- **Data Table**: Displays patient records with 11 columns including Patient, Service Date, Insurance Carrier, Amount, Status, Last Updated, User, Date Sent, Date Sent Orig, PMS Sync Status, and Provider
- **Sorting**: Click column headers to sort by Patient Name, Status, Service Date, or Last Updated (ascending/descending)
- **Filtering**: 
  - Text search on Patient Name (contains search)
  - Status dropdown filter with single-select
- **Pagination**: Client-side pagination with Previous/Next navigation and page size selection (10/25/50 entries)
- **Responsive Design**: Mobile-friendly layout with horizontal scrolling for table content
- **Loading States**: Simple spinner during data loading
- **Empty States**: Helpful messages when no data is found

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS for utility-first styling
- **Build Tool**: Create React App
- **Date Handling**: date-fns for date formatting
- **Utilities**: clsx for conditional class names

## Project Structure

```
src/
├── components/          # React components
│   ├── DataTable.tsx   # Main table component
│   ├── TableHeader.tsx # Sortable column headers
│   ├── TableRow.tsx    # Individual data rows
│   ├── TableFilters.tsx # Search and filter controls
│   └── TablePagination.tsx # Pagination controls
├── types/              # TypeScript interfaces
│   └── data.ts        # Data structure definitions
├── utils/              # Utility functions
│   └── tableUtils.ts  # Sorting, filtering, pagination logic
├── data/               # Data generation
│   └── dummyData.ts   # 250+ realistic dummy records
├── App.tsx            # Main application component
└── index.tsx          # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd DataTable-Pagination
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

## Architecture Notes

### State Management
- Uses React hooks (useState, useEffect) for local state management
- Centralized state in App component with prop drilling to child components
- Efficient re-rendering with proper dependency arrays in useEffect

### Data Flow
1. App component loads dummy data and manages global state
2. Data flows down through props to child components
3. User interactions trigger callbacks that bubble up to update state
4. State changes trigger re-renders with updated data

### Performance Considerations
- Client-side pagination for fast navigation
- Efficient filtering and sorting algorithms
- Memoized calculations where beneficial
- Responsive design with CSS Grid/Flexbox

## Trade-offs Made

### Pros
- **Simple Architecture**: No external state management libraries needed
- **Fast Performance**: Client-side operations for immediate feedback
- **Easy Maintenance**: Clear component separation and TypeScript types
- **Responsive**: Works well on all device sizes

### Cons
- **Client-side Only**: All data processing happens in browser (not suitable for very large datasets)
- **Memory Usage**: Loads all data at once (could be optimized with virtual scrolling for 10k+ rows)
- **No Persistence**: Filters and pagination state lost on page refresh

## Known Gaps & Future Improvements

### Immediate Enhancements
- [ ] Add column resizing functionality
- [ ] Implement row selection with checkboxes
- [ ] Add export functionality (CSV, Excel)
- [ ] Save filter/pagination state to localStorage

### Advanced Features
- [ ] Server-side pagination for large datasets
- [ ] Virtual scrolling for performance with 10k+ rows
- [ ] Advanced filtering (date ranges, numeric ranges)
- [ ] Column reordering via drag & drop
- [ ] Custom column visibility settings

### Technical Improvements
- [ ] Add unit tests with Jest/React Testing Library
- [ ] Implement error boundaries for better error handling
- [ ] Add accessibility improvements (ARIA labels, keyboard navigation)
- [ ] Performance monitoring and optimization

## Deployment

### Vercel Deployment
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically on push to main branch

### Alternative Deployment
- Build the project: `npm run build`
- Deploy the `build/` folder to any static hosting service

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).