import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ControlledLoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8082/api/login', {
        email,
        password,
      });
      setMessage(response.data);
      if (response.data === 'Đăng nhập thành công!') {
        navigate('/home');
      }
    } catch (error) {
      setMessage(error.response?.data || 'Lỗi đăng nhập!');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Nhập email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Nhập mật khẩu"
      />
      <button type="submit">Đăng Nhập</button>
      {message && <div>{message}</div>}
    </form>
  );
};

export default ControlledLoginForm;