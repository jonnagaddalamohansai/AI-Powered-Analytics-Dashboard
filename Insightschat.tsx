"use client"

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts"

const chartData = [
  { month: "Jan", impressions: 400000, conversions: 120 },
  { month: "Feb", impressions: 600000, conversions: 180 },
  { month: "Mar", impressions: 800000, conversions: 220 },
  { month: "Apr", impressions: 1000000, conversions: 300 },
  { month: "May", impressions: 900000, conversions: 260 },
  { month: "Jun", impressions: 1100000, conversions: 310 },
]

export default function InsightsChart() {
  return (
    <div className="w-full h-[400px] rounded-md border p-4 bg-white dark:bg-background">
      <h2 className="text-lg font-semibold mb-4">Impressions vs Conversions</h2>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="impressions" stroke="#8884d8" strokeWidth={2} />
          <Line type="monotone" dataKey="conversions" stroke="#82ca9d" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
