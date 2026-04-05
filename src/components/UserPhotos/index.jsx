import React from 'react';
import { Typography, Card, CardHeader, CardMedia, CardContent, Divider } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import models from '../../modelData/models';
import './styles.css';

function UserPhotos() {
  const { userId } = useParams();
  const photos = models.photoOfUserModel(userId); // Lấy danh sách ảnh [cite: 60]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {photos.map((photo) => (
        <Card key={photo._id}>
          <CardHeader title={`Ngày đăng: ${new Date(photo.date_time).toLocaleString()}`} />
          <CardMedia
            component="img"
            image={`/images/${photo.file_name}`}
            alt="User post"
          />
          <CardContent>
            <Typography variant="h6">Bình luận:</Typography>
            {photo.comments ? (
              photo.comments.map((c) => (
                <div key={c._id} style={{ marginBottom: '10px', borderLeft: '3px solid #eee', paddingLeft: '10px' }}>
                  <Typography variant="caption" color="primary">
                    <Link to={`/users/${c.user._id}`}>
                      {c.user.first_name} {c.user.last_name}
                    </Link>
                  </Typography>
                  <Typography variant="caption" display="block" color="textSecondary">
                    {new Date(c.date_time).toLocaleString()}
                  </Typography>
                  <Typography variant="body2">{c.comment}</Typography>
                </div>
              ))
            ) : (
              <Typography variant="body2">Chưa có bình luận nào.</Typography>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserPhotos;


