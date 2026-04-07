# Production-Grade Audit Calendar

A comprehensive, Outlook-inspired calendar module built with React.js for tracking supplier quality audits.

## 🎯 Features

### Core Functionality
- **Multiple Views**: Year, Half-year, Quarter, Month, and List views
- **Advanced Filtering**: Multi-select filters for SQE, Region, Operation Centre, Supplier, and Status
- **Full-text Search**: Real-time client-side search across all audit fields
- **Interactive Tooltips**: Hover to see detailed audit information
- **Excel Export**: Export filtered or complete datasets to .xlsx format
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### Technical Highlights
- **Custom Calendar Logic**: Built from scratch without third-party calendar libraries
- **Performance Optimized**: Virtual scrolling for large datasets, memoization, lazy rendering
- **Accessible**: ARIA roles, keyboard navigation, screen reader support
- **Well-Tested**: Comprehensive unit tests with Jest and React Testing Library
- **Clean Architecture**: Separation of concerns, reusable hooks, modular components

## 📁 Project Structure

```
audit-calendar/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Calendar/           # Main calendar container
│   │   │   ├── Calendar.js
│   │   │   ├── Calendar.css
│   │   │   ├── CalendarHeader.js
│   │   │   ├── CalendarHeader.css
│   │   │   └── Calendar.test.js
│   │   ├── Views/              # Different calendar views
│   │   │   ├── YearView.js/css
│   │   │   ├── QuarterView.js/css
│   │   │   ├── MonthView.js/css
│   │   │   ├── ListView.js/css
│   │   │   └── *.test.js
│   │   ├── Filters/            # Filter panel
│   │   │   ├── FiltersPanel.js
│   │   │   ├── FiltersPanel.css
│   │   │   └── FiltersPanel.test.js
│   │   ├── Tooltip/            # Audit detail tooltip
│   │   │   ├── AuditTooltip.js
│   │   │   └── AuditTooltip.css
│   │   └── Common/             # Shared components
│   │       ├── LoadingSpinner.js
│   │       └── ErrorMessage.js
│   ├── hooks/                  # Custom React hooks
│   │   ├── useCalendar.js
│   │   ├── useFilters.js
│   │   ├── useTooltip.js
│   │   └── *.test.js
│   ├── services/               # Data and API layer
│   │   ├── auditService.js     # Mock API for audits
│   │   └── exportService.js    # Excel export logic
│   ├── utils/                  # Helper functions
│   │   ├── dateUtils.js
│   │   └── dateUtils.test.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   ├── index.css
│   └── setupTests.js
├── package.json
├── README.md
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ and npm

### Installation

1. Navigate to the project directory:
```bash
cd audit-calendar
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

### Building for Production

```bash
npm run build
```

Builds the app for production to the `build` folder.

### Running Tests

```bash
npm test
```

Runs the test suite in interactive watch mode.

```bash
npm test -- --coverage
```

Generates a code coverage report.

## 🎨 Usage

### Viewing Audits

1. **Switch Views**: Use the view switcher at the top to toggle between Year, Quarter, Half-year, Month, and List views
2. **Navigate**: Use the Previous/Next buttons to navigate through time periods
3. **Today**: Click "Today" to jump to the current date
4. **Hover for Details**: Hover over any audit to see detailed information in a tooltip

### Filtering Audits

1. **Expand Filters**: Click the filter panel to expand filter options
2. **Multi-select**: Click checkboxes to select multiple filter values
3. **Search**: Use the search box to find audits by any text (ID, supplier, SQE, etc.)
4. **Clear Filters**: Click "Clear All" to reset all filters
5. **Filter Chips**: Click the × on any filter chip to remove that specific filter

### Exporting Data

1. Click "Export to Excel" button in the calendar header
2. The filtered dataset will be exported to an .xlsx file
3. The file includes all audit details in a formatted spreadsheet

## 🏗️ Architecture

