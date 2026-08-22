from fastapi import FastAPI, Depends
from pydantic import BaseModel
from app.schemas.prediction import Customer
from app.models import Base,Prediction
from app.database import engine,get_db
from sqlalchemy.orm import Session
from app.models import User
from app.schemas.auth import UserCreate,UserLogin
from app.security import hash_password,verify_password,create_access_token
from fastapi import HTTPException, status
from app.dependencies import get_current_user
from fastapi.security import OAuth2PasswordRequestForm
from fastapi.middleware.cors import CORSMiddleware
import pickle
import pandas as pd

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


Base.metadata.create_all(bind=engine)

with open("app/models/churn_model.pkl", "rb") as f:
    model = pickle.load(f)
    
    
    


@app.post("/predict")
def predict(customer:Customer,db:Session=Depends(get_db),current_user: User = Depends(get_current_user)):
    data = pd.DataFrame([customer.model_dump()])
    prediction = model.predict(data)[0]
    decision_score = model.decision_function(data)[0]
    
    db_prediction = Prediction(
        user_id=current_user.id,
        customer_id=customer.customerID,
        prediction=str(prediction),
        probability=float(decision_score)
    )
    
    db.add(db_prediction)
    db.commit()
    db.refresh(db_prediction)
    
    return{
        "id": db_prediction.id,
        "prediction": str(prediction),
        "decision_score": round(float(decision_score), 4),
    }
    
    
    
    
    
@app.post("/register")
def register(user:UserCreate,db:Session = Depends(get_db)):
    
    existing_user = db.query(User).filter(
        (User.email == user.email) | (User.username == user.username)
    ).first()
    
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,detail="username or email already registered"
        )
    
    hashed_password = hash_password(user.password)
    
    new_user = User(
        username = user.username,
        email = user.email,
        hashed_password=hashed_password
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return {
        "id":new_user.id,
        "username":new_user.username,
        "email":new_user.email
    }


@app.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends(),db: Session = Depends(get_db)):
    db_user = db.query(User).filter(
        User.username == form_data.username
    ).first()

    if not db_user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    if not verify_password(
        form_data.password,
        db_user.hashed_password
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        data={"sub": str(db_user.id)}
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }
    
    
    
    
@app.get("/predictions/me")
def get_my_predictions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    predictions = db.query(Prediction).filter(
        Prediction.user_id == current_user.id
    ).all()

    return predictions
