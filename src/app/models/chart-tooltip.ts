// interfaces/chart.interfaces.ts

export interface ChartTooltipContext {
  chart: any;
  label: string;
  parsed: {
    x?: number | null;
    y?: number | null;
  };
  raw?: any;
  formattedValue?: string;
  dataset: {
    label: string;
    data: (number | null)[];
    [key: string]: any;
  };
  datasetIndex: number;
  dataIndex: number;
}

export interface ChartDataset {
  label: string;
  data: (number | null)[];
  borderColor?: string;
  backgroundColor?: string | string[];
  borderWidth?: number;
  fill?: boolean;
  tension?: number;
  [key: string]: any;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartOptions {
  responsive: boolean;
  plugins: {
    title: {
      display: boolean;
      text: string;
      font?: {
        size?: number;
        family?: string;
        [key: string]: any;
      };
      [key: string]: any;
    };
    legend: {
      display?: boolean;
      position?: string;
      rtl?: boolean;
      [key: string]: any;
    };
    tooltip: {
      rtl: boolean;
      callbacks: {
        label?: (context: ChartTooltipContext) => string;
        [key: string]: any;
      };
      [key: string]: any;
    };
    [key: string]: any;
  };
  scales?: {
    x?: {
      title?: {
        display: boolean;
        text: string;
        [key: string]: any;
      };
      ticks?: {
        maxRotation?: number;
        [key: string]: any;
      };
      [key: string]: any;
    };
    y?: {
      title?: {
        display: boolean;
        text: string;
        [key: string]: any;
      };
      beginAtZero?: boolean;
      [key: string]: any;
    };
    [key: string]: any;
  };
  [key: string]: any;
}

export interface ProductionTrendData {
  years: number[];
  products: string[];
  datasets: ChartDataset[];
}

export interface ProductComparisonData {
  labels: string[];
  data: number[];
  colors: string[];
}

export interface DistributionData {
  labels: string[];
  data: number[];
  colors: string[];
  percentages: string[];
}