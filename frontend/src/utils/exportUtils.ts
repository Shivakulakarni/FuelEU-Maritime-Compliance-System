// Data Export Utilities

import { Route, RouteComparison } from '../core/domain/entities';

/**
 * Converts data to CSV format
 */
export const exportToCSV = (data: any[], filename: string): void => {
  if (!data || data.length === 0) {
    console.warn('No data to export');
    return;
  }

  // Get headers from first object
  const headers = Object.keys(data[0]);
  
  // Create CSV content
  const csvContent = [
    headers.join(','), // Header row
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        // Escape commas and quotes
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');

  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  downloadFile(blob, `${filename}.csv`);
};

/**
 * Exports routes data to CSV
 */
export const exportRoutesToCSV = (routes: Route[]): void => {
  const data = routes.map(route => ({
    'Route ID': route.routeId,
    'Vessel Type': route.vesselType,
    'Fuel Type': route.fuelType,
    'Fuel Consumption (tonnes)': route.fuelConsumption,
    'Distance (nm)': route.distance,
    'GHG Intensity': route.ghgIntensity.toFixed(2),
    'Total Emissions': route.totalEmissions.toFixed(2),
    'Compliance Status': route.ghgIntensity <= 89.34 ? 'Compliant' : 'At Risk',
    'Is Baseline': route.isBaseline ? 'Yes' : 'No',
    'Year': route.year
  }));

  exportToCSV(data, `routes_export_${new Date().toISOString().split('T')[0]}`);
};

/**
 * Exports comparison data to CSV
 */
export function exportComparisonToCSV(comparisons: RouteComparison[]): void {
  const csvData = comparisons.map(comp => ({
    'Baseline Route': comp.baseline.routeId,
    'Comparison Route': comp.comparison.routeId,
    'Baseline Intensity': comp.baseline.ghgIntensity.toFixed(2),
    'Comparison Intensity': comp.comparison.ghgIntensity.toFixed(2),
    'Target': comp.analysis.target.toFixed(2),
    'Percent Difference': comp.analysis.percentDiff.toFixed(1) + '%',
    'Compliance Gap': comp.analysis.complianceGap.toFixed(2),
    'Compliance Status': comp.analysis.compliant ? 'Compliant' : 'Non-Compliant'
  }));

  exportToCSV(csvData, `comparison_export_${new Date().toISOString().split('T')[0]}`);
};

/**
 * Downloads a file to user's computer
 */
const downloadFile = (blob: Blob, filename: string): void => {
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
};

/**
 * Exports data to JSON format
 */
export const exportToJSON = (data: any, filename: string): void => {
  const jsonContent = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  downloadFile(blob, `${filename}.json`);
};

/**
 * Generates a printable HTML report
 */
export const generatePrintableReport = (title: string, data: any[]): void => {
  const printWindow = window.open('', '_blank');
  
  if (!printWindow) {
    alert('Please allow pop-ups to generate the report');
    return;
  }

  const headers = data.length > 0 ? Object.keys(data[0]) : [];
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${title}</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        h1 { color: #0891B2; text-align: center; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
        th { background-color: #0891B2; color: white; }
        tr:nth-child(even) { background-color: #f2f2f2; }
        .footer { margin-top: 30px; text-align: center; color: #666; font-size: 12px; }
        @media print {
          button { display: none; }
        }
      </style>
    </head>
    <body>
      <h1>${title}</h1>
      <p><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
      <button onclick="window.print()" style="padding: 10px 20px; background: #0891B2; color: white; border: none; border-radius: 5px; cursor: pointer; margin-bottom: 20px;">Print Report</button>
      <table>
        <thead>
          <tr>
            ${headers.map(h => `<th>${h}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${data.map(row => `
            <tr>
              ${headers.map(h => `<td>${row[h] ?? ''}</td>`).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
      <div class="footer">
        <p>Varuna Marine Services B.V. - Smart Sustainable Shipping</p>
        <p>© ${new Date().getFullYear()} All rights reserved</p>
      </div>
    </body>
    </html>
  `;
  
  printWindow.document.write(html);
  printWindow.document.close();
};
