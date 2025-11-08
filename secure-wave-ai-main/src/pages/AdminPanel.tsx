import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sidebar } from "@/components/Sidebar";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Download, CheckCircle, XCircle, AlertCircle } from "lucide-react";

const mockUsers = [
  { id: 1, name: "John Doe", upiId: "john@upi", transactions: 145, avgAmount: "₹2,500", riskLevel: "low" },
  { id: 2, name: "Alice Smith", upiId: "alice@upi", transactions: 89, avgAmount: "₹5,200", riskLevel: "low" },
  { id: 3, name: "Bob Johnson", upiId: "bob@upi", transactions: 234, avgAmount: "₹15,800", riskLevel: "medium" },
  { id: 4, name: "Unknown User", upiId: "unknown@upi", transactions: 12, avgAmount: "₹45,000", riskLevel: "high" },
  { id: 5, name: "Charlie Brown", upiId: "charlie@upi", transactions: 167, avgAmount: "₹3,100", riskLevel: "low" },
];

const mockTransactions = [
  {
    id: "TXN-001",
    from: "john@upi",
    to: "merchant@upi",
    amount: "₹5,000",
    date: "2025-11-08 14:30",
    status: "legitimate",
    flagged: false,
  },
  {
    id: "TXN-002",
    from: "unknown@upi",
    to: "suspicious@upi",
    amount: "₹50,000",
    date: "2025-11-08 14:25",
    status: "fraud",
    flagged: true,
  },
  {
    id: "TXN-003",
    from: "alice@upi",
    to: "bob@upi",
    amount: "₹1,200",
    date: "2025-11-08 14:20",
    status: "legitimate",
    flagged: false,
  },
  {
    id: "TXN-004",
    from: "charlie@upi",
    to: "merchant@upi",
    amount: "₹3,500",
    date: "2025-11-08 14:15",
    status: "legitimate",
    flagged: false,
  },
  {
    id: "TXN-005",
    from: "bob@upi",
    to: "unknown@upi",
    amount: "₹25,000",
    date: "2025-11-08 14:10",
    status: "pending",
    flagged: true,
  },
];

export default function AdminPanel() {
  const [searchQuery, setSearchQuery] = useState("");

  const getRiskBadge = (level: string) => {
    switch (level) {
      case "high":
        return <Badge variant="destructive">High Risk</Badge>;
      case "medium":
        return <Badge className="bg-warning/20 text-warning">Medium Risk</Badge>;
      default:
        return <Badge className="bg-success/20 text-success">Low Risk</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "fraud":
        return <XCircle className="h-5 w-5 text-destructive" />;
      case "pending":
        return <AlertCircle className="h-5 w-5 text-warning" />;
      default:
        return <CheckCircle className="h-5 w-5 text-success" />;
    }
  };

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
            <h1 className="text-4xl font-bold mb-2 gradient-text">Admin Panel</h1>
            <p className="text-muted-foreground">Manage users and transactions</p>
          </div>

          {/* Users Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>User Management</span>
                  <Button variant="outline" size="sm" className="border-primary/50">
                    <Download className="h-4 w-4 mr-2" />
                    Export CSV
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg overflow-hidden border border-border/30">
                  <Table>
                    <TableHeader>
                      <TableRow className="glass-card border-border/30 hover:bg-muted/50">
                        <TableHead>Name</TableHead>
                        <TableHead>UPI ID</TableHead>
                        <TableHead className="text-center">Transactions</TableHead>
                        <TableHead className="text-center">Avg Amount</TableHead>
                        <TableHead className="text-center">Risk Level</TableHead>
                        <TableHead className="text-center">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockUsers.map((user, index) => (
                        <motion.tr
                          key={user.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + index * 0.05 }}
                          className="glass-card border-border/20 hover:bg-muted/30 transition-colors"
                        >
                          <TableCell className="font-medium">{user.name}</TableCell>
                          <TableCell className="font-mono text-sm">{user.upiId}</TableCell>
                          <TableCell className="text-center">{user.transactions}</TableCell>
                          <TableCell className="text-center font-semibold">{user.avgAmount}</TableCell>
                          <TableCell className="text-center">{getRiskBadge(user.riskLevel)}</TableCell>
                          <TableCell className="text-center">
                            <Button size="sm" variant="outline" className="text-xs">
                              View Details
                            </Button>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Transactions Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Transaction History</span>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search transactions..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-64 glass-card border-border/50"
                      />
                    </div>
                    <Button variant="outline" size="sm" className="border-primary/50">
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg overflow-hidden border border-border/30">
                  <Table>
                    <TableHeader>
                      <TableRow className="glass-card border-border/30 hover:bg-muted/50">
                        <TableHead>Transaction ID</TableHead>
                        <TableHead>From</TableHead>
                        <TableHead>To</TableHead>
                        <TableHead className="text-center">Amount</TableHead>
                        <TableHead className="text-center">Date</TableHead>
                        <TableHead className="text-center">Status</TableHead>
                        <TableHead className="text-center">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockTransactions.map((txn, index) => (
                        <motion.tr
                          key={txn.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + index * 0.05 }}
                          className={`glass-card border-border/20 hover:bg-muted/30 transition-colors ${
                            txn.flagged ? "bg-destructive/5" : ""
                          }`}
                        >
                          <TableCell className="font-mono font-medium">{txn.id}</TableCell>
                          <TableCell className="font-mono text-sm">{txn.from}</TableCell>
                          <TableCell className="font-mono text-sm">{txn.to}</TableCell>
                          <TableCell className="text-center font-semibold">{txn.amount}</TableCell>
                          <TableCell className="text-center text-sm text-muted-foreground">
                            {txn.date}
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              {getStatusIcon(txn.status)}
                              <span className="text-sm capitalize">{txn.status}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-xs border-success/50 text-success hover:bg-success/10"
                              >
                                Mark Legitimate
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-xs border-destructive/50 text-destructive hover:bg-destructive/10"
                              >
                                Mark Fraud
                              </Button>
                            </div>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
