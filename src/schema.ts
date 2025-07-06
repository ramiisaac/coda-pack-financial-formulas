// schema.ts

/* eslint-disable @typescript-eslint/no-unused-vars */

import * as coda from "@codahq/packs-sdk";

// Schema for RangeAnalysis Formula
export const rangeAnalysisSchema = coda.makeSchema({
  type: coda.ValueType.Object,
  properties: {
    rangeMin: {
      type: coda.ValueType.Number,
      description: "Minimum value of the range.",
    },
    rangeMax: {
      type: coda.ValueType.Number,
      description: "Maximum value of the range.",
    },
    count: {
      type: coda.ValueType.Number,
      description: "Number of records in the range.",
    },
    percentage: {
      type: coda.ValueType.Number,
      description: "Percentage of total records in the range.",
    },
  },
});

/**
 * Schema for NearestFeature Formula
 */
export const nearestFeatureSchema = coda.makeSchema({
  type: coda.ValueType.Object,
  properties: {
    name: {
      type: coda.ValueType.String,
      description: "Name of the nearest feature.",
    },
    distance: {
      type: coda.ValueType.Number,
      description: "Distance to the nearest feature (miles).",
    },
    latitude: {
      type: coda.ValueType.Number,
      description: "Latitude of the nearest feature.",
    },
    longitude: {
      type: coda.ValueType.Number,
      description: "Longitude of the nearest feature.",
    },
  },
});

/**
 * Schema for TemporalAnalysis Formula
 */
export const temporalAnalysisSchema = coda.makeSchema({
  type: coda.ValueType.Object,
  properties: {
    period: {
      type: coda.ValueType.String,
      description: "Time period (e.g., month, year).",
    },
    count: {
      type: coda.ValueType.Number,
      description: "Number of records in the period.",
    },
    percentage: {
      type: coda.ValueType.Number,
      description: "Percentage of total records in the period.",
    },
  },
});

/**
 * Schema for StatisticsResult Formula
 */
export const statisticsResultSchema = coda.makeSchema({
  type: coda.ValueType.Object,
  properties: {
    category: {
      type: coda.ValueType.String,
      description: "Category or group name.",
    },
    count: { type: coda.ValueType.Number, description: "Count of records." },
    sum: {
      type: coda.ValueType.Number,
      description: "Sum of the field values.",
    },
    avg: {
      type: coda.ValueType.Number,
      description: "Average of the field values.",
    },
    min: { type: coda.ValueType.Number, description: "Minimum field value." },
    max: { type: coda.ValueType.Number, description: "Maximum field value." },
  },
});

/**
 * Schema for FieldValueCount Formula
 */
export const fieldValueCountSchema = coda.makeSchema({
  type: coda.ValueType.Object,
  properties: {
    value: { type: coda.ValueType.String, description: "Unique field value." },
    count: {
      type: coda.ValueType.Number,
      description: "Number of occurrences.",
    },
    percentage: {
      type: coda.ValueType.Number,
      description: "Percentage of total occurrences.",
    },
  },
});

export const paymentSchema = coda.makeSchema({
  type: coda.ValueType.Number,
  description: "Periodic payment amount.",
});

export const rateSchema = coda.makeSchema({
  type: coda.ValueType.Number,
  description: "Interest rate per period, expressed as a decimal.",
});

export const formulaInputSchema = coda.makeObjectSchema({
  properties: {
    rate: { type: coda.ValueType.Number, description: "Rate per period." },
    periods: { type: coda.ValueType.Number, description: "Number of periods." },
    presentValue: { type: coda.ValueType.Number, description: "Present value." },
    paymentTiming: {
      type: coda.ValueType.String,
      description: "Timing of payment: end or beginning.",
      enum: ["end", "beginning"],
      optional: true,
    },
    payment: { type: coda.ValueType.Number, description: "Periodic payment.", optional: true },
    futureValue: { type: coda.ValueType.Number, description: "Future value.", optional: true },
    startPeriod: { type: coda.ValueType.Number, description: "Start period.", optional: true },
    endPeriod: { type: coda.ValueType.Number, description: "End period.", optional: true },
    period: { type: coda.ValueType.Number, description: "Specific period.", optional: true },
    guess: { type: coda.ValueType.Number, description: "Initial guess for rate.", optional: true },
    dates: { type: coda.ValueType.String, description: "Dates for XIRR.", optional: true },
    amounts: { type: coda.ValueType.Number, description: "Cash flows.", optional: true },
  },
});

export const formulaOutputSchema = coda.makeSchema({
  type: coda.ValueType.Number,
  description: "Result of the formula.",
});