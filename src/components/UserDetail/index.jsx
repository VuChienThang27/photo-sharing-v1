import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import fetchModel from '../../lib/fetchModelData';
import { Link } from 'react-router-dom';

function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Gọi API giả lập
    fetchModel(`/user/${userId}`)
      .then((response) => {
        setUser(response.data);
      })
      .catch((err) => console.error(err));
  }, [userId]);

  if (!user) return <div>Đang tải dữ liệu người dùng...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>{user.first_name} {user.last_name}</h2>
      <p><strong>Nghề nghiệp:</strong> {user.occupation}</p>
      <p><strong>Địa chỉ:</strong> {user.location}</p>
      <p><strong>Mô tả:</strong> {user.description}</p>
      {/* Thêm link dẫn đến ảnh của user này */}
      <Link to={`/photos/${userId}`}>Xem ảnh của {user.first_name}</Link>
    </div>
  );
}

export default UserDetail; // DÒNG QUAN TRỌNG NHẤT ĐỂ HẾT LỖI