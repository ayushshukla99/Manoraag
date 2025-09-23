import io
import numpy as np
from fastapi import UploadFile, HTTPException, APIRouter, File
from PIL import Image
from deepface import DeepFace

router = APIRouter(tags=["Emotion Prediction"])

@router.post("/predict")
async def predict_emotion(file: UploadFile = File(...)):
    try:
        contents = await file.read()

        # Open image safely, always convert to RGB
        img = Image.open(io.BytesIO(contents)).convert("RGB")

        # Run DeepFace
        analysis = DeepFace.analyze(
            np.array(img),
            actions=['emotion'],
            enforce_detection=False
        )

        # DeepFace sometimes returns list
        if isinstance(analysis, list):
            analysis = analysis[0]

        dominant = analysis.get("dominant_emotion", "unknown")
        conf = analysis.get("emotion", {}).get(dominant, 0.0)

        return {
            "prediction": {
                "emotion": dominant,
                "confidence": float(conf)
            }
        }

    except Exception as e:
        print("❌ Error in predict_emotion:", str(e))
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

    finally:
        file.file.close()
