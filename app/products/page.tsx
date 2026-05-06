'use client';
import React, { useEffect, useState } from 'react';
import { 
  Container, Grid, Card, CardContent, CardMedia, 
  Typography, Pagination, TextField, Box, Rating 
} from '@mui/material';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const limit = 8;

  useEffect(() => {
    const skip = (page - 1) * limit;
    const url = search 
      ? `https://dummyjson.com/products/search?q=${search}`
      : `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

    fetch(url)
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, [page, search]);

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom color="primary">Products Inventory</Typography>
      
      <TextField 
        fullWidth label="Search Products..." sx={{ mb: 4 }}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }} 
      />

      <Grid container spacing={3}>
        {products.map((item: any) => (
          <Grid item key={item.id} xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia component="img" height="160" image={item.thumbnail} alt={item.title} />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="subtitle1" fontWeight="bold" noWrap>{item.title}</Typography>
                <Typography color="secondary" variant="h6">${item.price}</Typography>
                <Rating value={item.rating} precision={0.5} size="small" readOnly />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Pagination 
        count={10} page={page} color="primary"
        onChange={(_, v) => setPage(v)} 
        sx={{ mt: 4, display: 'flex', justifyContent: 'center' }} 
      />
    </Container>
  );
}