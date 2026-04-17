const db = require('../models/db');
const tutor = require('../models/tutor');

exports.getAssignedClasses = async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT id, class_name, subject FROM classes WHERE tutor_id = ?',
      [req.user.id]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getStudentsInClass = async (req, res) => {
  try {
    const classId = req.params.classId;
    const [rows] = await db.execute(
      'SELECT id, name, email FROM students WHERE class_id = ?',
      [classId]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getClassAttendance = async (req, res) => {
  try {
    const classId = req.params.classId;
    const [rows] = await db.execute(`
      SELECT s.name, a.date, a.status
      FROM attendance a
      JOIN students s ON a.student_id = s.id
      WHERE s.class_id = ?
    `, [classId]);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getClassPerformance = async (req, res) => {
  try {
    const classId = req.params.classId;
    const [rows] = await db.execute(`
      SELECT s.name, p.subject, p.marks, p.grade
      FROM performance p
      JOIN students s ON p.student_id = s.id
      WHERE s.class_id = ?
    `, [classId]);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.giveFeedback = async (req, res) => {
  try {
    const { studentId, feedback } = req.body;
    await db.execute(
      'INSERT INTO feedback (student_id, tutor_id, feedback) VALUES (?, ?, ?)',
      [studentId, req.user.id, feedback]
    );
    res.json({ message: 'Feedback sent successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.sendAnnouncement = async (req, res) => {
  try {
    const { classId, announcement } = req.body;
    await db.execute(
      'INSERT INTO announcements (class_id, tutor_id, announcement) VALUES (?, ?, ?)',
      [classId, req.user.id, announcement]
    );
    res.json({ message: 'Announcement sent successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAllTutorsBySubjects = async (req, res) => {
  try {
    const [rows] = await tutor.getAllTutorsBySubjects();
    res.json(rows);
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getTutorInformation = async (req, res) => {
  try {
    const { tutor_id } = req.params;
    const [rows] = await tutor.getTutorInformation(tutor_id);
    res.status(200).json(rows);
  } catch (error) {
    console.error('Error getting tutor information:', error);
    res.status(500).json({ error: 'Failed to get tutor information' });
  }
};

exports.createSubjectForTutors = async (req, res) => {
  try {
    const { tutor_id, subject_name, experience, description } = req.body;
    await tutor.createTutorForSubject(tutor_id, subject_name, experience, description);
    res.status(201).json({ message: 'Subject assigned successfully.' });
  } catch (error) {
    console.error('Error assigning subject:', error);
    res.status(500).json({ error: 'Failed to assign subject' });
  }
};
