# Hand Gesture Recognition Model

This project implements a Hand Gesture Recognition model using a Convolutional Neural Network (CNN) trained on the [LeapGestRecog Dataset](https://www.kaggle.com/gti-upm/leapgestrecog).

## Prerequisites

Ensure you have installed the required Python libraries. You can install them by running:
```bash
pip install kagglehub pandas numpy opencv-python tensorflow scikit-learn matplotlib
```

## Setup and Workflow

### 1. Download Dataset
The `download_dataset.py` script utilizes the `kagglehub` library to automatically download the dataset from Kaggle and copy it into the `dataset` folder in your project directory.

Run the script:
```bash
python download_dataset.py
```

### 2. Train the Model
The `train_model.py` script loads the dataset from the `dataset` directory, pre-processes the images (resizes to 64x64, normalizes), splits the data into training and test sets, and trains a CNN model. The trained model is saved as `gesture_model.h5` and the class names are saved to `classes.txt`.

Run the training script:
```bash
python train_model.py
```

### 3. Test the Model
You can test the trained model using `test_model.py`. This script can either use an image file or run continuously via your webcam.

**To test using an image:**
```bash
python test_model.py --image path/to/image.jpg
```

**To test using your PC's webcam (Real-time):**
```bash
python test_model.py
```
Press **'q'** to quit the webcam view.

## Model Architecture
- **Input:** 64x64 Grayscale images
- **Layers:** 3 Convolutional Blocks (Conv2D -> MaxPooling2D) followed by a Flatten layer, a Dense layer (128 units), Dropout (50%), and a final Dense output layer with softmax activation for classification.
- **Optimizer:** Adam
- **Loss Function:** Categorical Crossentropy

## Note
Depending on your webcam setup and background, you may need to ensure adequate lighting and center your hand relatively well for accurate real-time predictions. The dataset consists of near-infrared images with varying backgrounds, so performance on typical RGB webcams could require further fine-tuning or background subtraction techniques for best results.
