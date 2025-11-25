// countries.component.ts
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FaostatService, AfricanCountry, ProductionData } from '../services/faostat.service';
import { 
  ChartTooltipContext, 
  ChartDataset, 
  ProductionTrendData,
  ProductComparisonData,
  DistributionData
} from '../models/chart-tooltip';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-countries',
  templateUrl: './africa.component.html',
  styleUrls: ['./africa.component.scss']
})
export class AfricaComponent implements OnInit {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef;
  
  countries: AfricanCountry[] = [];
  filteredCountries: AfricanCountry[] = [];
  selectedCountry: AfricanCountry | null = null;
  productionData: ProductionData[] = [];
  loading = false;
  searchTerm = '';
  chart: Chart | null = null;

  constructor(private faostatService: FaostatService) {}

  ngOnInit() {
    this.loadCountries();
  }

  loadCountries() {
    this.faostatService.getAfricanCountries().subscribe({
      next: (countries) => {
        this.countries = countries;
        this.filteredCountries = countries;
      },
      error: (error) => {
        console.error('Error loading countries:', error);
      }
    });
  }

  filterCountries() {
    if (!this.searchTerm) {
      this.filteredCountries = this.countries;
    } else {
      const term = this.searchTerm.toLowerCase();
      this.filteredCountries = this.countries.filter(country =>
        country.nameAr.toLowerCase().includes(term) ||
        country.name.toLowerCase().includes(term) ||
        country.capital.toLowerCase().includes(term)
      );
    }
  }

  onCountryClick(country: AfricanCountry) {
    this.selectedCountry = country;
    this.loadProductionData(country.name);
  }

  loadProductionData(countryName: string) {
    this.loading = true;
    this.productionData = [];
    
    this.faostatService.getCountryDataWithNumericValues(countryName).subscribe({
      next: (data) => {
        this.productionData = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading production data:', error);
        this.loading = false;
      }
    });
  }

  closeDetails() {
    this.selectedCountry = null;
    this.productionData = [];
    this.destroyChart();
  }

  getTopProducts(): ProductionData[] {
    return this.productionData
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }

  getTotalProduction(): number {
    return this.productionData.reduce((sum, item) => sum + item.value, 0);
  }

  getUniqueProducts(): string[] {
    const products = this.productionData.map(item => item.item);
    return [...new Set(products)];
  }

  getTopYear(): string {
    if (this.productionData.length === 0) return '-';
    
    const yearData = this.productionData.reduce((acc, item) => {
      acc[item.year] = (acc[item.year] || 0) + item.value;
      return acc;
    }, {} as { [key: number]: number });

    const topYear = Object.entries(yearData)
      .sort(([,a], [,b]) => b - a)[0];

    return topYear ? topYear[0] : '-';
  }

  getFlagDescription(flag: string): string {
    const flagDescriptions: { [key: string]: string } = {
      'A': 'رسمي',
      'E': 'تقديري',
      'I': 'مستقبل',
      'X': 'منظمة خارجية'
    };
    return flagDescriptions[flag] || 'غير معروف';
  }

