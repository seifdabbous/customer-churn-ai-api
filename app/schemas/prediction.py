from pydantic import BaseModel,ConfigDict,Field
from datetime import datetime



class Customer(BaseModel):
    customerID: str = Field(min_length=1,max_length=50)
    gender: str = Field(min_length=3,max_length=10)
    SeniorCitizen: int = Field(ge=0, le=1)
    Partner: str = Field(min_length=1,max_length=10)
    Dependents: str = Field(min_length=1,max_length=10)
    tenure: int = Field(ge=0, le=100)
    PhoneService: str=Field(min_length=1,max_length=100)
    MultipleLines: str=Field(min_length=1,max_length=100)
    InternetService: str=Field(min_length=1,max_length=100)
    OnlineSecurity: str=Field(min_length=1,max_length=100)
    OnlineBackup: str=Field(min_length=1,max_length=100)
    DeviceProtection: str =Field(min_length=1,max_length=100)
    TechSupport: str =Field(min_length=1,max_length=100)
    StreamingTV: str =Field(min_length=1,max_length=100)
    StreamingMovies: str =Field(min_length=1,max_length=100)
    Contract: str =Field(min_length=1,max_length=100)
    PaperlessBilling: str =Field(min_length=1,max_length=100)
    PaymentMethod: str =Field(min_length=1,max_length=100)
    MonthlyCharges: float = Field(ge=0)
    TotalCharges: float = Field(ge=0)
