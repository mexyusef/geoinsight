
import React from 'react';
import { ArrowUpRight, Clock, Globe, Shield } from 'lucide-react';

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  timestamp: string;
  snippet: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  credibility: number;
  category: string;
  url: string;
}

interface NewsCardProps {
  item: NewsItem;
  className?: string;
}

const getSentimentColor = (sentiment: NewsItem['sentiment']) => {
  switch (sentiment) {
    case 'positive': return 'text-green-500';
    case 'neutral': return 'text-blue-500';
    case 'negative': return 'text-red-500';
    default: return 'text-gray-500';
  }
};

const getRiskBadgeColor = (level: NewsItem['riskLevel']) => {
  switch (level) {
    case 'low': return 'bg-green-500/10 text-green-500 border-green-500/20';
    case 'medium': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
    case 'high': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
    case 'critical': return 'bg-red-500/10 text-red-500 border-red-500/20';
    default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
  }
};

const getCredibilityColor = (score: number) => {
  if (score >= 8) return 'text-green-500';
  if (score >= 6) return 'text-blue-500';
  if (score >= 4) return 'text-yellow-500';
  return 'text-red-500';
};

const NewsCard: React.FC<NewsCardProps> = ({ item, className = '' }) => {
  return (
    <div className={`glass-card rounded-xl overflow-hidden hover-lift transition-all-300 ${className}`}>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Globe className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">{item.source}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span 
              className={`inline-flex items-center text-xs px-2 py-0.5 rounded-full border ${getRiskBadgeColor(item.riskLevel)}`}
            >
              <Shield className="w-3 h-3 mr-1" />
              {item.riskLevel}
            </span>
          </div>
        </div>
        
        <h3 className="font-semibold text-base mb-2 line-clamp-2">{item.title}</h3>
        
        <p className="text-sm text-foreground/70 mb-3 line-clamp-3">{item.snippet}</p>
        
        <div className="flex items-center justify-between text-xs text-foreground/60 mt-auto">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              <span>{item.timestamp}</span>
            </div>
            <div className={`${getSentimentColor(item.sentiment)}`}>
              {item.sentiment}
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <span>Credibility:</span>
            <span className={`font-medium ${getCredibilityColor(item.credibility)}`}>
              {item.credibility}/10
            </span>
          </div>
        </div>
      </div>
      
      <div className="border-t border-white/10">
        <a 
          href={item.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="p-3 flex justify-between items-center text-sm hover:bg-white/5 transition-colors"
        >
          <span className="font-medium text-primary">Read full article</span>
          <ArrowUpRight className="w-4 h-4 text-primary" />
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
