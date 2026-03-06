'use client';

import { useState } from 'react';
import { Paper, Typography, Box, Chip, IconButton, TextField, Button } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';

interface PlatformPosts {
  twitter?: string;
  linkedin?: string;
  instagram?: string;
}

interface PostDisplayProps {
  posts: PlatformPosts;
}

const platformConfig = {
  twitter: { label: 'Twitter/X', color: '#000000', maxLength: 280 },
  linkedin: { label: 'LinkedIn', color: '#0077B5', maxLength: 3000 },
  instagram: { label: 'Instagram', color: '#E4405F', maxLength: 2200 },
};

export default function PostDisplay({ posts }: PostDisplayProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (platform: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(platform);
    setTimeout(() => setCopied(null), 2000);
  };

  if (!posts || Object.keys(posts).length === 0) {
    return null;
  }

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Generated Posts
      </Typography>

      {Object.entries(posts).map(([platform, text]) => {
        const config = platformConfig[platform as keyof typeof platformConfig];
        const isOverLimit = config && text.length > config.maxLength;
        
        return (
          <Box key={platform} sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Chip 
                label={config?.label || platform} 
                size="small" 
                sx={{ 
                  bgcolor: config?.color, 
                  color: 'white',
                  fontWeight: 'bold'
                }} 
              />
              <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                {text.length} chars {config && `/ ${config.maxLength}`}
              </Typography>
              {isOverLimit && (
                <Chip label="Over limit!" color="error" size="small" sx={{ ml: 1 }} />
              )}
            </Box>
            
            <TextField
              fullWidth
              multiline
              rows={4}
              value={text}
              variant="outlined"
              size="small"
              sx={{ mb: 1 }}
            />
            
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <IconButton 
                onClick={() => handleCopy(platform, text)}
                size="small"
                color={copied === platform ? 'success' : 'default'}
              >
                {copied === platform ? <CheckIcon /> : <ContentCopyIcon />}
              </IconButton>
            </Box>
          </Box>
        );
      })}
    </Paper>
  );
}
