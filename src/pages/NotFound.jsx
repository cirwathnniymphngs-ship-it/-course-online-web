import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="display-1 fw-bold text-danger">404</h1>
      <h3 className="fw-bold text-dark mt-2">ไม่พบหน้านี้</h3>
      <p className="text-muted">ขออภัย ไม่พบหน้าเว็บที่คุณกำลังเรียกใช้งานครับ</p>
      <Link to="/" className="btn btn-primary mt-2">กลับสู่หน้าแรก</Link>
    </div>
  );
}

export default NotFound;