### Component Hierarchy

```
App
└── Calendar (Container)
    ├── FiltersPanel
    ├── CalendarHeader
    ├── Views (conditional rendering)
    │   ├── YearView
    │   ├── QuarterView (3 or 6 months)
    │   ├── MonthView
    │   └── ListView
    └── AuditTooltip
```

### Custom Hooks

- **useCalendar**: Manages calendar state, date navigation, and audit data loading
- **useFilters**: Handles filter state, multi-select logic, and client-side filtering
- **useTooltip**: Controls tooltip visibility, positioning, and interactions

### Services

- **auditService.js**: Mock API layer for fetching audit data (replace with real API calls)
- **exportService.js**: Handles Excel export using SheetJS (xlsx library)

### Utilities

- **dateUtils.js**: Pure functions for date manipulation, formatting, and calendar grid generation

## 🧪 Testing

The project includes comprehensive unit tests covering:

- Component rendering and interactions
- Filter logic and search functionality
- Date utilities and calendar calculations
- Hook behavior and state management
- Edge cases (empty datasets, large datasets, overlapping audits)

### Test Coverage

Run `npm test -- --coverage` to see detailed coverage report.

Target areas:
- Components: User interactions, rendering different states
- Hooks: State changes, side effects, memoization
- Utils: Pure function logic, edge cases
- Services: Data transformation, API mocking

## 🔌 Integration with Backend

To connect to a real backend API:

1. Update `src/services/auditService.js`:
   - Replace mock functions with actual HTTP requests
   - Use `fetch` or a library like `axios`
   - Handle authentication if required

Example:
```javascript
export async function fetchAudits() {
  const response = await fetch('/api/audits');
  if (!response.ok) throw new Error('Failed to fetch audits');
  return response.json();
}
```

2. Update API endpoints in the service layer
3. Add error handling and retry logic as needed
4. Implement pagination for large datasets (already supported in auditService)

## ⚡ Performance Considerations

### Optimizations Implemented

1. **Virtual Scrolling**: List view uses `react-window` to render only visible rows
2. **Memoization**: Heavy computations are memoized with `useMemo` and `useCallback`
3. **Lazy Rendering**: Calendar cells render audits on-demand
4. **Efficient Filtering**: Client-side filtering optimized for real-time performance
5. **Code Splitting**: Ready for route-based code splitting if integrated into larger app

### Handling Large Datasets

The calendar is optimized for:
- Thousands of audits without performance degradation
- Smooth scrolling in list view (virtualization)
- Fast filtering and search (indexed operations)
- Quick view switching (memoized calculations)

## ♿ Accessibility

- **ARIA Roles**: Proper roles for calendar grid, tables, dialogs
- **Keyboard Navigation**: Full keyboard support for all interactions
- **Screen Readers**: Semantic HTML and ARIA labels
- **Focus Management**: Logical focus order and visible focus indicators
- **Color Contrast**: WCAG AA compliant color combinations
- **Reduced Motion**: Respects `prefers-reduced-motion` media query

## 🎨 Customization

### Theming

Colors and styles are defined in CSS files. To customize:

1. Update color variables in component CSS files
2. Modify spacing and sizing as needed
3. Change fonts in `src/index.css`

### Status Types

To add or modify audit statuses:

1. Update `MOCK_AUDITS` in `src/services/auditService.js`
2. Add status color mapping in view components (search for `getStatusClass`)
3. Update status badge styles in CSS

### Adding New Filters

1. Add filter field to `filters` state in `useFilters.js`
2. Add filter option to `FiltersPanel.js`
3. Update filtering logic in `filteredAudits` useMemo

## 📝 License

This project is proprietary software for supplier quality audit tracking.

## 🤝 Contributing

Internal contributions welcome. Please follow the existing code style and add tests for new features.

## 📞 Support

For questions or issues, contact the development team.

---

**Built with ❤️ using React.js**
