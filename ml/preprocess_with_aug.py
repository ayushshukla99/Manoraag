import os
import cv2
import numpy as np
from tqdm import tqdm
from tensorflow.keras.preprocessing.image import ImageDataGenerator

RAW_DIR = "ml/data/raw/train"          # Original raw images
PROC_DIR = "ml/data/processed/train"   # Where augmented images will be saved
IMG_SIZE = 48

# Make sure processed directory exists
os.makedirs(PROC_DIR, exist_ok=True)

# Define augmentation generator
datagen = ImageDataGenerator(
    rotation_range=20,
    width_shift_range=0.2,
    height_shift_range=0.2,
    zoom_range=0.2,
    horizontal_flip=True,
    fill_mode='nearest'
)

for class_name in os.listdir(RAW_DIR):
    class_path = os.path.join(RAW_DIR, class_name)
    save_class_path = os.path.join(PROC_DIR, class_name)
    os.makedirs(save_class_path, exist_ok=True)
    
    for img_name in tqdm(os.listdir(class_path), desc=f"Processing {class_name}"):
        img_path = os.path.join(class_path, img_name)
        img = cv2.imread(img_path, cv2.IMREAD_GRAYSCALE)
        img = cv2.resize(img, (IMG_SIZE, IMG_SIZE))
        img = img.reshape((1, IMG_SIZE, IMG_SIZE, 1))  # datagen expects 4D input
        
        # Generate 5 augmented versions for each image
        count = 0
        for batch in datagen.flow(img, batch_size=1, save_to_dir=save_class_path,
                                  save_prefix='aug', save_format='png'):
            count += 1
            if count >= 5:
                break
