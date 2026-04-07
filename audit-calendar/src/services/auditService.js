/**
 * Audit Service
 *
 * Simulates backend API calls for audit data.
 * In production, replace with actual HTTP requests to your API.
 */

/**
 * Mock audit data
 * Each audit represents a scheduled supplier quality audit
 */
const MOCK_AUDITS = [
  {
    id: 'AUD-001',
    supplierName: 'ROSSWELL TECHSYS PRIVATE LIMITED',
    sqeName: 'Krishna Murthy',
    status: 'Completed',
    region: 'APAC',
    operationCentre: 'Bangalore',
    startDateTime: '2026-03-20T09:00:00',
    endDateTime: '2026-03-20T17:00:00',
    auditType: 'Process Audit',
    findings: 3,
  },
  {
    id: 'AUD-002',
    supplierName: 'TURBOCAM LTD',
    sqeName: 'Vasu Reddy',
    status: 'Planned',
    region: 'EU',
    operationCentre: 'Warsaw',
    startDateTime: '2026-04-15T10:00:00',
    endDateTime: '2026-04-16T16:00:00',
    auditType: 'Supplier Assessment',
    findings: 0,
  },
  {
    id: 'AUD-003',
    supplierName: 'WIPRO 3D LIMITED',
    sqeName: 'Sandeep Kumar',
    status: 'In Progress',
    region: 'APAC',
    operationCentre: 'Hyderabad',
    startDateTime: '2026-04-10T09:30:00',
    endDateTime: '2026-04-11T18:00:00',
    auditType: 'Follow-up Audit',
    findings: 5,
  },
  {
    id: 'AUD-004',
    supplierName: 'PRECISION ENGINEERING INC',
    sqeName: 'Krishna Murthy',
    status: 'Planned',
    region: 'Americas',
    operationCentre: 'Chicago',
    startDateTime: '2026-05-05T08:00:00',
    endDateTime: '2026-05-06T17:00:00',
    auditType: 'Process Audit',
    findings: 0,
  },
  {
    id: 'AUD-005',
    supplierName: 'GLOBAL MANUFACTURING CO',
    sqeName: 'Maria Garcia',
    status: 'Delayed',
    region: 'EU',
    operationCentre: 'Madrid',
    startDateTime: '2026-04-25T09:00:00',
    endDateTime: '2026-04-25T16:00:00',
    auditType: 'Compliance Audit',
    findings: 2,
  },
  {
    id: 'AUD-006',
    supplierName: 'ASIAN TECH SOLUTIONS',
    sqeName: 'Yuki Tanaka',
    status: 'Planned',
    region: 'APAC',
    operationCentre: 'Tokyo',
    startDateTime: '2026-05-20T10:00:00',
    endDateTime: '2026-05-21T15:00:00',
    auditType: 'Supplier Assessment',
    findings: 0,
  },
  {
    id: 'AUD-007',
    supplierName: 'DEUTSCHE PRECISION GMBH',
    sqeName: 'Hans Mueller',
    status: 'Completed',
    region: 'EU',
    operationCentre: 'Munich',
    startDateTime: '2026-03-10T08:30:00',
    endDateTime: '2026-03-11T17:30:00',
    auditType: 'Process Audit',
    findings: 1,
  },
  {
    id: 'AUD-008',
    supplierName: 'AMERICAN AEROSPACE PARTS',
    sqeName: 'John Smith',
    status: 'In Progress',
    region: 'Americas',
    operationCentre: 'Seattle',
    startDateTime: '2026-04-08T09:00:00',
    endDateTime: '2026-04-09T18:00:00',
    auditType: 'Follow-up Audit',
    findings: 4,
  },
  {
    id: 'AUD-009',
    supplierName: 'SINGAPORE ENGINEERING PTE',
    sqeName: 'Krishna Murthy',
    status: 'Planned',
    region: 'APAC',
    operationCentre: 'Singapore',
    startDateTime: '2026-06-10T09:00:00',
    endDateTime: '2026-06-11T17:00:00',
    auditType: 'Supplier Assessment',
    findings: 0,
  },
  {
    id: 'AUD-010',
    supplierName: 'BRITISH MANUFACTURING LTD',
    sqeName: 'Emma Watson',
    status: 'Planned',
    region: 'EU',
    operationCentre: 'London',
    startDateTime: '2026-07-15T10:00:00',
    endDateTime: '2026-07-16T16:00:00',
    auditType: 'Compliance Audit',
    findings: 0,
  },
  // Additional audits for better testing across the year
  {
    id: 'AUD-011',
    supplierName: 'CANADIAN COMPONENTS INC',
    sqeName: 'Vasu Reddy',
    status: 'Planned',
    region: 'Americas',
    operationCentre: 'Toronto',
    startDateTime: '2026-08-05T09:00:00',
    endDateTime: '2026-08-06T17:00:00',
    auditType: 'Process Audit',
    findings: 0,
  },
  {
    id: 'AUD-012',
    supplierName: 'FRENCH AUTOMOTIVE SA',
    sqeName: 'Maria Garcia',
    status: 'Planned',
    region: 'EU',
    operationCentre: 'Paris',
    startDateTime: '2026-09-12T08:00:00',
    endDateTime: '2026-09-13T18:00:00',
    auditType: 'Supplier Assessment',
    findings: 0,
  },
  {
    id: 'AUD-013',
    supplierName: 'KOREAN PRECISION TECH',
    sqeName: 'Yuki Tanaka',
    status: 'Planned',
    region: 'APAC',
    operationCentre: 'Seoul',
    startDateTime: '2026-10-20T09:30:00',
    endDateTime: '2026-10-21T16:30:00',
    auditType: 'Follow-up Audit',
    findings: 0,
  },
  {
    id: 'AUD-014',
    supplierName: 'MEXICAN MANUFACTURING SA',
    sqeName: 'John Smith',
    status: 'Planned',
    region: 'Americas',
    operationCentre: 'Mexico City',
    startDateTime: '2026-11-08T10:00:00',
    endDateTime: '2026-11-09T17:00:00',
    auditType: 'Compliance Audit',
    findings: 0,
  },
  {
    id: 'AUD-015',
    supplierName: 'ITALIAN DESIGN SRL',
    sqeName: 'Hans Mueller',
    status: 'Planned',
    region: 'EU',
    operationCentre: 'Milan',
    startDateTime: '2026-12-15T09:00:00',
    endDateTime: '2026-12-16T16:00:00',
    auditType: 'Process Audit',
    findings: 0,
  },
];

