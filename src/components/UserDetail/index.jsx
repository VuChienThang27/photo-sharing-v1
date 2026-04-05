import React from 'react';
import { Typography, Button, Card, CardContent } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import models from '../../modelData/models';
import './styles.css';

function UserDetail() {
  const { userId } = useParams(); // Lấy ID từ URL [cite: 30]
  const user = models.userModel(userId); // Lấy data user [cite: 56]

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h4">{`${user.first_name} ${user.last_name}`}</Typography>
        <Typography variant="subtitle1" color="textSecondary">📍 {user.location}</Typography>
        <Typography variant="body1" style={{ marginTop: '10px' }}>💼 {user.occupation}</Typography>
        <Typography variant="body2" style={{ margin: '10px 0' }}>📝 {user.description}</Typography>
        
        <Button 
          variant="contained" 
          component={Link} 
          to={`/photos/${userId}`}
          style={{ marginTop: '20px' }}
        >
          Xem ảnh của {user.first_name}
        </Button>
      </CardContent>
    </Card>
  );
}

export default UserDetail;


