import cv2
import numpy as np
import argparse
import os
from tensorflow.keras.models import load_model

IMG_SIZE = 64

def preprocess_image(frame):
    # Convert to grayscale
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    # Resize
    resized = cv2.resize(gray, (IMG_SIZE, IMG_SIZE))
    # Normalize
    normalized = resized / 255.0
    # Reshape for CNN
    reshaped = normalized.reshape(1, IMG_SIZE, IMG_SIZE, 1)
    return reshaped

def load_classes(file_path='classes.txt'):
    classes = []
    if os.path.exists(file_path):
        with open(file_path, 'r') as f:
            classes = [line.strip() for line in f.readlines()]
    return classes

def main():
    parser = argparse.ArgumentParser(description='Test Hand Gesture Recognition Model')
    parser.add_argument('--image', type=str, help='Path to an image to test (optional). If not provided, webcam will be used.')
    args = parser.parse_args()
    
    model_path = 'gesture_model.h5'
    if not os.path.exists(model_path):
        print(f"Model {model_path} not found. Please run train_model.py first.")
        return
        
    print("Loading model...")
    model = load_model(model_path)
    print("Model loaded.")
    
    classes = load_classes()
    if not classes:
        print("classes.txt not found. Cannot map predictions to names.")
        return
        
    if args.image:
        if not os.path.exists(args.image):
            print(f"Image {args.image} not found.")
            return
        frame = cv2.imread(args.image)
        if frame is None:
            print("Failed to read image.")
             return
            
        processed = preprocess_image(frame)
        prediction = model.predict(processed)
        class_idx = np.argmax(prediction[0])
        confidence = prediction[0][class_idx]
        
        print(f"Prediction: {classes[class_idx]} with confidence {confidence*100:.2f}%")
        
        cv2.putText(frame, f"{classes[class_idx]} ({confidence*100:.2f}%)", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)
        cv2.imshow('Prediction', frame)
        cv2.waitKey(0)
        cv2.destroyAllWindows()
        
    else:
        print("Starting webcam...")
        cap = cv2.VideoCapture(0)
        
        while True:
            ret, frame = cap.read()
            if not ret:
                print("Failed to grab frame")
                break
                
            processed = preprocess_image(frame)
            prediction = model.predict(processed)
            class_idx = np.argmax(prediction[0])
            confidence = prediction[0][class_idx]
            
            # Display prediction on frame
            cv2.putText(frame, f"{classes[class_idx]} ({confidence*100:.2f}%)", 
                        (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)
                        
            cv2.imshow('Webcam - Hand Gesture', frame)
            
            # Press 'q' to quit
            if cv2.waitKey(1) & 0xFF == ord('q'):
                break
                
        cap.release()
        cv2.destroyAllWindows()

if __name__ == '__main__':
    main()
