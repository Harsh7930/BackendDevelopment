from fastapi import Depends, FastAPI, HTTPException, status
from pydantic import BaseModel, EmailStr
from sqlalchemy import String, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, sessionmaker

engine = create_engine('sqlite:///students.db', connect_args={'check_same_thread': False})
SessionLocal = sessionmaker(bind=engine)
class Base(DeclarativeBase): pass
class Student(Base):
    __tablename__ = 'students'; id: Mapped[int] = mapped_column(primary_key=True); name: Mapped[str] = mapped_column(String(100)); email: Mapped[str] = mapped_column(String(120), unique=True); course: Mapped[str] = mapped_column(String(100))
Base.metadata.create_all(engine)
class StudentInput(BaseModel): name: str; email: EmailStr; course: str
class StudentOutput(StudentInput): id: int
app = FastAPI(title='Student Management API')
def get_db():
    with SessionLocal() as db: yield db
@app.post('/students', response_model=StudentOutput, status_code=status.HTTP_201_CREATED)
def create_student(payload: StudentInput, db: Session = Depends(get_db)):
    if db.scalar(select(Student).where(Student.email == payload.email)): raise HTTPException(409, 'Email already exists')
    student = Student(**payload.model_dump()); db.add(student); db.commit(); db.refresh(student); return student
@app.get('/students', response_model=list[StudentOutput])
def list_students(db: Session = Depends(get_db)): return list(db.scalars(select(Student).order_by(Student.id)))
@app.get('/students/{student_id}', response_model=StudentOutput)
def get_student(student_id: int, db: Session = Depends(get_db)):
    student = db.get(Student, student_id)
    if not student: raise HTTPException(404, 'Student not found')
    return student
@app.put('/students/{student_id}', response_model=StudentOutput)
def update_student(student_id: int, payload: StudentInput, db: Session = Depends(get_db)):
    student = db.get(Student, student_id)
    if not student: raise HTTPException(404, 'Student not found')
    for key, value in payload.model_dump().items(): setattr(student, key, value)
    db.commit(); db.refresh(student); return student
@app.delete('/students/{student_id}', status_code=status.HTTP_204_NO_CONTENT)
def delete_student(student_id: int, db: Session = Depends(get_db)):
    student = db.get(Student, student_id)
    if not student: raise HTTPException(404, 'Student not found')
    db.delete(student); db.commit()
