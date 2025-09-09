import os, sys
import tensorflow as tf
import numpy as np
from sklearn.utils import class_weight
from tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau

# ------------------------------
# GPU / CPU setup
# ------------------------------
gpus = tf.config.list_physical_devices("GPU")
if gpus:
    for g in gpus:
        tf.config.experimental.set_memory_growth(g, True)

# Mixed precision (use only if GPU supports it)
from tensorflow.keras import mixed_precision
mixed_precision.set_global_policy("mixed_float16")

# ------------------------------
# Imports
# ------------------------------
sys.path.append(os.path.abspath("."))

from ml.baseline_model_setup import build_efficientnet
import ml.training_config as cfg
from ml.data_generators import create_dataset

# ------------------------------
# Paths & Settings
# ------------------------------
DATA_DIR = "ml/data/processed/train_aug"  # ✅ using augmented grayscale dataset
VAL_SPLIT = 0.2

# Toggle debug mode (small subset for faster runs)
DEBUG = True   # set False for full training

# ------------------------------
# Datasets
# ------------------------------
print("📂 Loading dataset...")

train_ds = create_dataset(DATA_DIR, batch_size=cfg.BATCH_SIZE,
                          augment=True, subset="training",
                          validation_split=VAL_SPLIT)
val_ds = create_dataset(DATA_DIR, batch_size=cfg.BATCH_SIZE,
                        augment=False, subset="validation",
                        validation_split=VAL_SPLIT)

# Debug subset
if DEBUG:
    train_ds = train_ds.take(20)   # ~20 batches
    val_ds = val_ds.take(5)        # ~5 batches
    cfg.EPOCHS_HEAD = 2
    cfg.EPOCHS_FINE = 2
    print("⚡ Debug mode ON: using small subset of data")

# Performance tweaks
AUTOTUNE = tf.data.AUTOTUNE
train_ds = train_ds.cache().shuffle(1000).prefetch(buffer_size=AUTOTUNE)
val_ds = val_ds.cache().prefetch(buffer_size=AUTOTUNE)

# ------------------------------
# Class weights
# ------------------------------
print("📊 Computing class weights...")
y_labels = []
for _, y in train_ds.unbatch():
    y_labels.append(np.argmax(y.numpy()))
y_labels = np.array(y_labels)

classes = np.unique(y_labels)
class_weights = class_weight.compute_class_weight("balanced", classes=classes, y=y_labels)
class_weights = dict(enumerate(class_weights))

# ------------------------------
# Model setup (always fresh in debug mode)
# ------------------------------
print("⚡ Building fresh model (no checkpoints in debug mode)...")
model = build_efficientnet(num_classes=len(classes))

# ------------------------------
# Phase 1: Train head
# ------------------------------
print("🚀 Phase 1: Training classifier head...")
model.compile(
    optimizer=tf.keras.optimizers.Adam(learning_rate=cfg.INITIAL_LR),
    loss=cfg.LOSS,
    metrics=["accuracy"]
)

callbacks = [
    EarlyStopping(monitor="val_loss", patience=cfg.PATIENCE, restore_best_weights=True),
    ReduceLROnPlateau(monitor="val_loss", factor=0.5, patience=cfg.LR_REDUCE_PATIENCE),
]

model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=cfg.EPOCHS_HEAD,
    class_weight=class_weights,
    callbacks=callbacks
)

# ------------------------------
# Save debug model
# ------------------------------
os.makedirs("ml/models", exist_ok=True)
model.save("ml/models/debug_model.keras", include_optimizer=False)
print("✅ Debug model saved at ml/models/debug_model.keras")
