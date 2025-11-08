import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sidebar } from "@/components/Sidebar";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Bar, Line, Pie, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: "hsl(210 40% 98%)",
      },
    },
  },
  scales: {
    y: {
      ticks: { color: "hsl(215 20% 65%)" },
      grid: { color: "hsl(222 47% 25% / 0.3)" },
    },
    x: {
      ticks: { color: "hsl(215 20% 65%)" },
      grid: { color: "hsl(222 47% 25% / 0.3)" },
    },
  },
};

const barChartData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "Total Transactions",
      data: [1200, 1900, 3000, 2500, 3200, 3800],
      backgroundColor: "hsl(189 94% 43% / 0.6)",
      borderColor: "hsl(189 94% 43%)",
      borderWidth: 2,
    },
    {
      label: "Fraudulent",
      data: [120, 190, 150, 200, 180, 210],
      backgroundColor: "hsl(0 84% 60% / 0.6)",
      borderColor: "hsl(0 84% 60%)",
      borderWidth: 2,
    },
  ],
};

const lineChartData = {
  labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
  datasets: [
    {
      label: "Fraud Trend",
      data: [45, 52, 38, 48],
      borderColor: "hsl(271 91% 65%)",
      backgroundColor: "hsl(271 91% 65% / 0.1)",
      tension: 0.4,
      fill: true,
    },
  ],
};

const pieChartData = {
  labels: ["Safe", "Suspicious", "Flagged"],
  datasets: [
    {
      data: [85, 10, 5],
      backgroundColor: [
        "hsl(142 76% 36%)",
        "hsl(38 92% 50%)",
        "hsl(0 84% 60%)",
      ],
      borderWidth: 2,
      borderColor: "hsl(222 47% 11%)",
    },
  ],
};

const featureImportance = [
  { feature: "Amount", importance: 40 },
  { feature: "Device ID", importance: 25 },
  { feature: "Location", importance: 20 },
  { feature: "Transaction Type", importance: 10 },
  { feature: "Time of Day", importance: 5 },
];

export default function Analytics() {
  return (
    <div className="flex min-h-screen">
      <AnimatedBackground />
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 gradient-text">Analytics Dashboard</h1>
            <p className="text-muted-foreground">Comprehensive insights into fraud detection patterns</p>
          </div>

          {/* Charts Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="glass-card border-border/50">
                <CardHeader>
                  <CardTitle>Transactions vs Fraudulent</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <Bar data={barChartData} options={chartOptions} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="glass-card border-border/50">
                <CardHeader>
                  <CardTitle>Fraud Trends Over Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <Line data={lineChartData} options={chartOptions} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="glass-card border-border/50">
                <CardHeader>
                  <CardTitle>Transaction Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80 flex items-center justify-center">
                    <div className="w-full max-w-sm">
                      <Doughnut 
                        data={pieChartData} 
                        options={{
                          ...chartOptions,
                          scales: undefined,
                        }} 
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="glass-card border-border/50">
                <CardHeader>
                  <CardTitle>Feature Importance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {featureImportance.map((item, index) => (
                      <motion.div
                        key={item.feature}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="space-y-2"
                      >
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{item.feature}</span>
                          <span className="text-primary font-bold">{item.importance}%</span>
                        </div>
                        <div className="h-3 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${item.importance}%` }}
                            transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                            style={{
                              boxShadow: "0 0 10px hsl(189 94% 43% / 0.5)",
                            }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Model Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle>Model Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-6">
                  {[
                    { label: "Accuracy", value: "98.5%" },
                    { label: "Precision", value: "97.2%" },
                    { label: "Recall", value: "96.8%" },
                    { label: "F1-Score", value: "97.0%" },
                  ].map((metric, index) => (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="p-6 rounded-xl glass-card border border-primary/30 text-center"
                    >
                      <div className="text-4xl font-bold text-primary mb-2">{metric.value}</div>
                      <div className="text-sm text-muted-foreground">{metric.label}</div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
