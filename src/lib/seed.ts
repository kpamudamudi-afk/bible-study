import db from './db';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

export function seedDatabase() {
  // Check if already seeded
  const existingAdmin = db.prepare("SELECT id FROM users WHERE email = 'admin@biblestudy.id'").get();
  if (existingAdmin) return;

  const adminId = uuidv4();
  const teacherId = uuidv4();
  const mentorId = uuidv4();

  // Create admin user
  db.prepare(`INSERT INTO users (id, email, password, name, role, verified, church, bio) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(
    adminId, 'admin@biblestudy.id', bcrypt.hashSync('admin123', 12), 'Administrator', 'ADMIN', 1, 'GBI Central', 'System administrator'
  );

  // Create teacher
  db.prepare(`INSERT INTO users (id, email, password, name, role, verified, church, bio) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(
    teacherId, 'pengajar@biblestudy.id', bcrypt.hashSync('pengajar123', 12), 'Pdt. Yohanes', 'PENGAJAR', 1, 'GBI Central', 'Pendeta & pengajar Alkitab berpengalaman 15 tahun'
  );

  // Create mentor
  db.prepare(`INSERT INTO users (id, email, password, name, role, verified, church, bio) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(
    mentorId, 'pembimbing@biblestudy.id', bcrypt.hashSync('pembimbing123', 12), 'Ibu Maria', 'PEMBIMBING', 1, 'GPIB Immanuel', 'Pembimbing kelompok kecil & konselor rohani'
  );

  // Create classes
  const classIds = [uuidv4(), uuidv4(), uuidv4(), uuidv4()];
  const classes = [
    { id: classIds[0], title: 'Dasar-Dasar Iman Kristen', description: 'Pendalaman doktrin dasar kekristenan untuk pemula', topic: 'Doktrin', level: 'Pemula', batch: 'Angkatan 1', schedule: 'Senin & Rabu, 19:00-21:00 WIB' },
    { id: classIds[1], title: 'Studi Kitab Kejadian', description: 'Mempelajari kitab Kejadian secara mendalam', topic: 'Kitab Alkitab', level: 'Menengah', batch: 'Angkatan 1', schedule: 'Selasa & Kamis, 19:00-21:00 WIB' },
    { id: classIds[2], title: 'Pemuridan Level 1', description: 'Program pemuridan untuk bertumbuh dalam Kristus', topic: 'Pemuridan', level: 'Pemula', batch: 'Angkatan 2', schedule: 'Sabtu, 09:00-12:00 WIB' },
    { id: classIds[3], title: 'Karakter Kristus dalam Kehidupan', description: 'Membangun karakter Kristen yang kuat', topic: 'Karakter Kristen', level: 'Lanjut', batch: 'Angkatan 1', schedule: 'Minggu, 14:00-16:00 WIB' },
  ];

  classes.forEach(c => {
    db.prepare(`INSERT INTO classes (id, title, description, topic, level, batch, schedule, teacherId, mentorId, isActive) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
      c.id, c.title, c.description, c.topic, c.level, c.batch, c.schedule, teacherId, mentorId, 1
    );
  });

  // Create content items
  const contentItems = [
    { title: 'Renungan Harian: Kasih yang Sempurna', type: 'renungan', content: 'Kasih itu sabar, kasih itu murah hati... (1 Korintus 13:4)', author: 'Pdt. Yohanes' },
    { title: 'Artikel: Memahami Pengampunan Ilahi', type: 'artikel', content: 'Pengampunan adalah inti dari Injil Kristus...', author: 'Ibu Maria' },
    { title: 'Video: Sejarah Gereja Mula-mula', type: 'video', mediaUrl: '#', author: 'Tim Bible Study' },
    { title: 'Audio: Doa & Penyembahan', type: 'audio', mediaUrl: '#', author: 'Tim Worship' },
    { title: 'Bacaan: Peta Perjalanan Paulus', type: 'bacaan', content: 'Rasul Paulus melakukan tiga perjalanan misi...', author: 'Pdt. Yohanes' },
  ];

  contentItems.forEach(item => {
    db.prepare(`INSERT INTO content_items (id, title, type, content, mediaUrl, author, isPublished) VALUES (?, ?, ?, ?, ?, ?, ?)`).run(
      uuidv4(), item.title, item.type, item.content || null, item.mediaUrl || null, item.author, 1
    );
  });

  // Create pages
  const pages = [
    { slug: 'beranda-hero', title: 'Hero Section', content: '<h1>Pendalaman Alkitab Online</h1><p>Bertumbuh dalam pengenalan akan Tuhan melalui studi Alkitab yang sistematis dan mendalam.</p>', section: 'beranda' },
    { slug: 'beranda-visi', title: 'Visi Pelayanan', content: '<h2>Visi Kami</h2><p>Membawa setiap orang percaya kepada pengenalan yang lebih dalam akan Firman Tuhan, sehingga mampu hidup sesuai kehendak-Nya dan menjadi berkat bagi sesama.</p>', section: 'beranda' },
    { slug: 'beranda-tujuan', title: 'Tujuan Pendalaman', content: '<h2>Tujuan</h2><ul><li>Memahami kebenaran Firman Tuhan</li><li>Membangun fondasi iman yang kokoh</li><li>Menghasilkan buah-buah rohani</li><li>Memperlengkapi untuk pelayanan</li></ul>', section: 'beranda' },
    { slug: 'program-overview', title: 'Program Overview', content: '<h2>Program Pendalaman</h2><p>Kami menyediakan berbagai program pendalaman Alkitab yang terstruktur dan didampingi oleh pengajar berpengalaman.</p>', section: 'program' },
  ];

  pages.forEach(p => {
    db.prepare(`INSERT INTO pages (id, slug, title, content, section, isPublished, orderNum) VALUES (?, ?, ?, ?, ?, ?, ?)`).run(
      uuidv4(), p.slug, p.title, p.content, p.section, 1, 0
    );
  });

  console.log('Database seeded successfully!');
}
