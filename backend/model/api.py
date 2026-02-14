from fastapi import FastAPI, File, UploadFile, HTTPException, Query
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, List
import io
from PIL import Image
import logging

try:
    from inference import AgeVerifier
except ImportError:
    import sys
    import os
    sys.path.append(os.path.dirname(__file__))
    from inference import AgeVerifier

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Age Verification API",
    description="AI-powered age verification service using facial recognition",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

verifier = None

class AgeVerificationResponse(BaseModel):
    age_group_index: int = Field(..., description="Age group index (0-5)")
    age_group_name: str = Field(..., description="Age group name")
    confidence: float = Field(..., description="Model confidence (0-1)")
    safety_applied: bool = Field(..., description="Whether safety mechanism was applied")
    permissions: dict = Field(..., description="Permission levels for this age group")
    all_probabilities: dict = Field(..., description="Probabilities for all age groups")


class AgeRequirementResponse(BaseModel):
    meets_requirement: bool = Field(..., description="Whether minimum age requirement is met")
    prediction: AgeVerificationResponse = Field(..., description="Detailed prediction")


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    device: str


@app.on_event("startup")
async def startup_event():
    global verifier
    try:
        model_path = "AgeClassification_best.pt"
        confidence_threshold = 0.7

        verifier = AgeVerifier(
            model_path=model_path,
            device='auto',
            confidence_threshold=confidence_threshold
        )
        logger.info(f"✓ Model loaded successfully on {verifier.device}")
    except Exception as e:
        logger.error(f"✗ Failed to load model: {str(e)}")
        raise


@app.get("/", response_model=dict)
async def root():
    return {
        "service": "Age Verification API",
        "version": "1.0.0",
        "endpoints": {
            "/health": "Health check",
            "/verify": "Verify age from uploaded image",
            "/verify-requirement": "Check if image meets minimum age requirement",
            "/docs": "API documentation"
        }
    }


@app.get("/health", response_model=HealthResponse)
async def health_check():
    return HealthResponse(
        status="healthy" if verifier is not None else "unhealthy",
        model_loaded=verifier is not None,
        device=str(verifier.device) if verifier is not None else "none"
    )


@app.post("/verify", response_model=AgeVerificationResponse)
async def verify_age(
    file: UploadFile = File(..., description="Image file to verify (JPEG, PNG)"),
    confidence_threshold: Optional[float] = Query(None, ge=0.0, le=1.0, description="Override confidence threshold")
):
    """
    Verify age from an uploaded image.

    Args:
        file: Image file (supports JPEG, PNG)
        confidence_threshold: Optional override for confidence threshold

    Returns:
        Age verification result with permissions
    """
    if verifier is None:
        raise HTTPException(status_code=503, detail="Model not loaded")

    try:
        contents = await file.read()

        if len(contents) > 10 * 1024 * 1024:
            raise HTTPException(status_code=400, detail="File size too large (max 10MB)")

        try:
            image = Image.open(io.BytesIO(contents))
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Invalid image file: {str(e)}")

        original_threshold = verifier.confidence_threshold
        if confidence_threshold is not None:
            verifier.confidence_threshold = confidence_threshold
        result = verifier.predict(image)

        verifier.confidence_threshold = original_threshold

        logger.info(f"Age verification: {result['age_group_name']} (confidence: {result['confidence']:.2f})")

        return AgeVerificationResponse(**result)

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error during age verification: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@app.post("/verify-requirement", response_model=AgeRequirementResponse)
async def verify_age_requirement(
    file: UploadFile = File(..., description="Image file to verify"),
    min_age: int = Query(..., ge=0, le=100, description="Minimum age requirement"),
    confidence_threshold: Optional[float] = Query(None, ge=0.0, le=1.0, description="Override confidence threshold")
):
    """
    Check if an image meets a minimum age requirement.

    Args:
        file: Image file (supports JPEG, PNG)
        min_age: Minimum age requirement (e.g., 13, 16, 18, 21)
        confidence_threshold: Optional override for confidence threshold

    Returns:
        Whether requirement is met and detailed prediction
    """
    if verifier is None:
        raise HTTPException(status_code=503, detail="Model not loaded")

    try:
        contents = await file.read()

        if len(contents) > 10 * 1024 * 1024:
            raise HTTPException(status_code=400, detail="File size too large (max 10MB)")

        try:
            image = Image.open(io.BytesIO(contents))
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Invalid image file: {str(e)}")

        original_threshold = verifier.confidence_threshold
        if confidence_threshold is not None:
            verifier.confidence_threshold = confidence_threshold
        meets_requirement, prediction = verifier.verify_age_requirement(image, min_age)

        verifier.confidence_threshold = original_threshold

        logger.info(f"Age requirement check (min_age={min_age}): {'PASS' if meets_requirement else 'FAIL'} "
                   f"({prediction['age_group_name']}, confidence: {prediction['confidence']:.2f})")

        return AgeRequirementResponse(
            meets_requirement=meets_requirement,
            prediction=AgeVerificationResponse(**prediction)
        )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error during age requirement check: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@app.post("/verify-batch", response_model=List[AgeVerificationResponse])
async def verify_age_batch(
    files: List[UploadFile] = File(..., description="Multiple image files to verify"),
    confidence_threshold: Optional[float] = Query(None, ge=0.0, le=1.0, description="Override confidence threshold")
):
    """
    Verify age for multiple images in batch.

    Args:
        files: List of image files
        confidence_threshold: Optional override for confidence threshold

    Returns:
        List of age verification results
    """
    if verifier is None:
        raise HTTPException(status_code=503, detail="Model not loaded")

    if len(files) > 10:
        raise HTTPException(status_code=400, detail="Maximum 10 images per batch")

    try:
        images = []
        for file in files:
            contents = await file.read()

            if len(contents) > 10 * 1024 * 1024:
                raise HTTPException(status_code=400, detail=f"File {file.filename} too large (max 10MB)")

            try:
                image = Image.open(io.BytesIO(contents))
                images.append(image)
            except Exception as e:
                raise HTTPException(status_code=400, detail=f"Invalid image file {file.filename}: {str(e)}")

        original_threshold = verifier.confidence_threshold
        if confidence_threshold is not None:
            verifier.confidence_threshold = confidence_threshold

        results = verifier.predict_batch(images)

        verifier.confidence_threshold = original_threshold

        logger.info(f"Batch age verification: {len(results)} images processed")

        return [AgeVerificationResponse(**result) for result in results]

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error during batch age verification: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


if __name__ == "__main__":
    import uvicorn

    print("=" * 60)
    print("Starting Age Verification API Server")
    print("=" * 60)
    print("\nEndpoints:")
    print("  - http://localhost:8000/docs (API documentation)")
    print("  - http://localhost:8000/verify (age verification)")
    print("  - http://localhost:8000/verify-requirement (age gate)")
    print("  - http://localhost:8000/health (health check)")
    print("\n" + "=" * 60)

    uvicorn.run(
        "api:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
