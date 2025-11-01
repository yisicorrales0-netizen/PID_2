import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ExportService {
  constructor() {}

  exportToCSV(data: any[], filename: string): void {
    const csvContent = this.convertToCSV(data);
    this.downloadFile(csvContent, filename, 'text/csv');
  }

  exportToExcel(data: any[], filename: string): void {
    const excelContent = this.convertToExcel(data);
    this.downloadFile(excelContent, filename, 'application/vnd.ms-excel');
  }

  private convertToCSV(data: any[]): string {
    if (data.length === 0) return '';

    const headers = Object.keys(data[0]);
    const csvRows = [
      headers.join(','),
      ...data.map(row => 
        headers.map(header => 
          JSON.stringify(row[header] || '')
        ).join(',')
      )
    ];

    return csvRows.join('\n');
  }

  private convertToExcel(data: any[]): string {
    if (data.length === 0) return '';

    const headers = Object.keys(data[0]);
    const excelRows = [
      headers.join('\t'),
      ...data.map(row => 
        headers.map(header => 
          row[header] || ''
        ).join('\t')
      )
    ];

    return excelRows.join('\n');
  }

  private downloadFile(content: string, filename: string, type: string): void {
    const blob = new Blob([content], { type });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }
} 