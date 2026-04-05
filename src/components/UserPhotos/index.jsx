import React, { useState, useEffect } from 'react';
import { Typography, Card, CardHeader, CardMedia, CardContent, CircularProgress, Box } from '@mui/material';
import { useParams } from 'react-router-dom';
import fetchModel from '../../lib/fetchModelData';
import { Link } from 'react-router-dom';

function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchModel(`/photosOfUser/${userId}`)
      .then((response) => {
        setPhotos(response.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [userId]);

  // Điểm cộng: Hiệu ứng Loading xoay tròn giữa màn hình
  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  // Điểm cộng: Xử lý trường hợp không có ảnh
  if (photos.length === 0) {
    return <Typography sx={{ p: 2 }}>Người dùng này chưa đăng ảnh nào.</Typography>;
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 2 }}>
      {photos.map((p) => (
        <Card key={p._id} elevation={3}>
          {/* Điểm cộng: Định dạng ngày tháng kiểu Việt Nam */}
          <CardHeader title={`Đăng lúc: ${new Date(p.date_time).toLocaleString('vi-VN')}`} />
          <CardMedia component="img" image={`/images/${p.file_name}`} alt="Post" />
          <CardContent>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>Bình luận:</Typography>
            {p.comments ? p.comments.map((c) => (
              <Box key={c._id} sx={{ mb: 1, pl: 2, borderLeft: '2px solid #1976d2' }}>
                <Typography variant="body2">
                  <Link to={`/users/${c.user._id}`} style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 'bold' }}>
                    {c.user.first_name} {c.user.last_name}
                  </Link>
                  {` - ${new Date(c.date_time).toLocaleDateString('vi-VN')}`}
                </Typography>
                <Typography variant="body2">{c.comment}</Typography>
              </Box>
            )) : <Typography variant="caption">Chưa có bình luận.</Typography>}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default UserPhotos;