/**
 * Simulates API delay
 * @param {number} ms
 * @returns {Promise}
 */
function delay(ms = 300) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Fetch all audits
 * In production: Replace with actual API call
 * @returns {Promise<Array>}
 */
export async function fetchAudits() {
  await delay();
  // Deep clone to prevent mutation of mock data
  return JSON.parse(JSON.stringify(MOCK_AUDITS));
}

/**
 * Fetch a single audit by ID
 * @param {string} auditId
 * @returns {Promise<Object|null>}
 */
export async function fetchAuditById(auditId) {
  await delay();
  const audit = MOCK_AUDITS.find(a => a.id === auditId);
  return audit ? JSON.parse(JSON.stringify(audit)) : null;
}

/**
 * Fetch audits with filters
 * In production, filtering would happen server-side
 * @param {Object} filters
 * @returns {Promise<Array>}
 */
export async function fetchAuditsWithFilters(filters) {
  await delay();
  let results = [...MOCK_AUDITS];

  if (filters.sqeName) {
    results = results.filter(a => a.sqeName === filters.sqeName);
  }
  if (filters.region) {
    results = results.filter(a => a.region === filters.region);
  }
  if (filters.operationCentre) {
    results = results.filter(a => a.operationCentre === filters.operationCentre);
  }
  if (filters.supplierName) {
    results = results.filter(a => a.supplierName === filters.supplierName);
  }
  if (filters.status) {
    results = results.filter(a => a.status === filters.status);
  }

  return JSON.parse(JSON.stringify(results));
}

/**
 * Get unique values for filter dropdowns
 * @returns {Promise<Object>}
 */
export async function fetchFilterOptions() {
  await delay(100);

  const sqeNames = [...new Set(MOCK_AUDITS.map(a => a.sqeName))].sort();
  const regions = [...new Set(MOCK_AUDITS.map(a => a.region))].sort();
  const operationCentres = [...new Set(MOCK_AUDITS.map(a => a.operationCentre))].sort();
  const supplierNames = [...new Set(MOCK_AUDITS.map(a => a.supplierName))].sort();
  const statuses = [...new Set(MOCK_AUDITS.map(a => a.status))].sort();

  return {
    sqeNames,
    regions,
    operationCentres,
    supplierNames,
    statuses,
  };
}

/**
 * Get paginated audits for list view
 * @param {number} page - Page number (0-indexed)
 * @param {number} pageSize - Items per page
 * @param {Object} filters - Filter criteria
 * @returns {Promise<Object>}
 */
export async function fetchAuditsPaginated(page = 0, pageSize = 50, filters = {}) {
  await delay();

  let results = await fetchAuditsWithFilters(filters);

  const total = results.length;
  const start = page * pageSize;
  const end = start + pageSize;
  const pageData = results.slice(start, end);

  return {
    data: pageData,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
}
