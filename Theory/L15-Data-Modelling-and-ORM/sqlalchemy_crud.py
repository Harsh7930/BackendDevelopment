from sqlalchemy import String, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column

class Base(DeclarativeBase): pass
class Student(Base):
    __tablename__ = 'students'
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100))
    email: Mapped[str] = mapped_column(String(120), unique=True)

engine = create_engine('sqlite:///lecture15_students.db')
Base.metadata.create_all(engine)
with Session(engine) as session:
    if not session.scalar(select(Student).where(Student.email == 'harsh@example.com')):
        session.add(Student(name='Harsh Verma', email='harsh@example.com'))
        session.commit()
    for student in session.scalars(select(Student)):
        print(student.id, student.name, student.email)
