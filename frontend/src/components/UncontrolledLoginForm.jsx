import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const UncontrolledLoginForm = () => {
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8082/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: emailRef.current.value,
          password: passwordRef.current.value,
        }),
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Lỗi đăng nhập!');
      }

      const data = await response.text();
      setMessage(data);
      if (data === 'Đăng nhập thành công!') {
        navigate('/home');
      }
    } catch (error) {
      setMessage(error.message || 'Lỗi đăng nhập!');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        ref={emailRef}
        placeholder="Nhập email"
      />
      <input
        type="password"
        ref={passwordRef}
        placeholder="Nhập mật khẩu"
      />
      <button type="submit">Đăng Nhập</button>
      {message && <div>{message}</div>}
    </form>
  );
};

export default UncontrolledLoginForm;