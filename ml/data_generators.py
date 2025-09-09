import tensorflow as tf

AUTOTUNE = tf.data.AUTOTUNE

# ------------------------------
# GPU-friendly augmentation using tf.keras.layers
# ------------------------------
data_augment = tf.keras.Sequential([
    tf.keras.layers.RandomFlip("horizontal"),
    tf.keras.layers.RandomRotation(0.1),
    tf.keras.layers.RandomZoom(0.1),
])

# ------------------------------
# Preprocessing: just resize and scale
# ------------------------------
def preprocess_img(img, label):
    img = tf.image.convert_image_dtype(img, tf.float32)
    img = tf.image.resize(img, [224, 224])
    return img, label

# ------------------------------
# Dataset creator
# ------------------------------
def create_dataset(directory, batch_size=32, augment=False, subset=None, validation_split=None):
    ds = tf.keras.utils.image_dataset_from_directory(
        directory,
        label_mode="categorical",
        image_size=(224, 224),
        batch_size=batch_size,
        shuffle=True,
        subset=subset,
        validation_split=validation_split,
        seed=123,
        color_mode="grayscale"   # ⚡ Force grayscale
    )

    ds = ds.map(preprocess_img, num_parallel_calls=AUTOTUNE)

    if augment:
        ds = ds.map(lambda x, y: (data_augment(x, training=True), y),
                    num_parallel_calls=AUTOTUNE)

    ds = ds.prefetch(AUTOTUNE)
    return ds
