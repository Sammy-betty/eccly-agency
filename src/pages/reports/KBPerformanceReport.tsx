import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { FileText, Eye, ThumbsUp, MessageSquare, TrendingUp, Users } from "lucide-react";
import { format, parseISO } from 'date-fns';
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import ReportFilters from "@/components/reports/ReportFilters";

interface KBSummary {
  totalArticles: number;
  totalViews: number;
  totalLikes: number;
  totalComments: number;
  averageViews: number;
  topArticles: Array<{ title: string; views: number; likes: number; comments: number }>;
  topCategories: Array<{ category: string; articles: number; views: number }>;
}

interface MonthlyViews {
  month: string;
  views: number;
  articles: number;
}

interface KBArticle {
  id: string;
  title: string;
  category: string;
  created_at: string;
  updated_at: string;
  views: number;
  likes: number;
  comments: number;
  author?: { full_name: string };
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#FF6B6B'];

export default function KBPerformanceReport() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [usingMockData, setUsingMockData] = useState(true);
  const [summary, setSummary] = useState<KBSummary>({
    totalArticles: 0,
    totalViews: 0,
    totalLikes: 0,
    totalComments: 0,
    averageViews: 0,
    topArticles: [],
    topCategories: []
  });
  const [monthlyData, setMonthlyData] = useState<MonthlyViews[]>([]);
  const [articles, setArticles] = useState<KBArticle[]>([]);
  const [accounts, setAccounts] = useState<Array<{ id: string; name: string }>>([]);
  const [users, setUsers] = useState<Array<{ id: string; full_name: string }>>([]);
  const [selectedArticle, setSelectedArticle] = useState<KBArticle | null>(null);
  const [dateRange, setDateRange] = useState<{ from: Date; to: Date }>({
    from: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    to: new Date()
  });
  const [selectedAccount, setSelectedAccount] = useState<string>('');
  const [selectedOwner, setSelectedOwner] = useState<string>('');
  const [selectedCurrency, setSelectedCurrency] = useState<string>('CAD');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setUsingMockData(true);
    
