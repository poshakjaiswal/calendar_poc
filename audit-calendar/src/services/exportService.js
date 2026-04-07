import * as XLSX from 'xlsx';
import { formatDateTime } from '../utils/dateUtils';

/**
 * Export Service
 *
 * Handles exporting audit data to Excel format using SheetJS (xlsx library).
 * Provides client-side export functionality.
 */

/**
 * Export audits to Excel file
 * @param {Array} audits - Array of audit objects
 * @param {string} filename - Desired filename (without extension)
 */
export function exportToExcel(audits, filename = 'audit-calendar-export') {
  // Transform audit data to Excel-friendly format
  const excelData = audits.map(audit => ({
    'Audit ID': audit.id,
    'Supplier Name': audit.supplierName,
    'SQE Name': audit.sqeName,
    'Status': audit.status,
    'Region': audit.region,
    'Operation Centre': audit.operationCentre,
    'Audit Type': audit.auditType,
    'Start Date/Time': formatDateTime(new Date(audit.startDateTime)),
    'End Date/Time': formatDateTime(new Date(audit.endDateTime)),
    'Findings': audit.findings,
  }));

  // Create worksheet
  const worksheet = XLSX.utils.json_to_sheet(excelData);

  // Set column widths for better readability
  const columnWidths = [
    { wch: 12 }, // Audit ID
    { wch: 35 }, // Supplier Name
    { wch: 20 }, // SQE Name
    { wch: 15 }, // Status
    { wch: 12 }, // Region
    { wch: 20 }, // Operation Centre
    { wch: 20 }, // Audit Type
    { wch: 25 }, // Start Date/Time
    { wch: 25 }, // End Date/Time
    { wch: 10 }, // Findings
  ];
  worksheet['!cols'] = columnWidths;

  // Create workbook
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Audits');

  // Add metadata
  workbook.Props = {
    Title: 'Audit Calendar Export',
    Subject: 'Supplier Quality Audits',
    Author: 'Audit Calendar System',
    CreatedDate: new Date(),
  };

  // Generate Excel file and trigger download
  const timestamp = new Date().toISOString().split('T')[0];
  const fullFilename = `${filename}_${timestamp}.xlsx`;

  XLSX.writeFile(workbook, fullFilename);
}

/**
 * Export summary statistics to Excel
 * @param {Array} audits
 * @param {Object} stats - Aggregated statistics
 * @param {string} filename
 */
export function exportSummaryToExcel(audits, stats, filename = 'audit-summary') {
  const workbook = XLSX.utils.book_new();

  // Sheet 1: Summary Statistics
  const summaryData = [
    ['Metric', 'Value'],
    ['Total Audits', stats.total],
    ['Completed', stats.completed],
    ['In Progress', stats.inProgress],
    ['Planned', stats.planned],
    ['Delayed', stats.delayed],
    ['', ''],
    ['By Region', ''],
    ...Object.entries(stats.byRegion || {}).map(([region, count]) => [region, count]),
    ['', ''],
    ['By SQE', ''],
    ...Object.entries(stats.bySQE || {}).map(([sqe, count]) => [sqe, count]),
  ];

  const summarySheet = XLSX.utils.aoa_to_sheet(summaryData);
  summarySheet['!cols'] = [{ wch: 25 }, { wch: 15 }];
  XLSX.utils.book_append_sheet(workbook, summarySheet, 'Summary');

  // Sheet 2: Detailed Data
  const detailData = audits.map(audit => ({
    'Audit ID': audit.id,
    'Supplier Name': audit.supplierName,
    'SQE Name': audit.sqeName,
    'Status': audit.status,
    'Region': audit.region,
    'Operation Centre': audit.operationCentre,
    'Audit Type': audit.auditType,
    'Start Date/Time': formatDateTime(new Date(audit.startDateTime)),
    'End Date/Time': formatDateTime(new Date(audit.endDateTime)),
    'Findings': audit.findings,
  }));

  const detailSheet = XLSX.utils.json_to_sheet(detailData);
  detailSheet['!cols'] = [
    { wch: 12 }, { wch: 35 }, { wch: 20 }, { wch: 15 },
    { wch: 12 }, { wch: 20 }, { wch: 20 }, { wch: 25 },
    { wch: 25 }, { wch: 10 },
  ];
  XLSX.utils.book_append_sheet(workbook, detailSheet, 'Details');

  // Generate and download
  const timestamp = new Date().toISOString().split('T')[0];
  const fullFilename = `${filename}_${timestamp}.xlsx`;

  XLSX.writeFile(workbook, fullFilename);
}
