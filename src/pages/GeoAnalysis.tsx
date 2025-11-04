
import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Map, Search, Filter, Download, Eye, AlertTriangle, TrendingUp, Globe } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const GeoAnalysis = () => {
  const [selectedRegion, setSelectedRegion] = useState('global');
  const [analysisType, setAnalysisType] = useState('risk');
  const [searchQuery, setSearchQuery] = useState('');

  const riskData = [
    { region: 'North America', low: 15, medium: 25, high: 10, critical: 5 },
    { region: 'Europe', low: 20, medium: 30, high: 15, critical: 8 },
    { region: 'Asia Pacific', low: 25, medium: 35, high: 20, critical: 12 },
    { region: 'Latin America', low: 18, medium: 28, high: 18, critical: 10 },
    { region: 'Middle East', low: 12, medium: 22, high: 25, critical: 15 },
    { region: 'Africa', low: 22, medium: 32, high: 22, critical: 14 }
  ];

  const trendData = [
    { month: 'Jan', incidents: 45, resolved: 38 },
    { month: 'Feb', incidents: 52, resolved: 41 },
    { month: 'Mar', incidents: 38, resolved: 35 },
    { month: 'Apr', incidents: 61, resolved: 48 },
    { month: 'May', incidents: 55, resolved: 52 },
    { month: 'Jun', incidents: 42, resolved: 39 }
  ];

  const distributionData = [
    { name: 'Low Risk', value: 35, color: '#10B981' },
    { name: 'Medium Risk', value: 40, color: '#F59E0B' },
    { name: 'High Risk', value: 20, color: '#EF4444' },
    { name: 'Critical', value: 5, color: '#DC2626' }
  ];

  const regions = [
    { id: 'global', name: 'Global View', status: 'active', incidents: 234 },
    { id: 'north-america', name: 'North America', status: 'stable', incidents: 45 },
    { id: 'europe', name: 'Europe', status: 'moderate', incidents: 67 },
    { id: 'asia-pacific', name: 'Asia Pacific', status: 'high', incidents: 89 },
    { id: 'latin-america', name: 'Latin America', status: 'moderate', incidents: 33 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'stable': return 'bg-blue-100 text-blue-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gradient">Geo Analysis</h1>
            <p className="text-muted-foreground mt-1">
              Analyze geopolitical risks and incidents across regions
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
            <Button size="sm">
              <Eye className="h-4 w-4 mr-2" />
              Live View
            </Button>
          </div>
        </div>

        {/* Controls */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-4 items-end">
              <div className="flex-1 min-w-[200px]">
                <Label htmlFor="search">Search Location</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="search"
                    placeholder="Enter country, city, or coordinates..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="min-w-[150px]">
                <Label>Region</Label>
                <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="global">Global</SelectItem>
                    <SelectItem value="north-america">North America</SelectItem>
                    <SelectItem value="europe">Europe</SelectItem>
                    <SelectItem value="asia-pacific">Asia Pacific</SelectItem>
                    <SelectItem value="latin-america">Latin America</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="min-w-[150px]">
                <Label>Analysis Type</Label>
                <Select value={analysisType} onValueChange={setAnalysisType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="risk">Risk Assessment</SelectItem>
                    <SelectItem value="incidents">Incident Analysis</SelectItem>
                    <SelectItem value="trends">Trend Analysis</SelectItem>
                    <SelectItem value="predictions">Predictions</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button>
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="risk-assessment">Risk Assessment</TabsTrigger>
            <TabsTrigger value="incident-tracking">Incident Tracking</TabsTrigger>
            <TabsTrigger value="predictive-analysis">Predictive Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Map and Quick Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Interactive Map Placeholder */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Map className="h-5 w-5" />
                    Interactive Risk Map
                  </CardTitle>
                  <CardDescription>
                    Click on regions to view detailed analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-lg flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('/world-map.svg')] bg-center bg-no-repeat opacity-20"></div>
                    <div className="text-center z-10">
                      <Globe className="h-16 w-16 mx-auto text-primary mb-4" />
                      <p className="text-lg font-medium">Interactive World Map</p>
                      <p className="text-sm text-muted-foreground">
                        Risk levels displayed by color coding
                      </p>
                    </div>
                    {/* Sample risk indicators */}
                    <div className="absolute top-20 left-32 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <div className="absolute top-32 right-40 w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-24 left-24 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                </CardContent>
              </Card>

              {/* Regional Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Regional Summary</CardTitle>
                  <CardDescription>Current status by region</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {regions.map((region) => (
                    <div key={region.id} className="flex items-center justify-between p-3 rounded-lg border">
                      <div>
                        <p className="font-medium">{region.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {region.incidents} incidents
                        </p>
                      </div>
                      <Badge className={getStatusColor(region.status)}>
                        {region.status}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Risk Distribution</CardTitle>
                  <CardDescription>Current risk levels globally</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={distributionData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {distributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Incident Trends</CardTitle>
                  <CardDescription>Monthly incident and resolution rates</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="incidents" stroke="#EF4444" strokeWidth={2} />
                      <Line type="monotone" dataKey="resolved" stroke="#10B981" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="risk-assessment" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Regional Risk Assessment</CardTitle>
                <CardDescription>Detailed risk analysis by region and category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={riskData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="region" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="low" stackId="a" fill="#10B981" />
                    <Bar dataKey="medium" stackId="a" fill="#F59E0B" />
                    <Bar dataKey="high" stackId="a" fill="#EF4444" />
                    <Bar dataKey="critical" stackId="a" fill="#DC2626" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {['Political Stability', 'Economic Risk', 'Security Threats', 'Natural Disasters'].map((category, index) => (
                <Card key={category}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">{category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Risk Level</span>
                        <span className="font-medium">{['Low', 'Medium', 'High', 'Critical'][index]}</span>
                      </div>
                      <Progress value={[25, 50, 75, 90][index]} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="incident-tracking" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Incidents</CardTitle>
                <CardDescription>Real-time incident monitoring and tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { id: 1, title: 'Political Unrest in Region A', severity: 'High', location: 'Eastern Europe', time: '2 hours ago', status: 'Active' },
                    { id: 2, title: 'Economic Sanctions Update', severity: 'Medium', location: 'Middle East', time: '4 hours ago', status: 'Monitoring' },
                    { id: 3, title: 'Natural Disaster Alert', severity: 'Critical', location: 'Asia Pacific', time: '6 hours ago', status: 'Resolved' },
                    { id: 4, title: 'Trade Dispute Escalation', severity: 'Medium', location: 'North America', time: '8 hours ago', status: 'Active' },
                    { id: 5, title: 'Security Breach Report', severity: 'High', location: 'Africa', time: '12 hours ago', status: 'Investigating' }
                  ].map((incident) => (
                    <div key={incident.id} className="flex items-center justify-between p-4 rounded-lg border">
                      <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${
                          incident.severity === 'Critical' ? 'bg-red-600' :
                          incident.severity === 'High' ? 'bg-red-400' :
                          incident.severity === 'Medium' ? 'bg-yellow-400' : 'bg-green-400'
                        }`}></div>
                        <div>
                          <p className="font-medium">{incident.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {incident.location} • {incident.time}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{incident.severity}</Badge>
                        <Badge className={
                          incident.status === 'Active' ? 'bg-red-100 text-red-800' :
                          incident.status === 'Resolved' ? 'bg-green-100 text-green-800' :
                          'bg-yellow-100 text-yellow-800'
                        }>
                          {incident.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="predictive-analysis" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Predictive Risk Modeling
                </CardTitle>
                <CardDescription>AI-powered predictions for the next 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Risk Probability Forecast</h4>
                    {[
                      { region: 'Eastern Europe', probability: 78, trend: 'increasing' },
                      { region: 'Middle East', probability: 65, trend: 'stable' },
                      { region: 'Southeast Asia', probability: 45, trend: 'decreasing' },
                      { region: 'Latin America', probability: 38, trend: 'stable' }
                    ].map((forecast) => (
                      <div key={forecast.region} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{forecast.region}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm">{forecast.probability}%</span>
                            <AlertTriangle className={`h-4 w-4 ${
                              forecast.trend === 'increasing' ? 'text-red-500' :
                              forecast.trend === 'decreasing' ? 'text-green-500' : 'text-yellow-500'
                            }`} />
                          </div>
                        </div>
                        <Progress value={forecast.probability} className="h-2" />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-medium">Key Risk Factors</h4>
                    <div className="space-y-3">
                      {[
                        'Political instability indicators rising',
                        'Economic sanctions impact assessment',
                        'Climate-related disaster probability',
                        'Social unrest sentiment analysis',
                        'Cyber security threat landscape'
                      ].map((factor, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 rounded border">
                          <div className={`w-2 h-2 rounded-full ${
                            index % 3 === 0 ? 'bg-red-400' :
                            index % 3 === 1 ? 'bg-yellow-400' : 'bg-green-400'
                          }`}></div>
                          <span className="text-sm">{factor}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default GeoAnalysis;
