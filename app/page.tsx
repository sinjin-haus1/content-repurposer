'use client';

import { useState } from 'react';
import { Container, Typography, Box, Button, CircularProgress, Tab, Tabs } from '@mui/material';
import ContentInput from './components/ContentInput';
import BatchInput from './components/BatchInput';
import PostDisplay from './components/PostDisplay';

interface PlatformPosts {
  twitter?: { post: string; hashtags?: string[] };
  linkedin?: { post: string; hashtags?: string[] };
  instagram?: { post: string; hashtags?: string[] };
}

interface BatchResult {
  url: string;
  success: boolean;
  content?: string;
  error?: string;
}

export default function Home() {
  const [tab, setTab] = useState(0);
  const [content, setContent] = useState('');
  const [posts, setPosts] = useState<PlatformPosts | null>(null);
  const [loading, setLoading] = useState(false);
  const [batchResults, setBatchResults] = useState<BatchResult[]>([]);

  const handleContentSubmit = async (inputContent: string, type: string) => {
    setContent(inputContent);
    setPosts(null);
    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          content: inputContent,
          platforms: ['twitter', 'linkedin', 'instagram']
        }),
      });
      const data = await response.json();
      if (data.posts) {
        setPosts(data.posts);
      }
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBatchProcess = async (urls: string[]) => {
    setLoading(true);
    setBatchResults([]);
    try {
      const response = await fetch('/api/batch-scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urls }),
      });
      const data = await response.json();
      if (data.results) {
        setBatchResults(data.results);
      }
    } catch (error) {
      console.error('Batch processing failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = async () => {
    if (!content) return;
    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          content,
          platforms: ['twitter', 'linkedin', 'instagram']
        }),
      });
      const data = await response.json();
      if (data.posts) {
        setPosts(data.posts);
      }
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Content Repurposer
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Transform long-form content into platform-specific social media posts
        </Typography>
      </Box>

      <Tabs value={tab} onChange={(_, v) => setTab(v)} centered sx={{ mb: 3 }}>
        <Tab label="Single Content" />
        <Tab label="Batch URLs" />
      </Tabs>

      {tab === 0 && (
        <ContentInput onContentSubmit={handleContentSubmit} />
      )}

      {tab === 1 && (
        <BatchInput onProcessBatch={handleBatchProcess} processing={loading} />
      )}

      {batchResults.length > 0 && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6">Batch Results</Typography>
          {batchResults.map((result, i) => (
            <Typography key={i} color={result.success ? 'success' : 'error'}>
              {result.url}: {result.success ? '✓' : result.error}
            </Typography>
          ))}
        </Box>
      )}

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {posts && (
        <>
          <PostDisplay posts={posts} />
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
            <Button variant="outlined" onClick={handleRegenerate}>
              Regenerate Posts
            </Button>
          </Box>
        </>
      )}
    </Container>
  );
}
