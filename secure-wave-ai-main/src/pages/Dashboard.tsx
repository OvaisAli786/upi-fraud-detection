import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sidebar } from "@/components/Sidebar";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Activity, AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";

const stats = [
  {
    title: "Total Transactions",
    value: "12,543",
    change: "+12.5%",
    icon: Activity,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Fraudulent Detected",
    value: "143",
    change: "-8.2%",
    icon: AlertTriangle,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
  },
  {
    title: "Legitimate Transactions",
    value: "12,400",
    change: "+15.3%",
    icon: CheckCircle,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    title: "Detection Rate",
    value: "99.2%",
    change: "+2.1%",
    icon: TrendingUp,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
];

const recentActivity = [
  {
    id: "TXN-001",
    sender: "user@upi",
    receiver: "merchant@upi",
    amount: "₹5,000",
    status: "safe",
    time: "2 mins ago",
  },
  {
    id: "TXN-002",
    sender: "john@upi",
    receiver: "shop@upi",
    amount: "₹25,000",
    status: "suspicious",
    time: "5 mins ago",
  },
  {
    id: "TXN-003",
    sender: "alice@upi",
    receiver: "bob@upi",
    amount: "₹1,200",
    status: "safe",
    time: "8 mins ago",
  },
  {
    id: "TXN-004",
    sender: "test@upi",
    receiver: "unknown@upi",
    amount: "₹50,000",
    status: "flagged",
    time: "12 mins ago",
  },
];

export default function Dashboard() {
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
            <h1 className="text-4xl font-bold mb-2 gradient-text">Dashboard</h1>
            <p className="text-muted-foreground">Monitor your UPI transaction security in real-time</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass-card border-border/50 hover:border-primary/50 transition-all">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <div className={`${stat.bgColor} p-2 rounded-lg`}>
                      <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <p className={`text-xs ${stat.change.startsWith('+') ? 'text-success' : 'text-destructive'}`}>
                      {stat.change} from last month
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="text-2xl">Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-lg glass-card border border-border/30 hover:border-primary/50 transition-all"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{activity.id}</span>
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${
                              activity.status === "safe"
                                ? "bg-success/20 text-success"
                                : activity.status === "suspicious"
                                ? "bg-warning/20 text-warning"
                                : "bg-destructive/20 text-destructive"
                            }`}
                          >
                            {activity.status.toUpperCase()}
                          </span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {activity.sender} → {activity.receiver}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg">{activity.amount}</div>
                        <div className="text-xs text-muted-foreground">{activity.time}</div>
                      </div>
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
