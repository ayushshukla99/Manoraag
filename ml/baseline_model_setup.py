import tensorflow as tf
from tensorflow.keras.applications import EfficientNetB3
from tensorflow.keras.layers import GlobalAveragePooling2D, Dense, Dropout
from tensorflow.keras.models import Model

def build_efficientnet(input_shape=(224, 224, 1), num_classes=7, dropout_rate=0.4):
    # ⚠️ Grayscale pipeline: no pretrained weights (RGB weights not compatible)
    base_model = EfficientNetB3(include_top=False, weights=None, input_shape=input_shape)
    base_model.trainable = False

    x = base_model.output
    x = GlobalAveragePooling2D()(x)
    x = Dropout(dropout_rate)(x)
    output = Dense(num_classes, activation="softmax")(x)

    model = Model(inputs=base_model.input, outputs=output)
    return model
