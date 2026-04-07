# Audit Calendar - Production Grade Calendar Module

A custom-built, Outlook-inspired calendar module for tracking supplier quality audits.

## Features

- **Multiple Views**: Year, Half-year, Quarter, Month, and List views
- **Advanced Filtering**: Multi-select filters by SQE, Region, Operation Centre, and Supplier
- **Full-text Search**: Real-time client-side search
- **Interactive UI**: Hover tooltips with full audit details
- **Excel Export**: Export filtered data to .xlsx format
- **Performance Optimized**: Virtual scrolling for large datasets
- **Responsive Design**: Works on desktop and mobile
- **Accessible**: ARIA roles and keyboard navigation

## Getting Started

### Installation

```bash
npm install
```

### Running the Application

```bash
npm start
```

Opens on [http://localhost:3000](http://localhost:3000)

### Running Tests

```bash
npm test
```

## Architecture

```
src/
├── components/          # React components
│   ├── Calendar/       # Main calendar container
│   ├── Views/          # Year, Quarter, Month, List views
│   ├── Filters/        # Filter panel
│   └── Tooltip/        # Audit detail tooltip
├── hooks/              # Custom React hooks
│   ├── useCalendar.js
│   ├── useFilters.js
│   └── useTooltip.js
├── services/           # Data and API layer
│   ├── auditService.js
│   └── exportService.js
├── utils/              # Helper functions
│   └── dateUtils.js
└── styles/             # CSS modules
```

## Technology Stack

- **React 18**: UI framework
- **react-window**: Virtual scrolling for performance
- **xlsx**: Excel export functionality
- **date-fns**: Date manipulation
- **Jest & React Testing Library**: Testing

## Key Design Decisions

1. **No third-party calendar libraries**: Built from scratch for full control
2. **Component-driven architecture**: Modular, reusable components
3. **Custom hooks**: Separation of business logic from UI
4. **Mock service layer**: Ready for backend integration
5. **Performance first**: Memoization, virtual scrolling, lazy rendering
6. **Accessibility**: ARIA labels, keyboard navigation, semantic HTML

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
