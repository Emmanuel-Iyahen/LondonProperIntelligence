import re
from fastapi import HTTPException, status

def validate_postcode(postcode: str) -> bool:
    """
    Validate UK postcode format
    """
    postcode_regex = r"^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$"
    return bool(re.match(postcode_regex, postcode.upper()))

def validate_property_data(property_data: dict) -> None:
    """
    Validate property data before processing
    """
    if not validate_postcode(property_data.get('postcode', '')):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid postcode format"
        )
    
    if property_data.get('bedrooms', 0) < 1:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Number of bedrooms must be at least 1"
        )
    
    if property_data.get('square_feet', 0) < 100:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Square footage must be at least 100"
        )