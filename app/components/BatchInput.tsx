'use client';

import { useState } from 'react';
import { Container, Typography, Box, TextField, Button, List, ListItem, ListItemText, IconButton, Paper } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

interface BatchInputProps {
  onProcessBatch: (urls: string[]) => void;
  processing: boolean;
}

export default function BatchInput({ onProcessBatch, processing }: BatchInputProps) {
  const [urls, setUrls] = useState<string[]>(['']);

  const handleAdd = () => {
    setUrls([...urls, '']);
  };

  const handleRemove = (index: number) => {
    setUrls(urls.filter((_, i) => i !== index));
  };

  const handleChange = (index: number, value: string) => {
    const newUrls = [...urls];
    newUrls[index] = value;
    setUrls(newUrls);
  };

  const handleSubmit = () => {
    const validUrls = urls.filter(u => u.trim());
    if (validUrls.length > 0) {
      onProcessBatch(validUrls);
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Batch Process URLs
      </Typography>
      
      <List>
        {urls.map((url, index) => (
          <ListItem
            key={index}
            secondaryAction={
              urls.length > 1 && (
                <IconButton edge="end" onClick={() => handleRemove(index)}>
                  <DeleteIcon />
                </IconButton>
              )
            }
          >
            <TextField
              fullWidth
              size="small"
              placeholder="https://example.com/article"
              value={url}
              onChange={(e) => handleChange(index, e.target.value)}
            />
          </ListItem>
        ))}
      </List>

      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button startIcon={<AddIcon />} onClick={handleAdd}>
          Add URL
        </Button>
        <Button 
          variant="contained" 
          onClick={handleSubmit}
          disabled={processing || urls.filter(u => u.trim()).length === 0}
        >
          Process All
        </Button>
      </Box>
    </Paper>
  );
}
