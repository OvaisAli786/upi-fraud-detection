import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sidebar } from "@/components/Sidebar";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dice5, Send, AlertTriangle, CheckCircle, RefreshCw } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface TransactionResult {
  transactionId: string;
  status: "safe" | "suspicious";
  riskScore: number;
  reason: string;
}

export default function TransactionSimulator() {
  const [formData, setFormData] = useState({
    senderId: "",
    receiverId: "",
    amount: "",
    location: "",
    deviceId: "",
    transactionType: "send",
  });

  const [result, setResult] = useState<TransactionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateRandomTransaction = () => {
    const randomSenders = ["user123@upi", "john.doe@upi", "alice@upi", "bob.smith@upi"];
    const randomReceivers = ["merchant@upi", "shop123@upi", "unknown@upi", "trusted@upi"];
    const randomLocations = ["Mumbai", "Delhi", "Bangalore", "Kolkata", "Chennai"];
    
    setFormData({
      senderId: randomSenders[Math.floor(Math.random() * randomSenders.length)],
      receiverId: randomReceivers[Math.floor(Math.random() * randomReceivers.length)],
      amount: String(Math.floor(Math.random() * 50000) + 100),
      location: randomLocations[Math.floor(Math.random() * randomLocations.length)],
      deviceId: `DEVICE-${Math.floor(Math.random() * 9999)}`,
      transactionType: Math.random() > 0.5 ? "send" : "collect",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const amount = parseInt(formData.amount);
    const isSuspicious = amount > 25000 || formData.receiverId.includes("unknown");
    const riskScore = isSuspicious ? Math.floor(Math.random() * 30) + 70 : Math.floor(Math.random() * 40) + 10;
    
    setResult({
      transactionId: `TXN-${Date.now().toString().slice(-6)}`,
      status: isSuspicious ? "suspicious" : "safe",
      riskScore,
      reason: isSuspicious 
        ? "High transaction amount detected with unverified receiver"
        : "Transaction matches normal behavior patterns",
    });
    
    setIsLoading(false);
  };

  const resetForm = () => {
    setFormData({
      senderId: "",
      receiverId: "",
      amount: "",
      location: "",
      deviceId: "",
      transactionType: "send",
    });
    setResult(null);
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
            <h1 className="text-4xl font-bold mb-2 gradient-text">Transaction Simulator</h1>
            <p className="text-muted-foreground">Test UPI transactions for fraud detection</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Transaction Form */}
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="text-2xl">Transaction Details</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Label htmlFor="senderId">Sender ID</Label>
                    <Input
                      id="senderId"
                      placeholder="user@upi"
                      value={formData.senderId}
                      onChange={(e) => setFormData({ ...formData, senderId: e.target.value })}
                      required
                      className="glass-card border-border/50"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Label htmlFor="receiverId">Receiver ID</Label>
                    <Input
                      id="receiverId"
                      placeholder="merchant@upi"
                      value={formData.receiverId}
                      onChange={(e) => setFormData({ ...formData, receiverId: e.target.value })}
                      required
                      className="glass-card border-border/50"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Label htmlFor="amount">Amount (₹)</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="1000"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      required
                      className="glass-card border-border/50"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      placeholder="Mumbai"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      required
                      className="glass-card border-border/50"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Label htmlFor="deviceId">Device ID</Label>
                    <Input
                      id="deviceId"
                      placeholder="DEVICE-1234"
                      value={formData.deviceId}
                      onChange={(e) => setFormData({ ...formData, deviceId: e.target.value })}
                      required
                      className="glass-card border-border/50"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <Label htmlFor="transactionType">Transaction Type</Label>
                    <Select
                      value={formData.transactionType}
                      onValueChange={(value) => setFormData({ ...formData, transactionType: value })}
                    >
                      <SelectTrigger className="glass-card border-border/50">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="send">Send</SelectItem>
                        <SelectItem value="collect">Collect</SelectItem>
                      </SelectContent>
                    </Select>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="flex gap-4"
                  >
                    <Button
                      type="button"
                      variant="outline"
                      onClick={generateRandomTransaction}
                      className="flex-1 border-primary/50 hover:bg-primary/10"
                    >
                      <Dice5 className="mr-2 h-4 w-4" />
                      Generate Random
                    </Button>
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 glow-cyan"
                    >
                      {isLoading ? (
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="mr-2 h-4 w-4" />
                      )}
                      Submit Transaction
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>

            {/* Result Display */}
            <AnimatePresence mode="wait">
              {result && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className={`glass-card border-2 ${result.status === "suspicious" ? "border-destructive/50" : "border-success/50"}`}>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between text-2xl">
                        <span>Analysis Result</span>
                        {result.status === "suspicious" ? (
                          <AlertTriangle className="h-8 w-8 text-destructive" />
                        ) : (
                          <CheckCircle className="h-8 w-8 text-success" />
                        )}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="p-4 rounded-lg glass-card">
                        <div className="text-sm text-muted-foreground mb-1">Transaction ID</div>
                        <div className="text-xl font-mono font-bold">{result.transactionId}</div>
                      </div>

                      <div className="p-4 rounded-lg glass-card">
                        <div className="text-sm text-muted-foreground mb-1">Status</div>
                        <div className={`text-2xl font-bold ${result.status === "suspicious" ? "text-destructive" : "text-success"}`}>
                          {result.status.toUpperCase()}
                        </div>
                      </div>

                      <div className="p-4 rounded-lg glass-card">
                        <div className="text-sm text-muted-foreground mb-3">Risk Score</div>
                        <div className="flex items-center gap-4">
                          <Progress 
                            value={result.riskScore} 
                            className={`flex-1 ${result.status === "suspicious" ? "[&>div]:bg-destructive" : "[&>div]:bg-success"}`}
                          />
                          <span className="text-3xl font-bold">{result.riskScore}%</span>
                        </div>
                      </div>

                      <div className="p-4 rounded-lg glass-card">
                        <div className="text-sm text-muted-foreground mb-1">Analysis</div>
                        <p className="text-foreground leading-relaxed">{result.reason}</p>
                      </div>

                      <Button
                        onClick={resetForm}
                        className="w-full"
                        variant="outline"
                      >
                        Check Another Transaction
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
