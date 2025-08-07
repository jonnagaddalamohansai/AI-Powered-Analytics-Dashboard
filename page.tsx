import ThemeToggle from "@/components/ThemeToggle"
import InsightsChart from "@/components/InsightsChart"
import InsightsTable from "@/components/InsightsTable"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">📊 ADmyBRAND Insights Dashboard</h1>
        <ThemeToggle />
      </div>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-card shadow p-4 rounded-2xl">
          <p className="text-sm text-muted-foreground">Total Campaigns</p>
          <p className="text-2xl font-bold">245</p>
        </div>
        <div className="bg-card shadow p-4 rounded-2xl">
          <p className="text-sm text-muted-foreground">Total Spend</p>
          <p className="text-2xl font-bold">₹1.3Cr</p>
        </div>
        <div className="bg-card shadow p-4 rounded-2xl">
          <p className="text-sm text-muted-foreground">Average CTR</p>
          <p className="text-2xl font-bold">2.5%</p>
        </div>
        <div className="bg-card shadow p-4 rounded-2xl">
          <p className="text-sm text-muted-foreground">Conversions</p>
          <p className="text-2xl font-bold">9,450</p>
        </div>
      </section>

      {/* Chart */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Monthly Campaign Performance</h2>
        <InsightsChart />
      </section>

      {/* Table */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Detailed Campaign Insights</h2>
        <InsightsTable />
      </section>
    </main>
  )
}
