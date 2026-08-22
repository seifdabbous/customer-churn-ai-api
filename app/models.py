from sqlalchemy.orm import DeclarativeBase,Mapped,mapped_column
from sqlalchemy import Integer,Float, String,ForeignKey






class Base(DeclarativeBase):
    pass



class Prediction(Base):
    __tablename__ = "Prediction"
    
    id:Mapped[int] = mapped_column(Integer,primary_key=True)
    user_id:Mapped[int] = mapped_column(ForeignKey("users.id"),nullable=False)
    customer_id:Mapped[str] = mapped_column(String)
    prediction:Mapped[str] = mapped_column(String)
    probability:Mapped[float] = mapped_column(Float)
    
    
    
class User(Base):
    __tablename__ = "users"
    
    id: Mapped[int] = mapped_column(Integer,primary_key=True)
    username:Mapped[str] =mapped_column(String,unique=True,nullable=False)
    email:Mapped[str] = mapped_column(String,unique=True,nullable=False)
    hashed_password:Mapped[str] =mapped_column(String,nullable=False,)