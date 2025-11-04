
import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Activity, ArrowRight, Clock, AlertTriangle, Globe, Zap } from 'lucide-react';

// Types for our live feed items
export interface LiveFeedItem {
  id: string;
  message: string;
  timestamp: string;
  type: 'alert' | 'update' | 'intelligence' | 'market';
  region: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

interface LiveDataFeedProps {
  items?: LiveFeedItem[];
  tickerHeadlines?: string[];
  isLoading?: boolean;
}

// Generate a random feed item
const generateRandomFeedItem = (): LiveFeedItem => {
  const types: Array<'alert' | 'update' | 'intelligence' | 'market'> = ['alert', 'update', 'intelligence', 'market'];
  const priorities: Array<'low' | 'medium' | 'high' | 'critical'> = ['low', 'medium', 'high', 'critical'];
  const regions = ['North America', 'Europe', 'Asia', 'Middle East', 'Africa', 'South America', 'Oceania'];
  
  // Random alert messages
  const alertMessages = [
    "Military exercises expanded near disputed territory",
    "Demonstrations escalating in capital city",
    "Communication disruption detected in government networks",
    "Cyber attack reported on critical infrastructure",
    "Civil unrest spreading to neighboring provinces"
  ];
  
  // Random update messages
  const updateMessages = [
    "Currency value fluctuating due to policy uncertainty",
    "Trade negotiations entering final phase",
    "Elections results contested by opposition parties",
    "New regulations affecting cross-border commerce",
    "Strategic resource supplies diminishing in key region"
  ];
  
  // Random intelligence messages
  const intelligenceMessages = [
    "Diplomatic channels reopened between conflicting parties",
    "Economic indicators suggest imminent market correction",
    "Satellite imagery reveals unusual military movements",
    "Classified documents leaked to international press",
    "Key political figure's health deteriorating according to sources"
  ];
  
  // Random market messages
  const marketMessages = [
    "Energy prices surging following production disruption",
    "Stock markets reacting to geopolitical uncertainty",
    "Supply chain logistics affected by regional tensions",
    "Commodity futures reflecting anticipated shortages",
    "Currency exchange rates destabilized by political events"
  ];
  
  // Select message based on type
  const type = types[Math.floor(Math.random() * types.length)];
  let message;
  
  switch (type) {
    case 'alert':
      message = alertMessages[Math.floor(Math.random() * alertMessages.length)];
      break;
    case 'update':
      message = updateMessages[Math.floor(Math.random() * updateMessages.length)];
      break;
    case 'intelligence':
      message = intelligenceMessages[Math.floor(Math.random() * intelligenceMessages.length)];
      break;
    case 'market':
      message = marketMessages[Math.floor(Math.random() * marketMessages.length)];
      break;
    default:
      message = "New intelligence data received";
  }
  
  // Generate random time (within last hour)
  const minutes = Math.floor(Math.random() * 60);
  const timestamp = minutes === 0 ? 'Just now' : `${minutes}m ago`;
  
  return {
    id: Math.random().toString(36).substring(2, 10),
    message,
    timestamp,
    type,
    region: regions[Math.floor(Math.random() * regions.length)],
    priority: priorities[Math.floor(Math.random() * priorities.length)]
  };
};

// Component to display a single feed item
const FeedItem: React.FC<{ item: LiveFeedItem; isNew?: boolean }> = ({ item, isNew = false }) => {
  // Get icon based on type
  const getIcon = () => {
    switch (item.type) {
      case 'alert':
        return <AlertTriangle className="h-4 w-4" />;
      case 'update':
        return <ArrowRight className="h-4 w-4" />;
      case 'intelligence':
        return <Zap className="h-4 w-4" />;
      case 'market':
        return <Activity className="h-4 w-4" />;
      default:
        return <Globe className="h-4 w-4" />;
    }
  };
  
  // Get color based on priority
  const getPriorityColor = () => {
    switch (item.priority) {
      case 'low':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'high':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'critical':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      default:
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    }
  };
  
  // Get text color based on type
  const getTypeColor = () => {
    switch (item.type) {
      case 'alert':
        return 'text-red-400';
      case 'update':
        return 'text-blue-400';
      case 'intelligence':
        return 'text-purple-400';
      case 'market':
        return 'text-yellow-400';
      default:
        return 'text-gray-400';
    }
  };
  
  return (
    <motion.div 
      initial={isNew ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="glass-card p-3 mb-2 border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
    >
      <div className="flex items-start">
        <div className={`p-2 rounded-md ${getTypeColor()} bg-white/5 mr-3`}>
          {getIcon()}
        </div>
        
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div className="flex items-center">
              <span className="text-sm font-medium">{item.type.charAt(0).toUpperCase() + item.type.slice(1)}</span>
              <span className={`ml-2 text-xs px-2 py-0.5 rounded-full border ${getPriorityColor()}`}>
                {item.priority}
              </span>
            </div>
            <div className="flex items-center text-xs text-foreground/60">
              <Clock className="w-3 h-3 mr-1" />
              <span>{item.timestamp}</span>
            </div>
          </div>
          
          <p className="text-sm mt-1">{item.message}</p>
          
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-foreground/60">
              <Globe className="w-3 h-3 inline mr-1" />
              {item.region}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Ticker component for running text
const Ticker: React.FC<{ items?: string[]; paused?: boolean }> = ({ items, paused = false }) => {
  const [tickerItems, setTickerItems] = useState<string[]>(() =>
    items && items.length > 0
      ? items
      : [
          "Breaking: International trade agreements facing new challenges in post-pandemic landscape",
          "Alert: Critical infrastructure vulnerability discovered in multiple financial systems",
          "Update: Regional security conference concludes with unprecedented cooperation agreement",
          "Market Alert: Energy sector volatility reaching two-year high amid geopolitical tensions",
          "Breaking: New diplomatic channels opening between previously adversarial nations",
          "Intelligence Report: Cybersecurity threats increasing across government networks"
        ]
  );

  useEffect(() => {
    if (items && items.length > 0) {
      setTickerItems(items);
    }
  }, [items]);

  return (
    <div className="bg-black/20 border-y border-white/10 py-2 overflow-hidden">
      <div className="ticker-wrap">
        <div className={`ticker ${paused ? 'pause' : ''}`}>
          {tickerItems.map((item, index) => (
            <div key={index} className="ticker-item">
              <span className="text-primary font-semibold mr-2">•</span>
              {item}
              <span className="mx-8">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const LiveDataFeed: React.FC<LiveDataFeedProps> = ({ items, tickerHeadlines, isLoading = false }) => {
  const [feedItems, setFeedItems] = useState<LiveFeedItem[]>(() =>
    items && items.length > 0 ? items : Array.from({ length: 7 }, generateRandomFeedItem)
  );
  const [tickerPaused, setTickerPaused] = useState(false);
  const feedEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (items && items.length > 0) {
      setFeedItems(items);
    }
  }, [items]);

  useEffect(() => {
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
      .ticker-wrap {
        width: 100%;
        overflow: hidden;
      }
      .ticker {
        display: inline-flex;
        white-space: nowrap;
        animation: ticker 60s linear infinite;
      }
      .ticker.pause {
        animation-play-state: paused;
      }
      .ticker-item {
        display: inline-flex;
        align-items: center;
        color: rgba(255, 255, 255, 0.9);
      }
      @keyframes ticker {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
    `;
    document.head.appendChild(styleSheet);

    return () => {
      document.head.removeChild(styleSheet);
    };
  }, []);

  useEffect(() => {
    if (items && items.length > 0) {
      return;
    }

    const interval = setInterval(() => {
      const newItem = generateRandomFeedItem();
      setFeedItems((prev) => {
        const next = [newItem, ...prev];
        return next.slice(0, 20);
      });
      if (feedEndRef.current) {
        feedEndRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 12000);

    return () => clearInterval(interval);
  }, [items]);

  const displayItems = feedItems;
  const showLoader = isLoading && (!items || items.length === 0);

  return (
    <div className="space-y-4">
      <Ticker items={tickerHeadlines} paused={tickerPaused} />

      <div className="flex items-center justify-between">
        <h4 className="font-medium flex items-center">
          <Activity className="mr-2 h-4 w-4 text-primary" />
          Live Intelligence Feed
        </h4>
        <div className="flex items-center text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
          <span className="h-2 w-2 bg-primary rounded-full mr-1 animate-pulse" />
          Live updating
        </div>
      </div>

      <div
        className="max-h-96 overflow-y-auto pr-1 pb-4 feed-container"
        onMouseEnter={() => setTickerPaused(true)}
        onMouseLeave={() => setTickerPaused(false)}
      >
        <div ref={feedEndRef} />
        {showLoader ? (
          <div className="glass-card rounded-lg p-4 text-sm text-foreground/60">Loading live events…</div>
        ) : (
          displayItems.map((item, index) => (
            <FeedItem key={item.id} item={item} isNew={!items && index === 0} />
          ))
        )}
      </div>
    </div>
  );
};

export default LiveDataFeed;
