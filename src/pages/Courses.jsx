import React from 'react';

function Courses() {
  const courseList = [
    { id: '21900-1002', title: 'โครงสร้างข้อมูลและอัลกอริทึมเบื้องต้น', category: 'วิชาชีพเลือก', hours: 3 },
    { id: '21901-2003', title: 'การพัฒนาเว็บแอปพลิเคชัน', category: 'วิชาชีพเฉพาะ', hours: 5 },
    { id: '21901-2008', title: 'การออกแบบส่วนติดต่อผู้ใช้', category: 'วิชาชีพเลือก', hours: 3 },
    { id: '21901-2010', title: 'การสร้างภาพเคลื่อนไหวเบื้องต้น', category: 'วิชาชีพเฉพาะ', hours: 5 },
    { id: '21901-2012', title: 'การพัฒนาเว็บไซต์ร่วมกันด้วยแพลตฟอร์ม', category: 'วิชาชีพเลือก', hours: 3 },
    { id: '20000-1402', title: 'คณิตศาสตร์อุตสาหกรรม', category: 'วิชาสามัญ', hours: 2 },
    { id: '20000-1222', title: 'ภาษาอังกฤษเพื่อการสื่อสารในชีวิตประจำวัน', category: 'วิชาสามัญ', hours: 2 },
  ];

  return (
    <div className="p-4 bg-white border rounded shadow-sm">
      <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
        <h2 className="fw-bold text-dark m-0">📚 รายวิชาตามหลักสูตร</h2>
        <span className="badge bg-primary fs-6">ภาคเรียนที่ 1/2569</span>
      </div>
      
      <div className="row row-cols-1 row-cols-md-2 g-3">
        {courseList.map(course => (
          <div className="col" key={course.id}>
            <div className="p-3 border rounded bg-light h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="text-muted small fw-bold">รหัส {course.id}</span>
                  <span className="badge bg-secondary p-2 small">{course.category}</span>
                </div>
                <h5 className="fw-bold text-dark mb-3">{course.title}</h5>
              </div>
              <div className="border-top pt-2 d-flex justify-content-between align-items-center">
                <span className="text-muted small">จำนวน: {course.hours} หน่วยกิต/ชั่วโมง</span>
                <button className="btn btn-primary btn-sm px-3">ดูรายละเอียด</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;