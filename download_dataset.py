import kagglehub
import shutil
import os

print("Downloading dataset from Kaggle...")
# Download latest version
path = kagglehub.dataset_download("gti-upm/leapgestrecog")

print("Path to dataset files:", path)

dest_dir = "dataset"
if not os.path.exists(dest_dir):
    print(f"Copying dataset to {dest_dir}...")
    shutil.copytree(path, dest_dir)
    print("Dataset copied successfully.")
else:
    print(f"Directory {dest_dir} already exists.")
