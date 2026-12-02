"use client";

import { useReducedMotion } from "framer-motion";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import type { FundSlice } from "@/types";

interface FundUsageChartProps {
  data: FundSlice[];
}

export function FundUsageChart({ data }: FundUsageChartProps) {
  const prefersReducedMotion = useReducedMotion();
  const total = data.reduce((sum, slice) => sum + slice.value, 0);

  return (
    <div className="chart-card">
      <div className="chart-card__head">
        <h2>Where the money goes</h2>
        <span>Share of programme spending · placeholder</span>
      </div>
      <div className="fund-chart-layout">
        <div className="chart-figure" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius="58%"
                outerRadius="88%"
                paddingAngle={2}
                stroke="none"
                isAnimationActive={!prefersReducedMotion}
              >
                {data.map((slice) => (
                  <Cell key={slice.name} fill={slice.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="chart-center">
            <strong>94%</strong>
            <span>animal programmes</span>
          </div>
        </div>
        <ul className="chart-legend">
          {data.map((slice) => (
            <li key={slice.name}>
              <span className="chart-legend__swatch" style={{ background: slice.color }} aria-hidden="true" />
              <span className="chart-legend__name">{slice.name}</span>
              <strong>{slice.value}%</strong>
            </li>
          ))}
        </ul>
      </div>
      <table className="sr-only">
        <caption>Fund usage allocation (placeholder percentages)</caption>
        <thead>
          <tr>
            <th scope="col">Category</th>
            <th scope="col">Share</th>
          </tr>
        </thead>
        <tbody>
          {data.map((slice) => (
            <tr key={slice.name}>
              <th scope="row">{slice.name}</th>
              <td>{Math.round((slice.value / total) * 100)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}