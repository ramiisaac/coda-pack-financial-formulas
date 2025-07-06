// types.ts

import { IQueryFeaturesOptions } from "@esri/arcgis-rest-feature-service";

export interface RangeAnalysis {
  rangeMin: number;
  rangeMax: number;
  count: number;
  percentage: number;
}

export interface TemporalAnalysis {
  period: string;
  count: number;
  percentage: number;
}

export interface StatisticsResult {
  category: string;
  count: number;
  sum: number;
  avg: number;
  min: number;
  max: number;
}

export interface FieldValueCount {
  value: string;
  count: number;
  percentage: number;
}

export interface StatisticsParams {
  serviceName: string;
  field: string;
  where?: string;
  groupBy?: string;
}