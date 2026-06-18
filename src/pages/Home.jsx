import React from 'react';

function Home() {
  return (
    <div className="p-5 mb-4 bg-light rounded-3 text-center border shadow-sm">
      <h1 className="display-4 fw-bold text-primary">ยินดีต้อนรับสู่ CourseOnline</h1>
      <p className="fs-5 text-muted mt-3">
        ยกระดับทักษะด้านไอทีและการเขียนโปรแกรมของคุณไปกับคอร์สเรียนออนไลน์คุณภาพสูง
      </p>
      <div className="row g-4 mt-4 text-start">
        <div className="col-md-4">
          <div className="p-3 bg-white border rounded shadow-sm">
            <h5>🚀 เรียนรู้ได้รวดเร็ว</h5>
            <p className="text-muted small mb-0">เนื้อหากระชับ เน้นปฏิบัติจริง เข้าใจง่าย</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="p-3 bg-white border rounded shadow-sm">
            <h5>👨‍💻 ผู้เชี่ยวชาญสอนเอง</h5>
            <p className="text-muted small mb-0">เรียนรู้จากอาจารย์และนักพัฒนาที่มีประสบการณ์ตรง</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="p-3 bg-white border rounded shadow-sm">
            <h5>♾️ เข้าถึงได้ตลอดชีพ</h5>
            <p className="text-muted small mb-0">สมัครครั้งเดียว เรียนซ้ำเมื่อไหร่ก็ได้ ไม่มีหมดอายุ</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;