import React from 'react';
import { Box, Typography, CircularProgress } from '@material-ui/core';

const Loading = () => {
  return (
    <Box 
      className="loading" 
      display="flex" 
      flexDirection="column" 
      alignItems="center" 
      justifyContent="center" 
      minHeight="50vh"
    >
      <CircularProgress sx={{ mb: 2 }} />
      <Typography variant="h5">Loading...</Typography>
    </Box>
  );
};

export default Loading;