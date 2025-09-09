import os
import cv2
import shutil
from sklearn.model_selection import train_test_split
from tqdm import tqdm

RAW_DIR = "ml/data/raw"
PROC_DIR = "ml/data/processed"
IMG_SIZE = 224   # ✅ Match EfficientNet input size

def prepare_dirs():
    if os.path.exists(PROC_DIR):
        shutil.rmtree(PROC_DIR)
    for split in ["train", "val", "test"]:
        for cls in os.listdir(os.path.join(RAW_DIR, "train")):
            os.makedirs(os.path.join(PROC_DIR, split, cls), exist_ok=True)

def preprocess_and_split():
    classes = os.listdir(os.path.join(RAW_DIR, "train"))
    for cls in classes:
        # Training images
        train_path = os.path.join(RAW_DIR, "train", cls)
        imgs = []
        for file in tqdm(os.listdir(train_path), desc=f"Loading {cls} train"):
            img_path = os.path.join(train_path, file)
            img = cv2.imread(img_path, cv2.IMREAD_COLOR)  # ✅ Read in RGB
            img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)   # ✅ Convert BGR → RGB
            img = cv2.resize(img, (IMG_SIZE, IMG_SIZE))
            imgs.append(img)

        X_train, X_val = train_test_split(imgs, test_size=0.15, random_state=42)
        for i, img in enumerate(X_train):
            cv2.imwrite(os.path.join(PROC_DIR, "train", cls, f"{i}.jpg"), cv2.cvtColor(img, cv2.COLOR_RGB2BGR))
        for i, img in enumerate(X_val):
            cv2.imwrite(os.path.join(PROC_DIR, "val", cls, f"{i}.jpg"), cv2.cvtColor(img, cv2.COLOR_RGB2BGR))

        # Test images
        test_path = os.path.join(RAW_DIR, "test", cls)
        for i, file in enumerate(os.listdir(test_path)):
            img_path = os.path.join(test_path, file)
            img = cv2.imread(img_path, cv2.IMREAD_COLOR)
            img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
            img = cv2.resize(img, (IMG_SIZE, IMG_SIZE))
            cv2.imwrite(os.path.join(PROC_DIR, "test", cls, f"{i}.jpg"), cv2.cvtColor(img, cv2.COLOR_RGB2BGR))

if __name__ == "__main__":
    prepare_dirs()
    preprocess_and_split()
    print("✅ Preprocessing complete. Data saved in ml/data/processed/")
