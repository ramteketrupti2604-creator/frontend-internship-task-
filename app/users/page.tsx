'use client';
import React, { useEffect, useState } from 'react';
import { 
  Container, Table, TableBody, TableCell, TableHead, 
  TableRow, Paper, Typography, Pagination, TextField, 
  Box, CircularProgress, Alert 
} from '@mui/material';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const limit = 10;

  useEffect(() => {
    const fetchUsersData = async () => {
      setLoading(true);
      setError('');
      try {
        const skip = (page - 1) * limit;
        const url = search 
          ? `https://dummyjson.com/users/search?q=${search}`
          : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;

        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch data');
        const data = await res.json();
        setUsers(data.users);
      } catch (err) {
        setError('डेटा लोड करने में समस्या आई है।');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchUsersData, 500);
    return () => clearTimeout(timeoutId);
  }, [page, search]);

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
        User Management
      </Typography>

      <TextField 
        fullWidth label="Search Users..." 
        variant="outlined" sx={{ mb: 3 }} 
        value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }} 
      />

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Paper elevation={3}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}><CircularProgress /></Box>
        ) : (
          <Table>
            <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Gender</TableCell>
                <TableCell>Company</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user: any) => (
                <TableRow key={user.id} hover>
                  <TableCell>{user.firstName} {user.lastName}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.gender}</TableCell>
                  <TableCell>{user.company?.name || 'N/A'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>

      {!search && (
        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
          <Pagination count={10} page={page} color="primary" onChange={(_, v) => setPage(v)} />
        </Box>
      )}
    </Container>
  );
}