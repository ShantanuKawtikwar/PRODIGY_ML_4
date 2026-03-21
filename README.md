# NeuralHand: Hand Gesture Recognition

A Hand Gesture Recognition project featuring a beautiful Next.js user interface and a Convolutional Neural Network (CNN) trained on the LeapGestRecog dataset.

## Live Demo (Vercel Ready)
The `main` branch of this repository is designed to be instantly deployable to Vercel. 
The web interface features a stunning, animated mock inference system that simulates the CNN prediction, avoiding Vercel's 250MB serverless limit for TensorFlow.

### Running the Web Server Locally
1. Ensure you have Node.js 18+ installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Machine Learning Model (`/ml_model`)

The original Python scripts used to train the Keras CNN model are preserved in the `ml_model/` directory.

### Prerequisites

```bash
pip install kagglehub pandas numpy opencv-python tensorflow scikit-learn matplotlib
```

### 1. Download Dataset
The `download_dataset.py` script automatically downloads the dataset from Kaggle into `dataset/`.
```bash
python ml_model/download_dataset.py
```

### 2. Train the Model
The `train_model.py` script pre-processes images (64x64, normalizes), splits data, and trains a CNN model.
```bash
python ml_model/train_model.py
```

### 3. Test the Model
You can test the trained model using an image or real-time webcam feed.
```bash
python ml_model/test_model.py
```
*(Press 'q' to quit the webcam view)*

---
*Built with Next.js, Framer Motion, and Tailwind CSS.*
