import os
import torch
import torch.nn as nn
import torch.nn.functional as F
import torch.optim as optim
from torchvision import datasets, transforms
from torch.utils.data import Dataset, DataLoader
import matplotlib.pyplot as plt
from PIL import Image

class Net(nn.Module):
    def __init__(self):
        super(Net, self).__init__()
        self.conv1 = nn.Conv2d(1, 32, kernel_size=3, padding=1)
        self.bn1 = nn.BatchNorm2d(32)
        self.conv2 = nn.Conv2d(32, 64, kernel_size=3, padding=1)
        self.bn2 = nn.BatchNorm2d(64)
        self.conv3 = nn.Conv2d(64, 128, kernel_size=3, padding=1)
        self.bn3 = nn.BatchNorm2d(128)
        self.conv4 = nn.Conv2d(128, 256, kernel_size=3, padding=1)
        self.bn4 = nn.BatchNorm2d(256)
        self.pool = nn.MaxPool2d(2, 2)
        self.drop = nn.Dropout(p=0.5)
        self.fc1 = nn.Linear(256 * 14 * 14, 512)
        self.fc2 = nn.Linear(512, 4)
        
    def forward(self, x):
        x = self.pool(F.relu(self.bn1(self.conv1(x))))
        x = self.pool(F.relu(self.bn2(self.conv2(x))))
        x = self.pool(F.relu(self.bn3(self.conv3(x))))
        x = self.pool(F.relu(self.bn4(self.conv4(x))))
        x = x.view(-1, 256 * 14 * 14) 
        x = F.relu(self.fc1(x))
        x = self.drop(x)
        x = self.fc2(x)
        return F.log_softmax(x, dim=1)

train_transform = transforms.Compose([
    transforms.Resize((256, 256)),
    transforms.RandomCrop((224, 224)),
    transforms.RandomHorizontalFlip(),
    transforms.ColorJitter(brightness=0.2, contrast=0.2, saturation=0.2),
    transforms.RandomRotation(10),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])  # ImageNet normalization
])

val_transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])

class AgeDataset(Dataset):
    def __init__(self, root_dir, transform=None):
        """
        Expected directory structure:
        root_dir/
            under_13/
                image1.jpg
                image2.jpg
            age_13_15/
                image1.jpg
            age_16_17/
                image1.jpg
            age_18_20/
                image1.jpg
            age_21_40/
                image1.jpg
            age_40_plus/
                image1.jpg
        """
        self.root_dir = root_dir
        self.transform = transform  
        self.image_paths = []
        self.labels = []

        age_folders = ['under_13', 'age_13_15', 'age_16_17', 'age_18_20', 'age_21_40', 'age_40_plus']
        for label, sub_dir in enumerate(age_folders):
            sub_dir_path = os.path.join(root_dir, sub_dir)
            if not os.path.exists(sub_dir_path):
                print(f"Warning: Directory {sub_dir_path} does not exist. Skipping.")
                continue

            for img_name in os.listdir(sub_dir_path):
                if img_name.lower().endswith(('.png', '.jpg', '.jpeg', '.bmp')):
                    img_path = os.path.join(sub_dir_path, img_name)
                    self.image_paths.append(img_path)
                    self.labels.append(label)

        print(f"Loaded {len(self.image_paths)} images from {len(set(self.labels))} age groups")

    def __len__(self):
        return len(self.image_paths)

    def __getitem__(self, idx):
        img_path = self.image_paths[idx]
        image = Image.open(img_path).convert("RGB")  # Convert to RGB for color images
        label = self.labels[idx]

        if self.transform:
            image = self.transform(image)

        return image, label

dataset_root = './data/age_dataset'

train_dataset = AgeDataset(root_dir=os.path.join(dataset_root, 'train'), transform=train_transform)
val_dataset = AgeDataset(root_dir=os.path.join(dataset_root, 'val'), transform=val_transform)

batch_size = 32
train_loader = DataLoader(train_dataset, batch_size=batch_size, shuffle=True, num_workers=4, pin_memory=True)
val_loader = DataLoader(val_dataset, batch_size=batch_size, shuffle=False, num_workers=4, pin_memory=True)
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
print(f"Using device: {device}")

model = AgeClassificationNet(num_classes=6, pretrained=True).to(device)

optimizer = optim.Adam([
    {'params': model.backbone.layer4.parameters(), 'lr': 0.0001},
    {'params': model.backbone.fc.parameters(), 'lr': 0.001}
], lr=0.0001)

criterion = nn.CrossEntropyLoss(label_smoothing=0.1)

