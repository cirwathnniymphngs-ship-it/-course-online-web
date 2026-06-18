import React from 'react';

function Instructors() {
    
  const instructors = [
    { id: 1, name: 'อาจารย์ เพียงศรัย', role: 'ผู้สอนวิชา โครงสร้างข้อมูลและอัลกอริทึมเบื้องต้น', room: 'ห้อง 144' },
    { id: 2, name: 'อาจารย์ ชานนท์', role: 'ผู้สอนวิชา การพัฒนาเว็บแอปพลิเคชัน / การพัฒนาเว็บไซต์ร่วมกันฯ', room: 'ห้อง 132 / 134' },
    { id: 3, name: 'อาจารย์ นภาพร', role: 'ผู้สอนวิชา การสร้างภาพเคลื่อนไหวเบื้องต้น', room: 'ห้อง 533' },
    { id: 4, name: 'อาจารย์ ณัฏฐรินทร์', role: 'ผู้สอนวิชา การออกแบบส่วนติดต่อผู้ใช้', room: 'ห้อง 132' },
    { id: 5, name: 'อาจารย์ พรพิมล', role: 'ผู้สอนวิชา คณิตศาสตร์อุตสาหกรรม', room: 'ห้อง 225' },
    { id: 6, name: 'อาจารย์ โอมาร์', role: 'ผู้สอนวิชา ภาษาอังกฤษเพื่อการสื่อสารฯ', room: 'ห้อง 244' },
    { id: 7, name: 'อาจารย์ ศิริรินทร์', role: 'ครูที่ปรึกษา / กิจกรรมเสริมสร้างจิติตอาสา', room: 'สนาม' }
  ];

  return (
    <div className="p-4 bg-white border rounded shadow-sm">
      <h2 className="fw-bold mb-4 text-dark border-bottom pb-2">🧑‍🏫 รายชื่ออาจารย์ผู้สอน</h2>
      
      <div className="row g-3">
        {instructors.map(teacher => (
          <div className="col-md-6 col-lg-4" key={teacher.id}>
            <div className="p-3 border rounded bg-light h-100 d-flex flex-column align-items-center text-center">
              <div className="bg-dark text-white rounded-circle d-flex align-items-center justify-content-center fw-bold mb-3 shadow-sm" style={{ width: '55px', height: '55px', fontSize: '1.2rem' }}>
                {teacher.name.replace('อาจารย์ ', '')[0]}
              </div>
              
              <h6 className="fw-bold text-dark mb-1">{teacher.name}</h6>
              <p className="text-muted small mb-2 flex-grow-1">{teacher.role}</p>
              
              <div className="w-100 bg-white border-top pt-2 mt-2">
                <span className="badge bg-info text-dark fw-semibold">📍 {teacher.room}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Instructors;