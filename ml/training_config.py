import tensorflow as tf
from tensorflow.keras import backend as K

# ------------------------------
# Loss (Focal Loss)
# ------------------------------
def focal_loss(gamma=2., alpha=.25):
    def loss(y_true, y_pred):
        y_pred = tf.clip_by_value(y_pred, K.epsilon(), 1 - K.epsilon())
        ce = -y_true * tf.math.log(y_pred)
        weight = alpha * tf.math.pow((1 - y_pred), gamma)
        return tf.reduce_mean(tf.reduce_sum(weight * ce, axis=-1))
    return loss

LOSS = focal_loss(gamma=2., alpha=0.25)

# ------------------------------
# Hyperparameters
# ------------------------------
BATCH_SIZE = 32
EPOCHS_HEAD = 10        # will be overridden in debug mode
EPOCHS_FINE = 20        # will be overridden in debug mode
INITIAL_LR = 3e-4
FINE_TUNE_LR = 1e-5

# ------------------------------
# Callbacks
# ------------------------------
PATIENCE = 5
LR_REDUCE_PATIENCE = 2
