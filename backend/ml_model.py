# backend/ml_model.py
import os
import numpy as np
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import tensorflow as tf

import sys, os
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from ml.training_config import focal_loss
  

# ------------------------------
# Model path (pointing to ml/models/)
# ------------------------------
BASE_DIR = os.path.dirname(os.path.dirname(__file__))  # project root
MODEL_PATH = os.path.join(BASE_DIR, "ml", "models", "debug_model.keras")

# ------------------------------
# Load model with custom loss
# ------------------------------
model = load_model(MODEL_PATH, custom_objects={'loss': focal_loss()})
print("✅ Model loaded successfully from:", MODEL_PATH)


if img.shape[-1] == 1:  # grayscale
    img = np.repeat(img, 3, axis=-1)  # convert 1 channel → 3 channels


# ------------------------------
# Prediction function
# ------------------------------
def predict_emotion(img_path: str):
    """
    img_path: path to image file
    returns: predicted emotion probabilities
    """
    # Load and preprocess image
    img = image.load_img(img_path, target_size=(224, 224))  # match EfficientNet input
    img_array = image.img_to_array(img)

    # Convert grayscale to RGB if needed
    if img_array.shape[-1] == 1:
        img_array = np.repeat(img_array, 3, axis=-1)

    img_array = np.expand_dims(img_array, axis=0)  # add batch dimension
    img_array = img_array / 255.0  # normalize

    # Predict
    preds = model.predict(img_array)
    return preds
if __name__ == "__main__":
    # test a sample image from processed dataset
    SAMPLE_IMG = os.path.join(BASE_DIR, "ml", "data", "processed", "train_aug", "happy", "0.png")
    
    preds = predict_emotion(SAMPLE_IMG)
    print("Prediction array:", preds)
    print("Predicted class index:", np.argmax(preds))
