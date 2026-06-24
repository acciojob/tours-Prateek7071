import React from 'react';
import { Box, Typography, Container } from '@material-ui/core';
import Tour from './Tour';

const Tours = ({ tours, removeTour }) => {
  return (
    <Container maxWidth="md">
      <Box textAlign="center" my={4}>
        <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
          Our Tours
        </Typography>
        <Box sx={{ width: '100px', height: '4px', bgcolor: 'primary.main', mx: 'auto' }} />
      </Box>
      <Box>
        {tours.map((tour) => {
          return <Tour key={tour.id} {...tour} removeTour={removeTour} />;
        })}
      </Box>
    </Container>
  );
};

export default Tours;