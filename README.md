# PRODIGY_ML_4 - Hand Gesture Recognition

This repository combines two parts of the same project:

1. A `Next.js` web interface that presents the project as a polished demo.
2. A Python `TensorFlow` pipeline in [`ml_model/`](./ml_model) for downloading data, training a CNN, and testing predictions on images or a webcam feed.

The result is a portfolio-friendly frontend with a separate local machine learning workflow for the actual model work.

## What This Project Does

The project is built around hand gesture recognition using the [LeapGestRecog](https://www.kaggle.com/datasets/gti-upm/leapgestrecog) dataset. It classifies hand signs by training a convolutional neural network on grayscale hand images resized to `64x64`.

The browser app is intentionally deployed as a lightweight demo. It simulates inference in the UI instead of shipping TensorFlow to the frontend or running a heavy backend model on Vercel.

## Features

### Web Demo

- Clean landing page built with the `Next.js App Router`
- Animated hero section describing the CNN-based gesture recognition project
- Upload-based gesture demo with image preview
- Simulated "scan" state with animated processing feedback
- Mock prediction output with gesture name and confidence percentage
- Confidence progress bar and result panel
- Responsive glassmorphism-style layout for desktop and mobile
- Direct link to the GitHub source repository from the UI
- Vercel-friendly architecture because the web version does not depend on a Python/TensorFlow runtime

### Machine Learning Pipeline

- Automatic dataset download using `kagglehub`
- Dataset loading from the LeapGestRecog folder structure
- Image preprocessing:
  - grayscale conversion
  - resize to `64x64`
  - normalization to `[0, 1]`
  - channel expansion for CNN input
- CNN training with `TensorFlow / Keras`
- Automatic train/test split using `scikit-learn`
- Model export to `gesture_model.h5`
- Class label export to `classes.txt`
- Prediction on:
  - a single input image
  - a live webcam stream
- Real-time webcam overlay showing predicted class and confidence

## Important Project Detail

There are two different execution modes in this repo:

- The `web app` is a presentation/demo layer and uses mocked predictions in the browser.
- The `Python ML scripts` are where the actual trained model is created and used.

That means the deployed website currently does **not** call the real CNN model directly.

## Tech Stack

### Frontend

- `Next.js 16`
- `React 19`
- `TypeScript`
- `Framer Motion`
- `Tailwind CSS 4`
- `lucide-react`

### Machine Learning

- `Python`
- `TensorFlow / Keras`
- `OpenCV`
- `NumPy`
- `scikit-learn`
- `kagglehub`

## Project Structure

```text
PRODIGY_ML_4/
|-- ml_model/
|   |-- download_dataset.py
|   |-- train_model.py
|   |-- test_model.py
|   `-- README_ML.md
|-- public/
|-- src/
|   |-- app/
|   |   |-- globals.css
|   |   |-- layout.tsx
|   |   `-- page.tsx
|   `-- components/
|       `-- GestureSimulator.tsx
|-- package.json
`-- README.md
```

## How the Web App Works

The main page introduces the project and renders the `GestureSimulator` component.

Inside the simulator:

- the user uploads an image
- the app shows a local preview using `URL.createObjectURL`
- clicking **Run Recognition Model** starts a timed fake scan
- one prediction is selected from a predefined mock list
- the UI displays the predicted gesture and confidence

Current mock gesture labels in the frontend include:

- `Palm`
- `L-Sign`
- `Fist`
- `Peace`
- `Ok`

This design keeps the frontend easy to deploy while still demonstrating the intended recognition flow.

## CNN Model Details

The training script builds a sequential CNN with:

- `Conv2D(32)` + `MaxPooling2D`
- `Conv2D(64)` + `MaxPooling2D`
- `Conv2D(128)` + `MaxPooling2D`
- `Flatten`
- `Dense(128)`
- `Dropout(0.5)`
- output `Dense(num_classes, softmax)`

Training configuration in the current script:

- image size: `64x64`
- grayscale input
- epochs: `5`
- batch size: `32`
- optimizer: `Adam`
- loss: `categorical_crossentropy`

## Setup

### 1. Run the Frontend

Prerequisite: `Node.js` installed locally.

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

### 2. Run the ML Pipeline

Install Python dependencies:

```bash
pip install kagglehub pandas numpy opencv-python tensorflow scikit-learn matplotlib
```

Move into the ML folder:

```bash
cd ml_model
```

Download the dataset:

```bash
python download_dataset.py
```

Train the model:

```bash
python train_model.py
```

Test with an image:

```bash
python test_model.py --image path/to/image.jpg
```

Test with webcam:

```bash
python test_model.py
```

Press `q` to close the webcam window.

## Output Files Produced by Training

After training, the ML workflow creates:

- `gesture_model.h5` - saved trained model
- `classes.txt` - class names used during prediction

These files are consumed by `test_model.py` for inference.

## Current Limitations

- The deployed/frontend experience is a simulation, not real model inference.
- The real CNN is local Python code and is not wired into a web API.
- Webcam prediction uses the full frame and does not include hand detection or segmentation.
- Real-world webcam performance may vary from the Kaggle dataset because the dataset images differ in lighting, background, and capture conditions.

## Possible Next Improvements

- connect the trained model to a real inference API
- add hand-region detection before classification
- expose top-k predictions instead of only the top class
- save training curves and evaluation metrics
- add sample screenshots or GIFs to the README
- containerize the Python and frontend workflows

## Summary

`PRODIGY_ML_4` is a hand gesture recognition project that pairs a modern frontend demo with a standalone CNN training/testing pipeline. It is useful both as a machine learning assignment submission and as a deployable project showcase.
