
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, 
  BarChart4, 
  TrendingUp, 
  AlertTriangle, 
  Newspaper, 
  PieChart,
  Activity
} from 'lucide-react';
import GeoRiskMap from '../ui/GeoRiskMap';
import NewsCard from '../ui/NewsCard';
import StatCard from '../ui/StatCard';
import LiveDataFeed from '../ui/LiveDataFeed';

// Mock news data
const newsData = [
  {
    id: "1",
    title: "European Energy Crisis Intensifies as Supply Chains Disrupted",
    source: "Global Economic Times",
    timestamp: "2 hours ago",
    snippet: "European nations face mounting pressure as energy supplies continue to be affected by ongoing geopolitical tensions and supply chain disruptions.",
    sentiment: "negative" as const,
    riskLevel: "high" as const,
    credibility: 8,
    category: "Energy Markets",
    url: "#"
  },
  {
    id: "2",
    title: "Southeast Asian Nations Form New Economic Alliance",
    source: "Asia Pacific Review",
    timestamp: "5 hours ago",
    snippet: "A coalition of Southeast Asian nations announced a new economic partnership aimed at strengthening regional trade and reducing dependency on external markets.",
    sentiment: "positive" as const,
    riskLevel: "low" as const,
    credibility: 7,
    category: "Trade Relations",
    url: "#"
  },
  {
    id: "3",
    title: "Central Bank Policy Shifts Signal Economic Uncertainty",
    source: "Financial Intelligence",
    timestamp: "Yesterday",
    snippet: "Major central banks across developed economies are signaling potential policy shifts as inflation concerns and growth outlooks remain uncertain.",
    sentiment: "neutral" as const,
    riskLevel: "medium" as const,
    credibility: 9,
    category: "Monetary Policy",
    url: "#"
  }
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<'global' | 'live'>('global');

  return (
    <section id="dashboard" className="py-20 bg-gradient-to-b from-background to-muted/50 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Interactive Intelligence Dashboard
          </h2>
          <p className="text-lg text-foreground/70">
            Monitor global risks, track emerging trends, and access actionable insights through our comprehensive intelligence dashboard.
          </p>
        </motion.div>
        
        <div className="glass-card rounded-xl border border-white/20 shadow-xl overflow-hidden">
          <div className="p-4 border-b border-white/10 flex justify-between items-center">
            <div className="flex items-center">
              <Globe className="mr-2 h-5 w-5 text-primary" />
              <h3 className="font-semibold">GeoInsight Dashboard</h3>
            </div>
            
            <div className="flex space-x-2">
              <button 
                className={`px-3 py-1 text-xs rounded-full transition-colors ${
                  activeTab === 'global' 
                    ? 'bg-primary/10 text-primary' 
                    : 'glass-card hover:bg-white/5'
                }`}
                onClick={() => setActiveTab('global')}
              >
                Global View
              </button>
              <button 
                className={`px-3 py-1 text-xs rounded-full transition-colors ${
                  activeTab === 'live' 
                    ? 'bg-primary/10 text-primary' 
                    : 'glass-card hover:bg-white/5'
                }`}
                onClick={() => setActiveTab('live')}
              >
                <span className="flex items-center">
                  {activeTab === 'live' && (
                    <span className="h-1.5 w-1.5 bg-primary rounded-full mr-1 animate-pulse" />
                  )}
                  Live Data
                </span>
              </button>
            </div>
          </div>
          
          {activeTab === 'global' ? (
            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left column - Stats and map */}
              <div className="lg:col-span-2 space-y-6">
                {/* Stats row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard 
                    icon={<Globe className="h-5 w-5" />}
                    value={154}
                    label="Active Events"
                    trend={{ value: 12, isPositive: true }}
                    delay={1}
                  />
                  <StatCard 
                    icon={<TrendingUp className="h-5 w-5" />}
                    value={67.8}
                    label="Risk Index"
                    trend={{ value: 4.2, isPositive: false }}
                    delay={2}
                  />
                  <StatCard 
                    icon={<BarChart4 className="h-5 w-5" />}
                    value={1.2}
                    label="Market Volatility"
                    trend={{ value: 0.3, isPositive: false }}
                    delay={3}
                  />
                  <StatCard 
                    icon={<AlertTriangle className="h-5 w-5" />}
                    value={5}
                    label="Critical Alerts"
                    delay={4}
                  />
                </div>
                
                {/* Map */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <h4 className="font-medium mb-3 flex items-center">
                    <Globe className="mr-2 h-4 w-4 text-primary" />
                    Global Risk Heatmap
                  </h4>
                  <GeoRiskMap height="400px" className="w-full" />
                </motion.div>
                
                {/* Chart section */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  <div className="glass-card rounded-xl p-4">
                    <h4 className="font-medium mb-3 flex items-center">
                      <BarChart4 className="mr-2 h-4 w-4 text-primary" />
                      Risk Trends (Last 30 Days)
                    </h4>
                    <div className="aspect-[4/3] bg-white/5 rounded-lg flex items-center justify-center p-4">
                      <div className="w-full h-full flex items-end justify-around">
                        {[35, 42, 58, 75, 62, 45, 55, 65, 72, 80, 65, 58].map((height, i) => (
                          <div key={i} className="relative group">
                            <div 
                              className="w-5 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-sm"
                              style={{ height: `${height}%` }}
                            ></div>
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                              <div className="text-xs text-white bg-black/70 px-1.5 py-0.5 rounded whitespace-nowrap">
                                {height}%
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="glass-card rounded-xl p-4">
                    <h4 className="font-medium mb-3 flex items-center">
                      <PieChart className="mr-2 h-4 w-4 text-primary" />
                      Risk Distribution by Category
                    </h4>
                    <div className="aspect-[4/3] bg-white/5 rounded-lg p-4 flex items-center justify-center">
                      <div className="relative w-48 h-48">
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                          {/* Simulated pie chart segments */}
                          <circle cx="50" cy="50" r="40" fill="transparent" stroke="#3B82F6" strokeWidth="20" strokeDasharray="79 251" />
                          <circle cx="50" cy="50" r="40" fill="transparent" stroke="#10B981" strokeWidth="20" strokeDasharray="63 267" strokeDashoffset="-79" />
                          <circle cx="50" cy="50" r="40" fill="transparent" stroke="#F59E0B" strokeWidth="20" strokeDasharray="50 280" strokeDashoffset="-142" />
                          <circle cx="50" cy="50" r="40" fill="transparent" stroke="#EF4444" strokeWidth="20" strokeDasharray="38 292" strokeDashoffset="-192" />
                          <circle cx="50" cy="50" r="40" fill="transparent" stroke="#8B5CF6" strokeWidth="20" strokeDasharray="25 305" strokeDashoffset="-230" />
                        </svg>
                        
                        <div className="absolute inset-0 flex items-center justify-center text-center">
                          <div>
                            <div className="text-2xl font-bold">5</div>
                            <div className="text-xs text-foreground/70">Categories</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Right column - News feed */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-4"
              >
                <h4 className="font-medium mb-3 flex items-center">
                  <Newspaper className="mr-2 h-4 w-4 text-primary" />
                  Latest Intelligence
                </h4>
                
                <div className="space-y-4">
                  {newsData.map((item, index) => (
                    <NewsCard key={item.id} item={item} />
                  ))}
                </div>
                
                <div className="glass-card rounded-xl p-4 border border-dashed border-white/20 flex items-center justify-center">
                  <button className="text-sm text-primary hover:text-primary/80 transition-colors">
                    View All Intelligence Reports →
                  </button>
                </div>
              </motion.div>
            </div>
          ) : (
            <div className="p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <StatCard 
                    icon={<Globe className="h-5 w-5" />}
                    value={154}
                    label="Active Events"
                    trend={{ value: 12, isPositive: true }}
                    delay={1}
                  />
                  <StatCard 
                    icon={<Activity className="h-5 w-5" />}
                    value={"24/7"}
                    label="Live Monitoring"
                    delay={2}
                    className="bg-primary/5 border border-primary/20"
                  />
                  <StatCard 
                    icon={<TrendingUp className="h-5 w-5" />}
                    value={67.8}
                    label="Risk Index"
                    trend={{ value: 4.2, isPositive: false }}
                    delay={3}
                  />
                  <StatCard 
                    icon={<AlertTriangle className="h-5 w-5" />}
                    value={5}
                    label="Critical Alerts"
                    delay={4}
                  />
                </div>
                
                <LiveDataFeed />
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
