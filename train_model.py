import os
import cv2
import numpy as np
from sklearn.model_selection import train_test_split
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense, Dropout
from tensorflow.keras.utils import to_categorical

# Config
DATASET_PATH = 'dataset/leapGestRecog'
IMG_SIZE = 64
EPOCHS = 5
BATCH_SIZE = 32

def load_data():
    X = []
    y = []
    gesture_names = []
    
    if not os.path.exists(DATASET_PATH):
        # Fallback if the inner directory structure is different
        if os.path.exists('dataset/leapgestrecog/leapGestRecog'):
            base_dir = 'dataset/leapgestrecog/leapGestRecog'
        else:
            print("Dataset path not found. Please ensure the dataset is downloaded to 'dataset' folder.")
            return None, None, None
    else:
        base_dir = DATASET_PATH
        
    print(f"Loading images from {base_dir}...")
    
    # The structure is base_dir -> subject(00-09) -> gesture(01_palm, 02_l, ...) -> images
    subjects = [d for d in os.listdir(base_dir) if os.path.isdir(os.path.join(base_dir, d))]
    
    # Map gesture directory names to integer labels
    label_map = {}
    current_label = 0
    
    for subject in subjects:
        subject_path = os.path.join(base_dir, subject)
        gestures = [d for d in os.listdir(subject_path) if os.path.isdir(os.path.join(subject_path, d))]
        
        for gesture in gestures:
            if gesture not in label_map:
                label_map[gesture] = current_label
                gesture_names.append(gesture)
                current_label += 1
                
            gesture_path = os.path.join(subject_path, gesture)
            images = [img for img in os.listdir(gesture_path) if img.endswith('.png') or img.endswith('.jpg')]
            
            for img_name in images:
                img_path = os.path.join(gesture_path, img_name)
                # Read grayscale image
                img = cv2.imread(img_path, cv2.IMREAD_GRAYSCALE)
                if img is not None:
                    # Resize to IMG_SIZE x IMG_SIZE
                    img = cv2.resize(img, (IMG_SIZE, IMG_SIZE))
                    X.append(img)
                    y.append(label_map[gesture])

    X = np.array(X, dtype='float32')
    y = np.array(y)
    
    # Normalize pixel values
    X /= 255.0
    # Reshape for CNN (add channel dimension)
    X = X.reshape(-1, IMG_SIZE, IMG_SIZE, 1)
    
    return X, y, gesture_names

if __name__ == '__main__':
    X, y, gesture_names = load_data()
    if X is not None:
        print(f"Loaded {len(X)} images belonging to {len(gesture_names)} classes.")
        print("Classes:", gesture_names)
        
        # Save gesture names for testing
        with open('classes.txt', 'w') as f:
            for name in gesture_names:
                f.write(f"{name}\n")
                
        # One-hot encode labels
        y = to_categorical(y, num_classes=len(gesture_names))
        
        # Train-test split
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        print("Building CNN model...")
        model = Sequential([
            Conv2D(32, (3, 3), activation='relu', input_shape=(IMG_SIZE, IMG_SIZE, 1)),
            MaxPooling2D((2, 2)),
            Conv2D(64, (3, 3), activation='relu'),
            MaxPooling2D((2, 2)),
            Conv2D(128, (3, 3), activation='relu'),
            MaxPooling2D((2, 2)),
            Flatten(),
            Dense(128, activation='relu'),
            Dropout(0.5),
            Dense(len(gesture_names), activation='softmax')
        ])
        
        model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])
        model.summary()
        
        print("Training model...")
        history = model.fit(X_train, y_train, epochs=EPOCHS, batch_size=BATCH_SIZE, validation_data=(X_test, y_test))
        
        print("Evaluating model...")
        loss, accuracy = model.evaluate(X_test, y_test)
        print(f"Test Accuracy: {accuracy*100:.2f}%")
        
        print("Saving model to gesture_model.h5...")
        model.save('gesture_model.h5')
        print("Training complete and model saved.")