scheduler = optim.lr_scheduler.ReduceLROnPlateau(optimizer, mode='min', factor=0.5, patience=3, verbose=True)

def train_model(num_epochs):
    """Train the age classification model"""
    best_val_accuracy = 0.0
    best_model_path = 'AgeClassification_best.pt'

    for epoch in range(num_epochs):
        model.train()
        running_loss = 0.0
        correct = 0
        total = 0

        print(f'\nEpoch [{epoch+1}/{num_epochs}]')
        print('-' * 50)

        for batch_idx, (data, target) in enumerate(train_loader):
            data, target = data.to(device), target.to(device)

            optimizer.zero_grad()
            output = model(data)
            loss = criterion(output, target)
            loss.backward()
            optimizer.step()

            running_loss += loss.item()

            pred = output.argmax(dim=1)
            correct += pred.eq(target).sum().item()
            total += target.size(0)

            if (batch_idx + 1) % 10 == 0:
                print(f'Batch [{batch_idx+1}/{len(train_loader)}], '
                    f'Loss: {loss.item():.4f}, '
                    f'Acc: {100. * correct / total:.2f}%')

        epoch_loss = running_loss / len(train_loader)
        epoch_acc = 100. * correct / total
        print(f'\nTraining - Loss: {epoch_loss:.4f}, Accuracy: {epoch_acc:.2f}%')

        val_loss, val_accuracy = validate()

        scheduler.step(val_loss)

        if val_accuracy > best_val_accuracy:
            best_val_accuracy = val_accuracy
            torch.save({
                'epoch': epoch,
                'model_state_dict': model.state_dict(),
                'optimizer_state_dict': optimizer.state_dict(),
                'val_accuracy': val_accuracy,
            }, best_model_path)
            print(f'✓ Saved best model with validation accuracy: {val_accuracy:.2f}%')

    return best_val_accuracy

def validate():
    """Validate the model and return loss and accuracy"""
    model.eval()
    val_loss = 0
    correct = 0
    total = 0

    class_correct = [0] * 6
    class_total = [0] * 6

    with torch.no_grad():
        for data, target in val_loader:
            data, target = data.to(device), target.to(device)
            output = model(data)
            val_loss += criterion(output, target).item()

            pred = output.argmax(dim=1)
            correct += pred.eq(target).sum().item()
            total += target.size(0)

            for i in range(len(target)):
                label = target[i].item()
                class_correct[label] += (pred[i] == label).item()
                class_total[label] += 1

    val_loss /= len(val_loader)
    accuracy = 100. * correct / total

    print(f'\nValidation - Loss: {val_loss:.4f}, Accuracy: {accuracy:.2f}%')

    print('\nPer-class accuracy:')
    for i, age_group in AGE_GROUPS.items():
        if class_total[i] > 0:
            class_acc = 100. * class_correct[i] / class_total[i]
            print(f'  {age_group}: {class_acc:.2f}% ({class_correct[i]}/{class_total[i]})')

    return val_loss, accuracy

def predict_age(image_path, confidence_threshold=0.7):
    """
    Predict age group for a single image with safety mechanism.
    Returns the younger age group if confidence is low.
    """
    model.eval()

    image = Image.open(image_path).convert("RGB")
    image_tensor = val_transform(image).unsqueeze(0).to(device)

    predictions = model.predict_with_confidence(image_tensor, confidence_threshold)

    return predictions[0]
    
if __name__ == '__main__':
    TRAIN_MODE = True
    NUM_EPOCHS = 30

    if TRAIN_MODE:
        print("Starting age classification model training...")
        print(f"Number of training samples: {len(train_dataset)}")
        print(f"Number of validation samples: {len(val_dataset)}")

        best_accuracy = train_model(NUM_EPOCHS)
        print(f'\nTraining completed! Best validation accuracy: {best_accuracy:.2f}%')

        torch.save(model.state_dict(), 'AgeClassification_final.pt')
        print('Final model saved as AgeClassification_final.pt')

    else:
        print("Loading trained model for prediction...")
        checkpoint = torch.load('AgeClassification_best.pt')
        model.load_state_dict(checkpoint['model_state_dict'])

        test_image_path = './test_image.jpg'
        if os.path.exists(test_image_path):
            result = predict_age(test_image_path, confidence_threshold=0.7)
            print(f"\nPrediction for {test_image_path}:")
            print(f"  Age Group: {result['age_group_name']}")
            print(f"  Confidence: {result['confidence']:.2%}")
            print(f"  All probabilities: {result['all_probabilities']}")
        else:
            print(f"Test image not found: {test_image_path}")