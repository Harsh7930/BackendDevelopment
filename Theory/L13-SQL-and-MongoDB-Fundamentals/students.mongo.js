use backend_lecture_13;
db.students.drop();
db.students.insertMany([
  { name: 'Harsh Verma', branch: 'CSE', admissionDate: ISODate('2024-01-15') },
  { name: 'Riya Sharma', branch: 'CSE', admissionDate: ISODate('2023-12-10') },
  { name: 'Aman Gupta', branch: 'ECE', admissionDate: ISODate('2024-02-01') }
]);
db.students.find({ branch: 'CSE' });
db.students.updateOne({ name: 'Aman Gupta' }, { $set: { branch: 'CSE-AI' } });
db.students.deleteOne({ name: 'Riya Sharma' });
db.students.find();
