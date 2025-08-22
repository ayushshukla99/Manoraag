import os
import matplotlib.pyplot as plt

PROC_DIR = "ml/data/processed"

def count_images(path):
    counts = {}
    for cls in os.listdir(path):
        cls_path = os.path.join(path, cls)
        if os.path.isdir(cls_path):
            counts[cls] = len(os.listdir(cls_path))
    return counts

def plot_counts(split, counts):
    classes = list(counts.keys())
    values = list(counts.values())
    plt.figure(figsize=(8,4))
    plt.bar(classes, values, color="skyblue")
    plt.title(f"{split.upper()} Split Class Distribution")
    plt.xlabel("Class")
    plt.ylabel("Image Count")
    plt.xticks(rotation=30)
    plt.show()

def main():
    for split in ["train", "val", "test"]:
        split_path = os.path.join(PROC_DIR, split)
        counts = count_images(split_path)
        total = sum(counts.values())
        print(f"\n📊 {split.upper()} split ({total} images):")
        for cls, n in counts.items():
            print(f"  {cls:<10} {n}")
        plot_counts(split, counts)

if __name__ == "__main__":
    main()
