from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, Text, JSON
from sqlalchemy.sql import func
from app.models.database import Base

class Property(Base):
    __tablename__ = "properties"
    
    id = Column(Integer, primary_key=True, index=True)
    postcode = Column(String(10), index=True, nullable=False)
    property_type = Column(String(50), nullable=False)
    bedrooms = Column(Integer, nullable=False)
    bathrooms = Column(Integer)
    square_feet = Column(Integer)
    has_garden = Column(Boolean, default=False)
    latitude = Column(Float)
    longitude = Column(Float)
    predicted_price = Column(Float)
    actual_price = Column(Float)
    confidence_interval = Column(Float)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

class AreaInsight(Base):
    __tablename__ = "area_insights"
    
    id = Column(Integer, primary_key=True, index=True)
    postcode_district = Column(String(5), index=True, nullable=False)
    area_name = Column(String(100))
    avg_price = Column(Float)
    price_per_sqft = Column(Float)
    annual_growth = Column(Float)
    transport_score = Column(Float)
    school_score = Column(Float)
    greenspace_index = Column(Float)
    investment_potential = Column(Float)
    insights_data = Column(JSON)  # Store SHAP values, trends, etc.
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class SavedSearch(Base):
    __tablename__ = "saved_searches"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    search_name = Column(String(100))
    search_criteria = Column(JSON)  # Store filters, postcodes, etc.
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(100))
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())