  downloadData() {
    if (!this.selectedCountry) return;
    
    const dataStr = JSON.stringify(this.productionData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = window.URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${this.selectedCountry.name}_agricultural_data.json`;
    link.click();
    window.URL.revokeObjectURL(url);
  }

  // وظائف الرسوم البيانية
  generateGraphs() {
    if (!this.selectedCountry || this.productionData.length === 0) {
      alert('لا توجد بيانات لإنشاء الرسم البياني');
      return;
    }
    this.destroyChart();
    this.createProductionTrendChart();
  }

  switchChartType(type: string) {
    this.destroyChart();
    switch(type) {
      case 'trend':
        this.createProductionTrendChart();
        break;
      case 'comparison':
        this.createProductsComparisonChart();
        break;
      case 'distribution':
        this.createProductionDistributionChart();
        break;
      default:
        this.createProductionTrendChart();
    }
  }

  private createProductionTrendChart() {
    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    const trendData = this.prepareTrendData();
    
    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: trendData.years.map(year => year.toString()),
        datasets: trendData.datasets
      },
      options: this.getTrendChartOptions()
    });
  }

  private prepareTrendData(): ProductionTrendData {
    const years = [...new Set(this.productionData.map(item => item.year))].sort();
    const products = this.getTopProducts().map(p => p.item);

    const datasets: ChartDataset[] = products.map((product, index) => {
      const productData = years.map(year => {
        const data = this.productionData.find(item => 
          item.year === year && item.item === product
        );
        return data ? data.value : null;
      });

      const colors = this.getColorScheme();
      
      return {
        label: product,
        data: productData,
        borderColor: colors[index % colors.length],
        backgroundColor: this.hexToRgba(colors[index % colors.length], 0.1),
        borderWidth: 2,
        fill: true,
        tension: 0.4
      };
    });

    return { years, products, datasets };
  }

  private getTrendChartOptions(): any {
    return {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: `تطور الإنتاج الزراعي في ${this.selectedCountry!.nameAr}`,
          font: { size: 16, family: 'Arial' }
        },
        legend: { position: 'top', rtl: true },
        tooltip: {
          rtl: true,
          callbacks: {
            label: (context: ChartTooltipContext) => {
              const value = context.parsed.y;
              if (value === null || value === undefined) {
                return `${context.dataset.label}: 0 طن`;
              }
              return `${context.dataset.label}: ${value.toLocaleString()} طن`;
            }
          }
        }
      },
      scales: {
        x: { title: { display: true, text: 'السنة' } },
        y: { 
          title: { display: true, text: 'الإنتاج (طن)' },
          beginAtZero: true 
        }
      }
    };
  }

  private createProductsComparisonChart() {
    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    const comparisonData = this.prepareComparisonData();
    
    this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: comparisonData.labels,
        datasets: [{
          label: 'الإنتاج (طن)',
          data: comparisonData.data,
          backgroundColor: comparisonData.colors,
          borderColor: comparisonData.colors.map(color => this.darkenColor(color, 20)),
          borderWidth: 1
        }]
      },
      options: this.getComparisonChartOptions()
    });
  }

  private prepareComparisonData(): ProductComparisonData {
    const topProducts = this.getTopProducts();
    const labels = topProducts.map(p => p.item);
    const data = topProducts.map(p => p.value);
    const colors = this.getColorScheme().slice(0, labels.length);
    return { labels, data, colors };
  }

  private getComparisonChartOptions(): any {
    return {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: `أهم المنتجات الزراعية في ${this.selectedCountry!.nameAr}`,
          font: { size: 16 }
        },
        legend: { display: false },
        tooltip: {
          rtl: true,
          callbacks: {
            label: (context: ChartTooltipContext) => {
              const value = context.parsed.y;
              if (value === null || value === undefined) {
                return `الإنتاج: 0 طن`;
              }
              return `الإنتاج: ${value.toLocaleString()} طن`;
            }
          }
        }
      },
      scales: {
        x: { ticks: { maxRotation: 45 } },
        y: { 
          beginAtZero: true,
          title: { display: true, text: 'الإنتاج (طن)' }
        }
      }
    };
  }

  private createProductionDistributionChart() {
    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    const distributionData = this.prepareDistributionData();
    
    this.chart = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: distributionData.labels,
        datasets: [{
          data: distributionData.data,
          backgroundColor: distributionData.colors,
          borderColor: '#fff',
          borderWidth: 2
        }]
      },
      options: this.getDistributionChartOptions()
    });
  }

  private prepareDistributionData(): DistributionData {
    const topProducts = this.getTopProducts();
    const totalProduction = this.getTotalProduction();
    const data = topProducts.map(p => p.value);
    const percentages = topProducts.map(p => ((p.value / totalProduction) * 100).toFixed(1));
    const labels = topProducts.map((p, index) => `${p.item} (${percentages[index]}%)`);
    const colors = this.getColorScheme();
    return { labels, data, colors, percentages };
  }

  private getDistributionChartOptions(): any {
    return {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: `توزيع الإنتاج الزراعي في ${this.selectedCountry!.nameAr}`,
          font: { size: 16 }
        },
        legend: { position: 'bottom', rtl: true },
        tooltip: {
          rtl: true,
          callbacks: {
           label: (context: ChartTooltipContext) => {
  const value = context.parsed.y;
  if (value === null || value === undefined) {
    return `${context.label}: 0 طن (0%)`;
  }
  
  const total = context.dataset.data.reduce((a: number | null, b: number | null) => {
    const numA = a || 0;
    const numB = b || 0;
    return numA + numB;
  }, 0);

  // التحقق من أن total ليس null
  const safeTotal = total || 0;
  
  const percentage = safeTotal > 0 ? ((value / safeTotal) * 100).toFixed(1) : '0';
  return `${context.label.split(' (')[0]}: ${value.toLocaleString()} طن (${percentage}%)`;
}
          }
        }
      }
    };
  }

  // دوال مساعدة
  private getColorScheme(): string[] {
    return [
      '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
      '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0', '#FF6384'
    ];
  }

  private hexToRgba(hex: string, alpha: number): string {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  private darkenColor(color: string, percent: number): string {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) - amt;
    const G = (num >> 8 & 0x00FF) - amt;
    const B = (num & 0x0000FF) - amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
      (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
      (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
  }

  private destroyChart() {
    if (this.chart) {
      this.chart.destroy();
      this.chart = null;
    }
  }

  ngOnDestroy() {
    this.destroyChart();
  }
}