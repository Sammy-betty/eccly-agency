import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Search, BookOpen, Video, FileText, MessageCircle, HelpCircle, ExternalLink, Download, Star } from 'lucide-react';

interface HelpArticle {
  id: string;
  title: string;
  category: string;
  content: string;
  tags: string[];
  views: number;
  helpful: number;
  created_at: string;
  updated_at: string;
}

interface VideoTutorial {
  id: string;
  title: string;
  description: string;
  duration: string;
  thumbnail: string;
  url: string;
  category: string;
}

const Help: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const helpArticles: HelpArticle[] = [
    {
      id: '1',
      title: 'Getting Started with Agency Nexus CRM',
      category: 'Getting Started',
      content: 'Learn how to set up your CRM and configure your first customer records...',
      tags: ['setup', 'basics', 'tutorial'],
      views: 1250,
      helpful: 89,
      created_at: '2024-01-15',
      updated_at: '2024-08-20'
    },
    {
      id: '2',
      title: 'Managing Customer Relationships',
      category: 'Customers',
      content: 'Discover how to effectively manage your customer database and track interactions...',
      tags: ['customers', 'relationships', 'management'],
      views: 980,
      helpful: 76,
      created_at: '2024-01-20',
      updated_at: '2024-08-18'
    },
    {
      id: '3',
      title: 'Creating and Managing Leads',
      category: 'Leads',
      content: 'Learn how to capture, qualify, and convert leads into customers...',
      tags: ['leads', 'sales', 'conversion'],
      views: 750,
      helpful: 62,
      created_at: '2024-02-01',
      updated_at: '2024-08-15'
    },
    {
      id: '4',
      title: 'Setting Up Email Templates',
      category: 'Email',
      content: 'Create professional email templates for your marketing campaigns...',
      tags: ['email', 'templates', 'marketing'],
      views: 650,
      helpful: 54,
      created_at: '2024-02-10',
      updated_at: '2024-08-12'
    },
    {
      id: '5',
      title: 'Generating Reports and Analytics',
      category: 'Reports',
      content: 'Understand how to create and customize reports to track your business performance...',
      tags: ['reports', 'analytics', 'performance'],
      views: 890,
      helpful: 71,
      created_at: '2024-02-15',
      updated_at: '2024-08-10'
    },
    {
      id: '6',
      title: 'User Roles and Permissions',
      category: 'Security',
      content: 'Configure user roles and set up proper access controls for your team...',
      tags: ['security', 'roles', 'permissions'],
      views: 420,
      helpful: 38,
      created_at: '2024-03-01',
      updated_at: '2024-08-08'
    }
  ];

  const videoTutorials: VideoTutorial[] = [
    {
      id: '1',
      title: 'CRM Setup and Configuration',
      description: 'Complete walkthrough of setting up your CRM from scratch',
      duration: '15:30',
      thumbnail: '/api/placeholder/300/200',
      url: 'https://youtube.com/watch?v=example1',
      category: 'Getting Started'
    },
    {
      id: '2',
      title: 'Customer Management Best Practices',
      description: 'Learn how to effectively manage your customer relationships',
      duration: '12:45',
      thumbnail: '/api/placeholder/300/200',
      url: 'https://youtube.com/watch?v=example2',
      category: 'Customers'
    },
    {
      id: '3',
      title: 'Lead Generation and Conversion',
      description: 'Strategies for capturing and converting leads',
      duration: '18:20',
      thumbnail: '/api/placeholder/300/200',
      url: 'https://youtube.com/watch?v=example3',
      category: 'Leads'
    },
    {
      id: '4',
      title: 'Email Marketing Automation',
      description: 'Setting up automated email campaigns',
      duration: '22:15',
      thumbnail: '/api/placeholder/300/200',
      url: 'https://youtube.com/watch?v=example4',
      category: 'Email'
    }
  ];

  const categories = ['all', 'Getting Started', 'Customers', 'Leads', 'Email', 'Reports', 'Security'];

  const filteredArticles = helpArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const filteredVideos = videoTutorials.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || video.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleContactSubmit = () => {
    if (!contactForm.name || !contactForm.email || !contactForm.subject || !contactForm.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Simulate sending contact form
    toast.success('Your message has been sent successfully! We\'ll get back to you soon.');
    setIsContactDialogOpen(false);
    setContactForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const getCategoryBadge = (category: string) => {
    const colors = {
      'Getting Started': 'bg-blue-100 text-blue-800',
      'Customers': 'bg-green-100 text-green-800',
      'Leads': 'bg-purple-100 text-purple-800',
      'Email': 'bg-orange-100 text-orange-800',
      'Reports': 'bg-pink-100 text-pink-800',
      'Security': 'bg-red-100 text-red-800'
    };
    return <Badge className={colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800'}>{category}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Help & Documentation</h1>
          <p className="text-muted-foreground">Find answers, tutorials, and support resources</p>
        </div>
        <Dialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <MessageCircle className="w-4 h-4 mr-2" />
              Contact Support
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Contact Support</DialogTitle>
              <DialogDescription>
                Send us a message and we'll get back to you as soon as possible.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Name *</label>
                  <Input
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Email *</label>
                  <Input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Subject *</label>
                <Input
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  placeholder="What can we help you with?"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Message *</label>
                <Textarea
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Describe your question or issue..."
                  rows={5}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsContactDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleContactSubmit}>
                Send Message
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search help articles and tutorials..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border rounded-md text-sm"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <div>
                <h3 className="font-semibold">Documentation</h3>
                <p className="text-sm text-muted-foreground">Complete user guide</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Video className="w-8 h-8 text-green-600" />
              <div>
                <h3 className="font-semibold">Video Tutorials</h3>
                <p className="text-sm text-muted-foreground">Step-by-step guides</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-8 h-8 text-purple-600" />
              <div>
                <h3 className="font-semibold">FAQ</h3>
                <p className="text-sm text-muted-foreground">Common questions</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Help Articles */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Help Articles
          </CardTitle>
          <CardDescription>
            {filteredArticles.length} articles found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredArticles.map((article) => (
              <div key={article.id} className="border rounded-lg p-4 hover:shadow-sm transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getCategoryBadge(article.category)}
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{article.title}</h3>
                    <p className="text-muted-foreground mb-3">{article.content}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        {article.helpful} helpful
                      </span>
                      <span>{article.views} views</span>
                      <span>Updated {new Date(article.updated_at).toLocaleDateString()}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {article.tags.map(tag => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Read
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Video Tutorials */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="w-5 h-5" />
            Video Tutorials
          </CardTitle>
          <CardDescription>
            {filteredVideos.length} tutorials available
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredVideos.map((video) => (
              <div key={video.id} className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <Video className="w-12 h-12 text-muted-foreground" />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    {getCategoryBadge(video.category)}
                    <Badge variant="outline" className="text-xs">
                      {video.duration}
                    </Badge>
                  </div>
                  <h3 className="font-semibold mb-2">{video.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{video.description}</p>
                  <Button variant="outline" size="sm" className="w-full">
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Watch Tutorial
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Support Resources */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Resources</CardTitle>
          <CardDescription>
            More ways to get help and support
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold">Community & Support</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Community Forum</li>
                <li>• Live Chat Support</li>
                <li>• Email Support</li>
                <li>• Phone Support</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Developer Resources</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• API Documentation</li>
                <li>• Webhook Guide</li>
                <li>• Integration Examples</li>
                <li>• SDK Downloads</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Help;