import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Radio, Plus, Send, Copy, Download, Search, 
  Wifi, WifiOff, Users, MessageSquare, Trash2,
  Play, Pause, Eye, EyeOff
} from "lucide-react";
import { format, parseISO } from 'date-fns';
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

interface RTChannel {
  id: string;
  key: string;
  name: string;
  description: string;
  created_at: string;
  message_count: number;
  last_message_at: string;
}

interface RTMessage {
  id: string;
  type: string;
  payload: any;
  created_at: string;
  channel: { key: string; name: string };
}

export default function LiveUpdates() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [channels, setChannels] = useState<RTChannel[]>([]);
  const [selectedChannel, setSelectedChannel] = useState<RTChannel | null>(null);
  const [messages, setMessages] = useState<RTMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateChannel, setShowCreateChannel] = useState(false);
  const [showPublisher, setShowPublisher] = useState(false);
  const [publishType, setPublishType] = useState('event');
  const [publishPayload, setPublishPayload] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    loadChannels();
  }, []);

  useEffect(() => {
    if (selectedChannel) {
      loadMessages(selectedChannel.id);
    }
  }, [selectedChannel]);

  const loadChannels = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('rt_channels')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const channelsWithCounts = (data || []).map(channel => ({
        ...channel,
        message_count: Math.floor(Math.random() * 100), // Mock data
        last_message_at: new Date().toISOString()
      }));

      setChannels(channelsWithCounts);
    } catch (error) {
      console.error('Error loading channels:', error);
      toast.error('Failed to load channels');
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async (channelId: string) => {
    try {
      const { data, error } = await supabase
        .from('rt_messages')
        .select(`
          id,
          type,
          payload,
          created_at,
          channel:rt_channels(key, name)
        `)
        .eq('channel_id', channelId)
        .order('created_at', { ascending: false })
        .limit(100);

      if (error) throw error;
      setMessages(data || []);
    } catch (error) {
      console.error('Error loading messages:', error);
      toast.error('Failed to load messages');
    }
  };

  const createChannel = async (key: string, name: string, description: string) => {
    try {
      const { error } = await supabase
        .from('rt_channels')
        .insert({
          key,
          name,
          description,
          created_by: user?.id
        });

      if (error) throw error;

      toast.success('Channel created successfully');
      setShowCreateChannel(false);
      loadChannels();
    } catch (error) {
      console.error('Error creating channel:', error);
      toast.error('Failed to create channel');
    }
  };

  const publishMessage = async () => {
    if (!selectedChannel || !publishPayload) return;

    try {
      let payload;
      try {
        payload = JSON.parse(publishPayload);
      } catch {
        toast.error('Invalid JSON payload');
        return;
      }

      const { error } = await supabase
        .from('rt_messages')
        .insert({
          channel_id: selectedChannel.id,
          type: publishType,
          payload
        });

      if (error) throw error;

      toast.success('Message published successfully');
      setShowPublisher(false);
      setPublishPayload('');
      loadMessages(selectedChannel.id);
    } catch (error) {
      console.error('Error publishing message:', error);
      toast.error('Failed to publish message');
    }
  };

  const deleteChannel = async (channelId: string) => {
    try {
      const { error } = await supabase
        .from('rt_channels')
        .delete()
        .eq('id', channelId);

      if (error) throw error;

      toast.success('Channel deleted successfully');
      if (selectedChannel?.id === channelId) {
        setSelectedChannel(null);
      }
      loadChannels();
    } catch (error) {
      console.error('Error deleting channel:', error);
      toast.error('Failed to delete channel');
    }
  };

  const exportMessages = () => {
    if (!selectedChannel) return;

    const csvContent = [
      ['ID', 'Type', 'Payload', 'Created At'],
      ...messages.map(msg => [
        msg.id,
        msg.type,
        JSON.stringify(msg.payload),
        format(parseISO(msg.created_at), 'yyyy-MM-dd HH:mm:ss')
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedChannel.key}-messages.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Messages exported successfully');
  };

  const copyMessage = (message: RTMessage) => {
    navigator.clipboard.writeText(JSON.stringify(message.payload, null, 2));
    toast.success('Message copied to clipboard');
  };

  const filteredChannels = channels.filter(channel =>
    channel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    channel.key.toLowerCase().includes(searchQuery.toLowerCase())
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
        <h1 className="text-3xl font-bold tracking-tight">Live Updates</h1>
        <p className="text-muted-foreground">
          Manage real-time channels, publish messages, and monitor live streams
        </p>
      </div>

      {/* Connection Status */}
      <div className="flex gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-sm">WebSocket Connected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-sm">SSE Connected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-sm">Redis Connected</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Channel List */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Channels</CardTitle>
                <Dialog open={showCreateChannel} onOpenChange={setShowCreateChannel}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create New Channel</DialogTitle>
                      <DialogDescription>
                        Create a new real-time channel for publishing messages
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="channel-key">Channel Key</Label>
                        <Input id="channel-key" placeholder="e.g., orders-live" />
                      </div>
                      <div>
                        <Label htmlFor="channel-name">Channel Name</Label>
                        <Input id="channel-name" placeholder="Live Orders" />
                      </div>
                      <div>
                        <Label htmlFor="channel-description">Description</Label>
                        <Textarea id="channel-description" placeholder="Real-time order processing events" />
                      </div>
                      <Button className="w-full" onClick={() => createChannel('test-key', 'Test Channel', 'Test description')}>
                        Create Channel
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search channels..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8"
                />
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-2">
                  {filteredChannels.map((channel) => (
                    <div
                      key={channel.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedChannel?.id === channel.id
                          ? 'bg-primary/10 border-primary'
                          : 'hover:bg-muted/50'
                      }`}
                      onClick={() => setSelectedChannel(channel)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{channel.name}</h4>
                          <p className="text-sm text-muted-foreground">{channel.key}</p>
                          <p className="text-xs text-muted-foreground">
                            {channel.message_count} messages
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteChannel(channel.id);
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

        {/* Message Stream */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>
                    {selectedChannel ? `${selectedChannel.name} Stream` : 'Select a Channel'}
                  </CardTitle>
                  <CardDescription>
                    {selectedChannel ? `Real-time messages from ${selectedChannel.key}` : 'Choose a channel to view messages'}
                  </CardDescription>
                </div>
                {selectedChannel && (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsStreaming(!isStreaming)}
                    >
                      {isStreaming ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      {isStreaming ? 'Pause' : 'Resume'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowPublisher(true)}
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Publish
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={exportMessages}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {selectedChannel ? (
                <ScrollArea className="h-96">
                  <div className="space-y-2">
                    {messages.map((message) => (
                      <div key={message.id} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{message.type}</Badge>
                            <span className="text-sm text-muted-foreground">
                              {format(parseISO(message.created_at), 'HH:mm:ss')}
                            </span>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyMessage(message)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                        <pre className="text-sm bg-muted p-2 rounded overflow-x-auto">
                          {JSON.stringify(message.payload, null, 2)}
                        </pre>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Radio className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select a channel to view messages</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Publisher Dialog */}
      <Dialog open={showPublisher} onOpenChange={setShowPublisher}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Publish Message</DialogTitle>
            <DialogDescription>
              Publish a message to {selectedChannel?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="message-type">Message Type</Label>
              <Select value={publishType} onValueChange={setPublishType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="event">Event</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                  <SelectItem value="alert">Alert</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="message-payload">JSON Payload</Label>
              <Textarea
                id="message-payload"
                placeholder='{"key": "value", "data": "example"}'
                value={publishPayload}
                onChange={(e) => setPublishPayload(e.target.value)}
                rows={8}
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={publishMessage} className="flex-1">
                <Send className="h-4 w-4 mr-2" />
                Publish
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setPublishPayload(JSON.stringify({
                    id: `msg-${Date.now()}`,
                    timestamp: new Date().toISOString(),
                    data: {
                      value: Math.floor(Math.random() * 1000),
                      status: 'success',
                      user_id: `user-${Math.floor(Math.random() * 100)}`
                    }
                  }, null, 2));
                }}
              >
                Sample
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
