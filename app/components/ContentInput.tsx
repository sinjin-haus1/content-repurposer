'use client';

import { useState } from 'react';
import { Container, Typography, TextField, Button, Box, Paper, Tab, Tabs } from '@mui/material';
import LinkIcon from '@mui/icons-material/Link';
import TextFieldsIcon from '@mui/icons-material/TextFields';

interface ContentInputProps {
  onContentSubmit: (content: string, type: 'url' | 'text') => void;
}

export default function ContentInput({ onContentSubmit }: ContentInputProps) {
  const [tab, setTab] = useState(0);
  const [url, setUrl] = useState('');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (tab === 0) {
        // URL input - fetch content
        const response = await fetch('/api/scrape', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url }),
        });
        const data = await response.json();
        onContentSubmit(data.content || data.error || 'Failed to fetch content', 'url');
      } else {
        onContentSubmit(text, 'text');
      }
    } catch (error) {
      onContentSubmit('Error fetching content', 'text');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Input Content
      </Typography>
      
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
        <Tab icon={<LinkIcon />} label="URL" iconPosition="start" />
        <Tab icon={<TextFieldsIcon />} label="Text" iconPosition="start" />
      </Tabs>

      {tab === 0 ? (
        <TextField
          fullWidth
          label="Enter URL"
          placeholder="https://example.com/article"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          variant="outlined"
          sx={{ mb: 2 }}
        />
      ) : (
        <TextField
          fullWidth
          label="Enter text content"
          placeholder="Paste your article or content here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          multiline
          rows={6}
          variant="outlined"
          sx={{ mb: 2 }}
        />
      )}

      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button 
          variant="contained" 
          onClick={handleSubmit}
          disabled={loading || (tab === 0 ? !url : !text)}
        >
          {loading ? 'Processing...' : 'Process Content'}
        </Button>
      </Box>
    </Paper>
  );
}
