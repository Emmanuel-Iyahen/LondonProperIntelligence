from fastapi import APIRouter, HTTPException, status
from typing import List, Optional, Dict
from app.schemas.property_schemas import AreaInsightResponse
from app.services.geospatial_service import geospatial_service
from app.utils.logging import log
from app.utils.cache import cache

router = APIRouter()

@router.get("/areas/{postcode}/insights", response_model=AreaInsightResponse)
async def get_area_insights(postcode: str):
    """
    Get insights and metrics for a specific area/postcode
    """
    try:
        # Check cache first
        cache_key = f"area_insights:{postcode}"
        cached_insights = cache.get(cache_key)
        
        if cached_insights:
            log.info(f"Returning cached insights for {postcode}")
            return AreaInsightResponse(**cached_insights)
        
        log.info(f"Generating area insights for {postcode}")
        
        # Get geospatial data
        distances = await geospatial_service.calculate_distances(postcode)
        area_metrics = await geospatial_service.get_area_metrics(postcode)
        
        # Generate area insights (mock implementation)
        insights = await _generate_area_insights(postcode, distances, area_metrics)
        
        # Cache for 1 hour
        cache.set(cache_key, insights.model_dump(), expire=3600)
        
        return insights
        
    except Exception as e:
        log.error(f"Area insights error for {postcode}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error generating area insights"
        )

@router.get("/areas/explore")
async def explore_areas(
    lat: Optional[float] = None,
    lng: Optional[float] = None,
    radius_km: float = 2.0
):
    """
    Explore areas around a location
    """
    try:
        # Mock implementation - in production, this would query the database
        # for areas within the radius and return aggregated insights
        
        sample_areas = [
            {
                'id': 1,
                'postcode_district': 'SW1A',
                'area_name': 'Westminster',
                'avg_price': 850000,
                'price_per_sqft': 1100,
                'annual_growth': 8.2,
                'transport_score': 95.0,
                'school_score': 90.0,
                'greenspace_index': 70.0,
                'investment_potential': 0.82
            },
            {
                'id': 2,
                'postcode_district': 'E1',
                'area_name': 'Shoreditch',
                'avg_price': 650000,
                'price_per_sqft': 950,
                'annual_growth': 12.5,
                'transport_score': 92.0,
                'school_score': 85.0,
                'greenspace_index': 60.0,
                'investment_potential': 0.91
            }
        ]
        
        return {
            "center": {"lat": lat or 51.5074, "lng": lng or -0.1278},
            "radius_km": radius_km,
            "areas": sample_areas
        }
        
    except Exception as e:
        log.error(f"Explore areas error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error exploring areas"
        )

async def _generate_area_insights(postcode: str, distances: Dict, metrics: Dict) -> AreaInsightResponse:
    """Generate area insights from geospatial data and metrics"""
    
    # Calculate investment potential (mock algorithm)
    transport_weight = 0.3
    schools_weight = 0.25
    growth_weight = 0.25
    greenspace_weight = 0.2
    
    investment_potential = (
        (metrics.get('transport_score', 75) / 100) * transport_weight +
        (metrics.get('school_score', 75) / 100) * schools_weight +
        (min(15, 12) / 15) * growth_weight +  # Mock growth
        (metrics.get('greenspace', 65) / 100) * greenspace_weight
    )
    
    # Mock area name mapping
    area_names = {
        'SW1A': 'Westminster',
        'E1': 'Shoreditch',
        'N1': 'Islington',
        'SE10': 'Greenwich'
    }
    
    postcode_district = postcode.split(' ')[0]
    
    return AreaInsightResponse(
        id=1,  # Mock ID
        postcode_district=postcode_district,
        area_name=area_names.get(postcode_district, f"Area {postcode_district}"),
        avg_price=650000,  # Mock data
        price_per_sqft=950,  # Mock data
        annual_growth=12.5,  # Mock data
        transport_score=distances.get('transport_score', 75.0),
        school_score=metrics.get('school_score', 75.0),
        greenspace_index=metrics.get('greenspace', 65.0),
        investment_potential=round(investment_potential, 2),
        insights_data={
            'distances': distances,
            'metrics': metrics,
            'analysis': "This area shows strong growth potential with good transport links."
        }
    )