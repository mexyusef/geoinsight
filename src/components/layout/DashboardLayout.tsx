
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Globe, 
  Menu, 
  X, 
  LogOut, 
  User, 
  Settings, 
  Sun, 
  Moon,
  MessageCircle,
  BarChart,
  Map,
  LineChart,
  AlertTriangle,
  Home,
  Newspaper
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleChat = () => {
    setChatOpen(!chatOpen);
  };

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: BarChart, label: 'Dashboard', path: '/dashboard' },
    { icon: Map, label: 'Geo Analysis', path: '/geo-analysis' },
    { icon: LineChart, label: 'Reports', path: '/reports' },
    { icon: Newspaper, label: 'News Aggregator', path: '/news-aggregator' },
    { icon: AlertTriangle, label: 'Alerts', path: '/alerts' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ duration: 0.3 }}
            className="h-screen flex-shrink-0 fixed left-0 top-0 z-30 w-64 lg:relative lg:w-72 border border-white/15 dark:border-slate-800/60 bg-white/15 dark:bg-slate-900/40 backdrop-blur-xl shadow-[0_12px_40px_-12px_rgba(15,23,42,0.45)]"
          >
            <div className="flex flex-col h-full">
              {/* Sidebar Header */}
              <div className="h-16 border-b border-white/10 dark:border-slate-800/60 bg-white/10 dark:bg-slate-900/40 backdrop-blur-xl flex items-center justify-between px-4">
                <Link to="/" className="flex items-center space-x-2">
                  <Globe className="w-7 h-7 text-primary" />
                  <span className="text-xl font-bold text-gradient">GeoInsight</span>
                </Link>
                <Button variant="ghost" size="icon" onClick={toggleSidebar} className="lg:hidden">
                  <X className="h-5 w-5" />
                </Button>
              </div>
              
              {/* Sidebar Content */}
              <div className="flex-1 overflow-y-auto p-4">
                <nav className="space-y-1">
                  {menuItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center px-3 py-2.5 rounded-md transition-colors ${
                        location.pathname === item.path
                          ? 'bg-primary/20 text-primary shadow-inner'
                          : 'hover:bg-white/15 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <item.icon className="h-5 w-5 mr-3" />
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </nav>
              </div>
              
              {/* Sidebar Footer */}
              <div className="p-4 border-t border-white/10 dark:border-slate-800/60 bg-white/10 dark:bg-slate-900/40 backdrop-blur-xl">
                <div className="flex items-center">
                  <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <User className="h-5 w-5" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium">{user?.username}</p>
                    <p className="text-xs text-muted-foreground">
                      {user?.isAdmin ? 'Administrator' : 'User'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-16 border-b border-white/10 dark:border-slate-800/70 flex items-center px-4 bg-background/60 backdrop-blur-md">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className="mr-4"
          >
            <Menu className="h-5 w-5" />
          </Button>
          
          <div className="ml-auto flex items-center space-x-2">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full"
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>
            
            {/* User Profile Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <User className="h-4 w-4" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="h-4 w-4 mr-2" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="h-4 w-4 mr-2" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        
        {/* Main Content */}
        <main className="flex-1 overflow-auto relative">
          {children}
          
          {/* Floating Chat Button */}
          <div className="fixed right-5 bottom-5 z-10">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                onClick={toggleChat}
                className="h-14 w-14 rounded-full bg-gradient-blue shadow-lg"
              >
                <MessageCircle className="h-6 w-6" />
              </Button>
            </motion.div>
          </div>
          
          {/* Chat Panel */}
          <AnimatePresence>
            {chatOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="fixed bottom-20 right-5 w-80 h-96 rounded-xl glass-card shadow-xl z-10 flex flex-col overflow-hidden"
              >
                <div className="p-3 border-b border-white/10 flex justify-between items-center">
                  <h3 className="font-medium">Support Chat</h3>
                  <Button variant="ghost" size="sm" onClick={toggleChat}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="flex-1 p-3 overflow-y-auto">
                  <div className="space-y-3">
                    <div className="bg-primary/10 rounded-lg p-2 text-sm ml-auto max-w-[80%]">
                      How can I help you today?
                    </div>
                    <div className="bg-muted rounded-lg p-2 text-sm max-w-[80%]">
                      This is a demo chat. In a real application, messages would be stored and processed.
                    </div>
                  </div>
                </div>
                
                <div className="p-3 border-t border-white/10">
                  <div className="flex">
                    <Input
                      placeholder="Type a message..."
                      className="rounded-r-none"
                    />
                    <Button className="rounded-l-none">Send</Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
