import os
import cv2
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tqdm import tqdm

RAW_DIR = "ml/data/raw/train"
PROC_DIR = "ml/data/processed/train_aug"
IMG_SIZE = 48

os.makedirs(PROC_DIR, exist_ok=True)

datagen = ImageDataGenerator(
    rotation_range=20,
    width_shift_range=0.2,
    height_shift_range=0.2,
    zoom_range=0.2,
    horizontal_flip=True,
    fill_mode='nearest'
)

for cls in os.listdir(RAW_DIR):
    class_path = os.path.join(RAW_DIR, cls)
    save_class_path = os.path.join(PROC_DIR, cls)
    os.makedirs(save_class_path, exist_ok=True)

    for img_name in tqdm(os.listdir(class_path), desc=f"Augmenting {cls}"):
        img_path = os.path.join(class_path, img_name)
        img = cv2.imread(img_path, cv2.IMREAD_GRAYSCALE)
        img = cv2.resize(img, (IMG_SIZE, IMG_SIZE))
        img = img.reshape((1, IMG_SIZE, IMG_SIZE, 1))  # 4D for datagen

        count = 0
        for batch in datagen.flow(img, batch_size=1, save_to_dir=save_class_path,
                                  save_prefix='aug', save_format='png'):
            count += 1
            if count >= 5:  # 5 augmented per image
                break

print("✅ Augmentation complete and saved in", PROC_DIR)
