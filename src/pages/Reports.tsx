
import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  FileText, 
  Download, 
  Search, 
  Filter, 
  Calendar as CalendarIcon,
  Plus,
  Eye,
  Edit,
  Trash2,
  Share,
  BarChart3,
  TrendingUp,
  Clock,
  User
} from 'lucide-react';
import { format } from 'date-fns';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const Reports = () => {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [reportType, setReportType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);

  const reports = [
    {
      id: 1,
      title: 'Q2 2024 Risk Assessment Report',
      type: 'Risk Analysis',
      status: 'Published',
      author: 'John Smith',
      created: '2024-06-15',
      lastModified: '2024-06-20',
      size: '2.4 MB',
      downloads: 45,
      description: 'Comprehensive quarterly risk assessment covering all major regions and threat categories.'
    },
    {
      id: 2,
      title: 'Eastern Europe Security Brief',
      type: 'Security',
      status: 'Draft',
      author: 'Sarah Johnson',
      created: '2024-06-18',
      lastModified: '2024-06-21',
      size: '1.8 MB',
      downloads: 0,
      description: 'Detailed security analysis focusing on Eastern European geopolitical developments.'
    },
    {
      id: 3,
      title: 'Global Economic Impact Analysis',
      type: 'Economic',
      status: 'Published',
      author: 'Michael Chen',
      created: '2024-06-10',
      lastModified: '2024-06-12',
      size: '3.1 MB',
      downloads: 78,
      description: 'Analysis of global economic trends and their impact on geopolitical stability.'
    },
    {
      id: 4,
      title: 'Climate Risk Forecast 2024',
      type: 'Environmental',
      status: 'Under Review',
      author: 'Emma Davis',
      created: '2024-06-14',
      lastModified: '2024-06-19',
      size: '4.2 MB',
      downloads: 12,
      description: 'Predictive analysis of climate-related risks and their geopolitical implications.'
    },
    {
      id: 5,
      title: 'Weekly Intelligence Summary',
      type: 'Intelligence',
      status: 'Published',
      author: 'David Wilson',
      created: '2024-06-21',
      lastModified: '2024-06-21',
      size: '856 KB',
      downloads: 23,
      description: 'Weekly compilation of key intelligence updates and emerging threats.'
    }
  ];

  const reportStats = [
    { month: 'Jan', generated: 12, downloaded: 145 },
    { month: 'Feb', generated: 15, downloaded: 178 },
    { month: 'Mar', generated: 18, downloaded: 203 },
    { month: 'Apr', generated: 14, downloaded: 156 },
    { month: 'May', generated: 20, downloaded: 234 },
    { month: 'Jun', generated: 16, downloaded: 198 }
  ];

  const reportTypeData = [
    { name: 'Risk Analysis', value: 35, color: '#3B82F6' },
    { name: 'Security', value: 25, color: '#EF4444' },
    { name: 'Economic', value: 20, color: '#10B981' },
    { name: 'Environmental', value: 12, color: '#F59E0B' },
    { name: 'Intelligence', value: 8, color: '#8B5CF6' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Published': return 'bg-green-100 text-green-800';
      case 'Draft': return 'bg-yellow-100 text-yellow-800';
      case 'Under Review': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = reportType === 'all' || report.type.toLowerCase().includes(reportType.toLowerCase());
    return matchesSearch && matchesType;
  });

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gradient">Reports</h1>
            <p className="text-muted-foreground mt-1">
              Generate, manage, and distribute intelligence reports
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export All
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  New Report
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Create New Report</DialogTitle>
                  <DialogDescription>
                    Generate a new intelligence report
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="report-title">Report Title</Label>
                    <Input id="report-title" placeholder="Enter report title..." />
                  </div>
                  <div>
                    <Label htmlFor="report-type">Report Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="risk">Risk Analysis</SelectItem>
                        <SelectItem value="security">Security Brief</SelectItem>
                        <SelectItem value="economic">Economic Analysis</SelectItem>
                        <SelectItem value="environmental">Environmental</SelectItem>
                        <SelectItem value="intelligence">Intelligence Summary</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="report-description">Description</Label>
                    <Textarea id="report-description" placeholder="Brief description..." />
                  </div>
                  <div className="flex gap-2 pt-4">
                    <Button className="flex-1">Create Report</Button>
                    <Button variant="outline" className="flex-1">Save as Template</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Reports</p>
                  <p className="text-2xl font-bold">156</p>
                </div>
                <FileText className="h-8 w-8 text-blue-500" />
              </div>
              <div className="flex items-center mt-2 text-sm">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-green-500">+12%</span>
                <span className="text-muted-foreground ml-1">vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Downloads</p>
                  <p className="text-2xl font-bold">2,348</p>
                </div>
                <Download className="h-8 w-8 text-green-500" />
              </div>
              <div className="flex items-center mt-2 text-sm">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-green-500">+8%</span>
                <span className="text-muted-foreground ml-1">vs last week</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Review</p>
                  <p className="text-2xl font-bold">7</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-500" />
              </div>
              <div className="flex items-center mt-2 text-sm">
                <span className="text-muted-foreground">3 urgent</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Authors</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
                <User className="h-8 w-8 text-purple-500" />
              </div>
              <div className="flex items-center mt-2 text-sm">
                <span className="text-muted-foreground">8 active this week</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="reports" className="space-y-6">
          <TabsList>
            <TabsTrigger value="reports">All Reports</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="archive">Archive</TabsTrigger>
          </TabsList>

          <TabsContent value="reports" className="space-y-6">
            {/* Filters */}
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-4 items-end">
                  <div className="flex-1 min-w-[250px]">
                    <Label htmlFor="search-reports">Search Reports</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="search-reports"
                        placeholder="Search by title, author, or type..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="min-w-[150px]">
                    <Label>Report Type</Label>
                    <Select value={reportType} onValueChange={setReportType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="risk">Risk Analysis</SelectItem>
                        <SelectItem value="security">Security</SelectItem>
                        <SelectItem value="economic">Economic</SelectItem>
                        <SelectItem value="environmental">Environmental</SelectItem>
                        <SelectItem value="intelligence">Intelligence</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="min-w-[150px]">
                    <Label>Date Range</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, "PPP") : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <Button>
                    <Filter className="h-4 w-4 mr-2" />
                    Apply Filters
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Reports List */}
            <Card>
              <CardHeader>
                <CardTitle>Reports ({filteredReports.length})</CardTitle>
                <CardDescription>
                  Manage and access your intelligence reports
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredReports.map((report) => (
                    <div key={report.id} className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-medium">{report.title}</h3>
                            <Badge className={getStatusColor(report.status)}>
                              {report.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {report.description}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>By {report.author}</span>
                            <span>•</span>
                            <span>{report.type}</span>
                            <span>•</span>
                            <span>Created {report.created}</span>
                            <span>•</span>
                            <span>{report.size}</span>
                            <span>•</span>
                            <span>{report.downloads} downloads</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Report Generation Trends</CardTitle>
                  <CardDescription>Monthly report creation and download statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={reportStats}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="generated" stroke="#3B82F6" strokeWidth={2} />
                      <Line type="monotone" dataKey="downloaded" stroke="#10B981" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Report Types Distribution</CardTitle>
                  <CardDescription>Breakdown by report categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={reportTypeData}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {reportTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Top Performing Reports</CardTitle>
                <CardDescription>Most downloaded reports in the last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reports.slice(0, 3).map((report, index) => (
                    <div key={report.id} className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium">{report.title}</p>
                          <p className="text-sm text-muted-foreground">{report.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{report.downloads} downloads</p>
                        <p className="text-sm text-muted-foreground">{report.size}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="templates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Report Templates</CardTitle>
                <CardDescription>Pre-configured templates for quick report generation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { name: 'Risk Assessment Template', type: 'Risk Analysis', usage: 45 },
                    { name: 'Security Brief Template', type: 'Security', usage: 32 },
                    { name: 'Economic Analysis Template', type: 'Economic', usage: 28 },
                    { name: 'Weekly Intelligence Template', type: 'Intelligence', usage: 67 },
                    { name: 'Environmental Risk Template', type: 'Environmental', usage: 19 },
                    { name: 'Crisis Response Template', type: 'Emergency', usage: 12 }
                  ].map((template, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <FileText className="h-5 w-5 text-primary" />
                          <Badge variant="outline">{template.type}</Badge>
                        </div>
                        <h3 className="font-medium mb-2">{template.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          Used {template.usage} times
                        </p>
                        <div className="flex gap-2 mt-4">
                          <Button size="sm" className="flex-1">Use Template</Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="archive" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Archived Reports</CardTitle>
                <CardDescription>Historical reports and archived documents</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">No Archived Reports</h3>
                  <p className="text-muted-foreground">
                    Archived reports will appear here for long-term storage and reference.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Reports;
