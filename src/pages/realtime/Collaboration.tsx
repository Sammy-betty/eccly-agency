import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  FileText, Plus, Users, MessageSquare, Save, 
  History, Edit, Trash2, Search, Eye, EyeOff,
  User, Clock, Download
} from "lucide-react";
import { format, parseISO } from 'date-fns';
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

interface Doc {
  id: string;
  title: string;
  slug: string;
  created_at: string;
  updated_at: string;
  created_by: string;
  author: { full_name: string };
}

interface Comment {
  id: string;
  body: string;
  created_at: string;
  author: { full_name: string };
}

interface Snapshot {
  id: string;
  created_at: string;
  size: number;
  author: { full_name: string };
}

export default function Collaboration() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [docs, setDocs] = useState<Doc[]>([]);
  const [selectedDoc, setSelectedDoc] = useState<Doc | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [snapshots, setSnapshots] = useState<Snapshot[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateDoc, setShowCreateDoc] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [docContent, setDocContent] = useState('');
  const [newComment, setNewComment] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    loadDocs();
  }, []);

  useEffect(() => {
    if (selectedDoc) {
      loadComments(selectedDoc.id);
      loadSnapshots(selectedDoc.id);
    }
  }, [selectedDoc]);

  const loadDocs = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('docs')
        .select(`
          id,
          title,
          slug,
          created_at,
          updated_at,
          created_by,
          author:user_profiles(full_name)
        `)
        .order('updated_at', { ascending: false });

      if (error) throw error;
      setDocs(data || []);
    } catch (error) {
      console.error('Error loading docs:', error);
      toast.error('Failed to load documents');
    } finally {
      setLoading(false);
    }
  };

  const loadComments = async (docId: string) => {
    try {
      const { data, error } = await supabase
        .from('comments')
        .select(`
          id,
          body,
          created_at,
          author:user_profiles(full_name)
        `)
        .eq('doc_id', docId)
        .order('created_at', { ascending: true });

      if (error) throw error;
      setComments(data || []);
    } catch (error) {
      console.error('Error loading comments:', error);
    }
  };

  const loadSnapshots = async (docId: string) => {
    // Mock snapshots data
    const mockSnapshots: Snapshot[] = [
      {
        id: '1',
        created_at: new Date().toISOString(),
        size: 1024,
        author: { full_name: 'John Smith' }
      },
      {
        id: '2',
        created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        size: 2048,
        author: { full_name: 'Sarah Johnson' }
      }
    ];
    setSnapshots(mockSnapshots);
  };

  const createDoc = async (title: string, slug: string) => {
    try {
      const { error } = await supabase
        .from('docs')
        .insert({
          title,
          slug,
          created_by: user?.id
        });

      if (error) throw error;

      toast.success('Document created successfully');
      setShowCreateDoc(false);
      loadDocs();
    } catch (error) {
      console.error('Error creating document:', error);
      toast.error('Failed to create document');
    }
  };

  const deleteDoc = async (docId: string) => {
    try {
      const { error } = await supabase
        .from('docs')
        .delete()
        .eq('id', docId);

      if (error) throw error;

      toast.success('Document deleted successfully');
      if (selectedDoc?.id === docId) {
        setSelectedDoc(null);
      }
      loadDocs();
    } catch (error) {
      console.error('Error deleting document:', error);
      toast.error('Failed to delete document');
    }
  };

  const addComment = async () => {
    if (!selectedDoc || !newComment.trim()) return;

    try {
      const { error } = await supabase
        .from('comments')
        .insert({
          doc_id: selectedDoc.id,
          body: newComment,
          author_id: user?.id
        });

      if (error) throw error;

      toast.success('Comment added successfully');
      setNewComment('');
      loadComments(selectedDoc.id);
    } catch (error) {
      console.error('Error adding comment:', error);
      toast.error('Failed to add comment');
    }
  };

  const saveSnapshot = async () => {
    if (!selectedDoc) return;

    try {
      // Mock snapshot save
      toast.success('Snapshot saved successfully');
      loadSnapshots(selectedDoc.id);
    } catch (error) {
      console.error('Error saving snapshot:', error);
      toast.error('Failed to save snapshot');
    }
  };

  const filteredDocs = docs.filter(doc =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.slug.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
        <h1 className="text-3xl font-bold tracking-tight">Collaboration</h1>
        <p className="text-muted-foreground">
          Collaborative document editing with real-time updates and version control
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Document List */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Documents</CardTitle>
                <Dialog open={showCreateDoc} onOpenChange={setShowCreateDoc}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create New Document</DialogTitle>
                      <DialogDescription>
                        Create a new collaborative document
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="doc-title">Title</Label>
                        <Input id="doc-title" placeholder="Document Title" />
                      </div>
                      <div>
                        <Label htmlFor="doc-slug">Slug</Label>
                        <Input id="doc-slug" placeholder="document-slug" />
                      </div>
                      <Button className="w-full" onClick={() => createDoc('Test Document', 'test-doc')}>
                        Create Document
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search documents..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8"
                />
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-2">
                  {filteredDocs.map((doc) => (
                    <div
                      key={doc.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedDoc?.id === doc.id
                          ? 'bg-primary/10 border-primary'
                          : 'hover:bg-muted/50'
                      }`}
                      onClick={() => setSelectedDoc(doc)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{doc.title}</h4>
                          <p className="text-sm text-muted-foreground">{doc.slug}</p>
                          <p className="text-xs text-muted-foreground">
                            Updated {format(parseISO(doc.updated_at), 'MMM dd, yyyy')}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteDoc(doc.id);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Document Editor */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>
                    {selectedDoc ? selectedDoc.title : 'Select a Document'}
                  </CardTitle>
                  <CardDescription>
                    {selectedDoc ? `Collaborative editing with real-time updates` : 'Choose a document to edit'}
                  </CardDescription>
                </div>
                {selectedDoc && (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowEditor(true)}
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={saveSnapshot}
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save Snapshot
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {selectedDoc ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span>Collaborators: John Smith, Sarah Johnson, Mike Wilson</span>
                  </div>
                  <div className="border rounded-lg p-4 min-h-96">
                    <div className="prose max-w-none">
                      <h2>Real-Time Architecture Guide</h2>
                      <p>This document outlines the real-time data architecture for our system.</p>
                      <h3>Components</h3>
                      <ul>
                        <li>WebSocket connections for real-time updates</li>
                        <li>Event-driven architecture with message queues</li>
                        <li>Collaborative editing with conflict resolution</li>
                        <li>Version control and snapshot management</li>
                      </ul>
                      <h3>Implementation</h3>
                      <p>The system uses Yjs for collaborative editing with WebSocket transport.</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select a document to start editing</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Comments & Snapshots */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Comments & History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Comments */}
                <div>
                  <h4 className="font-medium mb-2">Comments</h4>
                  <ScrollArea className="h-48">
                    <div className="space-y-2">
                      {comments.map((comment) => (
                        <div key={comment.id} className="p-2 border rounded">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-medium">{comment.author?.full_name}</span>
                            <span className="text-xs text-muted-foreground">
                              {format(parseISO(comment.created_at), 'MMM dd, HH:mm')}
                            </span>
                          </div>
                          <p className="text-sm">{comment.body}</p>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                  {selectedDoc && (
                    <div className="mt-2 space-y-2">
                      <Textarea
                        placeholder="Add a comment..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        rows={2}
                      />
                      <Button size="sm" onClick={addComment}>
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Add Comment
                      </Button>
                    </div>
                  )}
                </div>

                {/* Snapshots */}
                <div>
                  <h4 className="font-medium mb-2">Snapshots</h4>
                  <ScrollArea className="h-48">
                    <div className="space-y-2">
                      {snapshots.map((snapshot) => (
                        <div key={snapshot.id} className="p-2 border rounded">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium">{snapshot.author?.full_name}</p>
                              <p className="text-xs text-muted-foreground">
                                {format(parseISO(snapshot.created_at), 'MMM dd, HH:mm')}
                              </p>
                            </div>
                            <Button size="sm" variant="ghost">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Editor Dialog */}
      <Dialog open={showEditor} onOpenChange={setShowEditor}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Edit Document</DialogTitle>
            <DialogDescription>
              Collaborative editing with real-time updates
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Connected users: John Smith, Sarah Johnson</span>
            </div>
            <Textarea
              placeholder="Start typing your document..."
              value={docContent}
              onChange={(e) => setDocContent(e.target.value)}
              rows={20}
              className="font-mono"
            />
            <div className="flex gap-2">
              <Button onClick={() => setShowEditor(false)}>
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
              <Button variant="outline" onClick={() => setShowEditor(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
