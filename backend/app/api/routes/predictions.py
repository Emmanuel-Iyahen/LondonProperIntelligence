from fastapi import APIRouter, Depends, HTTPException, status
from typing import Dict, Any
from app.schemas.property_schemas import PropertyCreate, PredictionResponse
from app.services.prediction_service import prediction_service
from app.utils.logging import log

router = APIRouter()

@router.post("/predict", response_model=PredictionResponse)
async def predict_property_price(property_data: PropertyCreate):
    """
    Predict property price for a given property
    """
    try:
        log.info(f"Received prediction request for {property_data.postcode}")
        
        # Convert Pydantic model to dict
        property_dict = property_data.model_dump()
        
        # Get prediction
        prediction = await prediction_service.predict_property_price(property_dict)
        
        log.info(f"Prediction completed for {property_data.postcode}: £{prediction['predicted_price']:,.0f}")
        
        return PredictionResponse(**prediction)
        
    except Exception as e:
        log.error(f"Prediction API error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error generating property prediction"
        )

@router.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "prediction-api",
        "version": "1.0.0"
    }