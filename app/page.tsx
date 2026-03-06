'use client';

import { useState } from 'react';
import { Container, Typography, Box, Button, CircularProgress } from '@mui/material';
import ContentInput from './components/ContentInput';
import PostDisplay from './components/PostDisplay';

interface PlatformPosts {
  twitter?: string;
  linkedin?: string;
  instagram?: string;
}

export default function Home() {
  const [content, setContent] = useState('');
  const [posts, setPosts] = useState<PlatformPosts | null>(null);
  const [loading, setLoading] = useState(false);

  const handleContentSubmit = async (inputContent: string, type: string) => {
    setContent(inputContent);
    setPosts(null);
    
    // Auto-generate posts after content is received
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

      <ContentInput onContentSubmit={handleContentSubmit} />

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
