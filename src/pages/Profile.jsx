import React from 'react';

function Profile() {
  const user = {
    name: 'จิรวัฒน์ นิยมพงษ์',
    studentId: 'STU69001',
    email: 'jirawat.n@student.ac.th',
    status: 'นักศึกษา (สาขาเทคโนโลยีสารสนเทศ)',
  };

  return (
    <div className="p-4 bg-white border rounded shadow-sm">
      <h2 className="fw-bold mb-4 text-dark border-bottom pb-2">👤 โปรไฟล์ผู้ใช้งาน</h2>
      <div className="row align-items-center mb-3">
        <div className="col-auto">
          <div className="bg-info text-white rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: '60px', height: '60px', fontSize: '1.5rem' }}>
            JW
          </div>
        </div>
        <div className="col">
          <h5 className="fw-bold mb-0">{user.name}</h5>
          <span className="badge bg-success mt-1">{user.status}</span>
        </div>
      </div>
      <div className="border-top pt-3">
        <p className="mb-2"><strong>รหัสนักศึกษา:</strong> {user.studentId}</p>
        <p className="mb-0"><strong>อีเมลติดต่อ:</strong> {user.email}</p>
      </div>
    </div>
  );
}

export default Profile;