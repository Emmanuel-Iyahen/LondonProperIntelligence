from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime

class PropertyBase(BaseModel):
    postcode: str = Field(..., example="SW1A 1AA")
    property_type: str = Field(..., example="flat")
    bedrooms: int = Field(..., ge=1, le=10, example=2)
    bathrooms: Optional[int] = Field(None, ge=1, le=10, example=2)
    square_feet: Optional[int] = Field(None, ge=100, example=750)
    has_garden: Optional[bool] = Field(False, example=True)

class PropertyCreate(PropertyBase):
    pass

class PropertyPrediction(PropertyBase):
    predicted_price: float = Field(..., example=650000.0)
    confidence_interval: float = Field(..., example=0.89)
    price_per_sqft: Optional[float] = Field(None, example=866.67)
    key_factors: List[Dict[str, Any]] = Field(default_factory=list)

class PropertyResponse(PropertyPrediction):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

class AreaInsightBase(BaseModel):
    postcode_district: str = Field(..., example="SW1A")
    area_name: Optional[str] = Field(None, example="Westminster")

class AreaInsightResponse(AreaInsightBase):
    id: int
    avg_price: Optional[float] = Field(None, example=850000.0)
    price_per_sqft: Optional[float] = Field(None, example=1100.0)
    annual_growth: Optional[float] = Field(None, example=8.2)
    transport_score: Optional[float] = Field(None, example=95.0)
    school_score: Optional[float] = Field(None, example=90.0)
    greenspace_index: Optional[float] = Field(None, example=75.0)
    investment_potential: Optional[float] = Field(None, example=0.82)
    insights_data: Optional[Dict[str, Any]] = Field(None)
    created_at: datetime
    
    class Config:
        from_attributes = True

class SHAPExplanation(BaseModel):
    feature: str
    impact: float
    value: Any
    description: str

class PredictionResponse(BaseModel):
    predicted_price: float
    confidence_interval: float
    price_per_sqft: float
    key_factors: List[SHAPExplanation]
    comparable_properties: List[Dict[str, Any]]
    area_insights: Optional[AreaInsightResponse] = None