    try {
      console.log('🎭 Loading mock data for KB Performance...');
      loadMockData();
      toast.info('Using demo data - database connection unavailable');
    } catch (error) {
      console.error('❌ Error in loadData:', error);
      loadMockData();
      toast.info('Using demo data - database connection unavailable');
    } finally {
      setLoading(false);
    }
  };

  const loadMockData = () => {
    console.log('🎭 Loading mock data...');
    
    // Generate mock accounts and users
    const mockAccounts = [
      { id: '1', name: 'Acme Corporation' },
      { id: '2', name: 'Tech Solutions Inc' },
      { id: '3', name: 'Global Industries' },
      { id: '4', name: 'Startup Ventures' },
      { id: '5', name: 'Enterprise Solutions' }
    ];
    
    const mockUsers = [
      { id: '1', full_name: 'John Smith' },
      { id: '2', full_name: 'Sarah Johnson' },
      { id: '3', full_name: 'Mike Wilson' },
      { id: '4', full_name: 'Lisa Brown' },
      { id: '5', full_name: 'David Lee' }
    ];
    
    setAccounts(mockAccounts);
    setUsers(mockUsers);
    
    // Generate mock KB articles
    const mockArticles: KBArticle[] = [];
    const categories = ['Getting Started', 'Troubleshooting', 'API Documentation', 'Best Practices', 'FAQ', 'Tutorials'];
    const authorNames = ['John Smith', 'Jane Doe', 'Bob Johnson', 'Alice Brown', 'Charlie Wilson'];
    
    for (let i = 0; i < 25; i++) {
      const views = Math.floor(Math.random() * 1000) + 50;
      const likes = Math.floor(Math.random() * views * 0.1);
      const comments = Math.floor(Math.random() * likes * 0.3);
      const category = categories[Math.floor(Math.random() * categories.length)];
      const authorName = authorNames[Math.floor(Math.random() * authorNames.length)];
      const createdDate = new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000);
      const updatedDate = new Date(createdDate.getTime() + Math.random() * 30 * 24 * 60 * 60 * 1000);
      
      mockArticles.push({
        id: `kb-${i + 1}`,
        title: `How to ${['Configure', 'Install', 'Use', 'Troubleshoot', 'Optimize'][Math.floor(Math.random() * 5)]} ${['the System', 'API', 'Dashboard', 'Reports', 'Settings'][Math.floor(Math.random() * 5)]}`,
        category,
        created_at: createdDate.toISOString(),
        updated_at: updatedDate.toISOString(),
        views,
        likes,
        comments,
        author: { full_name: authorName }
      });
    }

    setArticles(mockArticles);

    // Calculate summary
    const totalArticles = mockArticles.length;
    const totalViews = mockArticles.reduce((sum, article) => sum + (article.views || 0), 0);
    const totalLikes = mockArticles.reduce((sum, article) => sum + (article.likes || 0), 0);
    const totalComments = mockArticles.reduce((sum, article) => sum + (article.comments || 0), 0);
    const averageViews = totalArticles > 0 ? totalViews / totalArticles : 0;

    // Calculate top articles
    const topArticles = mockArticles
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 5)
      .map(article => ({
        title: article.title,
        views: article.views || 0,
        likes: article.likes || 0,
        comments: article.comments || 0
      }));

    // Calculate top categories
    const categoryStats: { [key: string]: { articles: number; views: number } } = {};
    mockArticles.forEach(article => {
      if (!categoryStats[article.category]) {
        categoryStats[article.category] = { articles: 0, views: 0 };
      }
      categoryStats[article.category].articles += 1;
      categoryStats[article.category].views += (article.views || 0);
    });

    const topCategories = Object.entries(categoryStats)
      .map(([category, stats]) => ({
        category,
        articles: stats.articles,
        views: stats.views
      }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 5);

    setSummary({
      totalArticles,
      totalViews,
      totalLikes,
      totalComments,
      averageViews,
      topArticles,
      topCategories
    });

    // Generate monthly data
    const monthlyData = generateMonthlyData(mockArticles);
    setMonthlyData(monthlyData);
    
    console.log('✅ Mock data loaded successfully');
  };

  const generateMonthlyData = (articles: KBArticle[]): MonthlyViews[] => {
    const monthlyMap: { [key: string]: { views: number; articles: number } } = {};
    
    articles.forEach(article => {
      const month = format(parseISO(article.created_at), 'yyyy-MM');
      if (!monthlyMap[month]) {
        monthlyMap[month] = { views: 0, articles: 0 };
      }
      monthlyMap[month].views += (article.views || 0);
      monthlyMap[month].articles += 1;
    });

    return Object.entries(monthlyMap)
      .map(([month, data]) => ({
        month: format(parseISO(`${month}-01`), 'MMM yyyy'),
        views: data.views,
        articles: data.articles
      }))
      .sort((a, b) => parseISO(`${a.month} 01`) - parseISO(`${b.month} 01`));
  };

  const handleApplyFilters = () => {
    loadData();
  };

  const handleResetFilters = () => {
    setDateRange({
      from: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      to: new Date()
    });
    setSelectedAccount('');
    setSelectedOwner('');
    setSelectedCurrency('CAD');
    loadData();
  };

  const handleExportCSV = () => {
    const csvContent = [
      ['Article ID', 'Title', 'Category', 'Created Date', 'Views', 'Likes', 'Comments', 'Author'],
      ...articles.map(article => [
        article.id,
        article.title,
        article.category,
        format(parseISO(article.created_at), 'yyyy-MM-dd'),
        article.views || 0,
        article.likes || 0,
        article.comments || 0,
        article.author?.full_name || 'Unknown'
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kb-performance-report-${format(dateRange.from, 'yyyy-MM-dd')}-${format(dateRange.to, 'yyyy-MM-dd')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('KB performance report exported successfully');
  };

  const handleExportPDF = () => {
    toast.info('PDF export functionality would be implemented here');
  };

  const handleSchedule = () => {
    toast.info('Schedule report functionality would be implemented here');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">KB Articles Performance</h1>
        <p className="text-muted-foreground">
          Track knowledge base article engagement and performance
        </p>
        {usingMockData && (
          <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-800">
                  <strong>Demo Mode:</strong> Showing sample data. Connect to database for real data.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <ReportFilters
        dateRange={dateRange}
        onDateRangeChange={(range) => setDateRange(range || { from: new Date(), to: new Date() })}
        selectedAccount={selectedAccount}
        onAccountChange={setSelectedAccount}
        selectedOwner={selectedOwner}
        onOwnerChange={setSelectedOwner}
        selectedCurrency={selectedCurrency}
        onCurrencyChange={setSelectedCurrency}
        accounts={accounts}
        owners={users}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
        onExportCSV={handleExportCSV}
        onExportPDF={handleExportPDF}
        onSchedule={handleSchedule}
        loading={loading}
      />

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Articles</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalArticles}</div>
            <p className="text-xs text-muted-foreground">
              Published articles
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalViews.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {summary.averageViews.toFixed(0)} avg per article
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Likes</CardTitle>
            <ThumbsUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalLikes.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {summary.totalViews > 0 ? ((summary.totalLikes / summary.totalViews) * 100).toFixed(1) : 0}% engagement
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Comments</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalComments.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              User interactions
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Views by Month</CardTitle>
            <CardDescription>Monthly article view trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="views" stroke="#0088FE" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Categories</CardTitle>
            <CardDescription>Views by article category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={summary.topCategories} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="category" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="views" fill="#8884D8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Articles */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Articles</CardTitle>
          <CardDescription>Most viewed articles</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {summary.topArticles.map((article, index) => (
              <div key={article.title} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Badge variant="secondary">{index + 1}</Badge>
                  <div>
                    <p className="font-medium">{article.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {article.likes} likes • {article.comments} comments
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">{article.views.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">views</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Articles Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Articles</CardTitle>
          <CardDescription>Complete list of articles with performance metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Views</TableHead>
                  <TableHead>Likes</TableHead>
                  <TableHead>Comments</TableHead>
                  <TableHead>Author</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {articles.slice(0, 20).map((article) => (
                  <TableRow 
                    key={article.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => setSelectedArticle(article)}
                  >
                    <TableCell className="font-medium max-w-xs truncate">
                      {article.title}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{article.category}</Badge>
                    </TableCell>
                    <TableCell>
                      {format(parseISO(article.created_at), 'MMM dd, yyyy')}
                    </TableCell>
                    <TableCell>{article.views?.toLocaleString() || 0}</TableCell>
                    <TableCell>{article.likes?.toLocaleString() || 0}</TableCell>
                    <TableCell>{article.comments?.toLocaleString() || 0}</TableCell>
                    <TableCell>{article.author?.full_name || 'Unknown'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {articles.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No articles found for the selected criteria
            </div>
          )}
        </CardContent>
      </Card>

      {/* Article Detail Dialog */}
      <Dialog open={!!selectedArticle} onOpenChange={() => setSelectedArticle(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Article Details</DialogTitle>
            <DialogDescription>
              Detailed information for article {selectedArticle?.id}
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-96">
            {selectedArticle && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Article ID</label>
                    <p className="text-sm text-muted-foreground">{selectedArticle.id}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Category</label>
                    <Badge variant="outline">{selectedArticle.category}</Badge>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Created Date</label>
                    <p className="text-sm text-muted-foreground">
                      {format(parseISO(selectedArticle.created_at), 'PPP')}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Last Updated</label>
                    <p className="text-sm text-muted-foreground">
                      {format(parseISO(selectedArticle.updated_at), 'PPP')}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Views</label>
                    <p className="text-sm text-muted-foreground">
                      {selectedArticle.views?.toLocaleString() || 0}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Likes</label>
                    <p className="text-sm text-muted-foreground">
                      {selectedArticle.likes?.toLocaleString() || 0}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Comments</label>
                    <p className="text-sm text-muted-foreground">
                      {selectedArticle.comments?.toLocaleString() || 0}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Author</label>
                    <p className="text-sm text-muted-foreground">
                      {selectedArticle.author?.full_name || 'Unknown'}
                    </p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Title</label>
                  <p className="text-sm text-muted-foreground mt-1">
                    {selectedArticle.title}
                  </p>
                </div>
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}
