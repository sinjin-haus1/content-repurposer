'use client';

import { Container, Typography, Box } from '@mui/material';
import ContentInput from './components/ContentInput';

export default function Home() {
  const handleContentSubmit = (content: string, type: string) => {
    console.log('Content received:', type, content.substring(0, 100));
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
    </Container>
  );
}
