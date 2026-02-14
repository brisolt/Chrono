import os
import sys
import argparse
from PIL import Image
import matplotlib.pyplot as plt

try:
    from inference import AgeVerifier, AGE_GROUPS
except ImportError:
    print("Error: Could not import inference module")
    sys.exit(1)


def visualize_prediction(image_path: str, result: dict, save_path: str = None):
    """
    Visualize the prediction with the image and probabilities.

    Args:
        image_path: Path to the input image
        result: Prediction result dictionary
        save_path: Optional path to save the visualization
    """
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))

    image = Image.open(image_path)
    ax1.imshow(image)
    ax1.axis('off')
    ax1.set_title(f"Predicted: {result['age_group_name']}\n"
                  f"Confidence: {result['confidence']:.1%}\n"
                  f"Safety Applied: {result['safety_applied']}",
                  fontsize=12, fontweight='bold')

    age_groups = list(result['all_probabilities'].keys())
    probabilities = list(result['all_probabilities'].values())

    colors = ['#ff6b6b' if i == result['age_group_index'] else '#4ecdc4'
              for i in range(len(age_groups))]

    bars = ax2.barh(age_groups, probabilities, color=colors)
    ax2.set_xlabel('Probability', fontsize=10)
    ax2.set_title('Age Group Probabilities', fontsize=12, fontweight='bold')
    ax2.set_xlim(0, 1)

    for i, (bar, prob) in enumerate(zip(bars, probabilities)):
        ax2.text(prob + 0.02, bar.get_y() + bar.get_height()/2,
                f'{prob:.1%}',
                va='center', fontsize=9)

    plt.tight_layout()

    if save_path:
        plt.savefig(save_path, dpi=150, bbox_inches='tight')
        print(f"✓ Visualization saved to: {save_path}")
    else:
        plt.show()

    plt.close()


def test_single_image(verifier: AgeVerifier, image_path: str, visualize: bool = True):
    """Test on a single image"""
    print(f"\nTesting image: {image_path}")
    print("-" * 60)

    result = verifier.predict(image_path)

    print(f"Age Group: {result['age_group_name']}")
    print(f"Confidence: {result['confidence']:.2%}")
    print(f"Safety Mechanism Applied: {result['safety_applied']}")

    print(f"\nPermissions:")
    for key, value in result['permissions'].items():
        print(f"  {key}: {value}")

    print(f"\nAll Probabilities:")
    for age_group, prob in sorted(result['all_probabilities'].items(),
                                   key=lambda x: x[1], reverse=True):
        bar = '█' * int(prob * 50)
        print(f"  {age_group:15s}: {bar:50s} {prob:.2%}")

    if visualize:
        output_path = image_path.rsplit('.', 1)[0] + '_prediction.png'
        visualize_prediction(image_path, result, save_path=output_path)

    return result


def test_directory(verifier: AgeVerifier, directory: str, visualize: bool = False):
    """Test on all images in a directory"""
    print(f"\nTesting all images in: {directory}")
    print("=" * 60)

    image_extensions = {'.jpg', '.jpeg', '.png', '.bmp'}
    image_files = [f for f in os.listdir(directory)
                   if os.path.splitext(f.lower())[1] in image_extensions]

    if not image_files:
        print(f"No images found in {directory}")
        return

    results = []
    for i, filename in enumerate(image_files, 1):
        image_path = os.path.join(directory, filename)
        print(f"\n[{i}/{len(image_files)}] {filename}")
        print("-" * 60)

        try:
            result = verifier.predict(image_path)
            results.append({
                'filename': filename,
                'age_group': result['age_group_name'],
                'confidence': result['confidence'],
                'safety_applied': result['safety_applied']
            })

            print(f"Age Group: {result['age_group_name']}")
            print(f"Confidence: {result['confidence']:.2%}")
            print(f"Safety Applied: {result['safety_applied']}")

            if visualize:
                output_path = os.path.join(directory, f"{os.path.splitext(filename)[0]}_prediction.png")
                visualize_prediction(image_path, result, save_path=output_path)

        except Exception as e:
            print(f"Error processing {filename}: {str(e)}")

    # Summary
    print("\n" + "=" * 60)
    print("SUMMARY")
    print("=" * 60)
    print(f"Total images: {len(results)}")

    if results:
        age_group_counts = {}
        for result in results:
            age_group = result['age_group']
            age_group_counts[age_group] = age_group_counts.get(age_group, 0) + 1

        print("\nAge group distribution:")
        for age_group, count in sorted(age_group_counts.items()):
            percentage = (count / len(results)) * 100
            print(f"  {age_group:15s}: {count:3d} ({percentage:.1f}%)")

        avg_confidence = sum(r['confidence'] for r in results) / len(results)
        safety_count = sum(1 for r in results if r['safety_applied'])

        print(f"\nAverage confidence: {avg_confidence:.2%}")
        print(f"Safety mechanism applied: {safety_count}/{len(results)} ({safety_count/len(results)*100:.1f}%)")


def test_age_gate(verifier: AgeVerifier, image_path: str, min_ages: list = None):
    """Test age gate functionality"""
    if min_ages is None:
        min_ages = [13, 16, 18, 21]

    print(f"\nTesting age gate for: {image_path}")
    print("=" * 60)

    result = verifier.predict(image_path)
    print(f"Detected Age Group: {result['age_group_name']}")
    print(f"Confidence: {result['confidence']:.2%}")

    print(f"\nAge Gate Results:")
    for min_age in min_ages:
        meets, _ = verifier.verify_age_requirement(image_path, min_age)
        status = "✓ PASS" if meets else "✗ FAIL"
        print(f"  {min_age}+ requirement: {status}")


def main():
    parser = argparse.ArgumentParser(description='Test age classification model')
    parser.add_argument('--model', type=str, default='AgeClassification_best.pt',
                       help='Path to model checkpoint')
    parser.add_argument('--image', type=str,
                       help='Path to single image to test')
    parser.add_argument('--directory', type=str,
                       help='Path to directory of images to test')
    parser.add_argument('--confidence', type=float, default=0.7,
                       help='Confidence threshold (0.0-1.0)')
    parser.add_argument('--visualize', action='store_true',
                       help='Generate visualizations')
    parser.add_argument('--age-gate', action='store_true',
                       help='Test age gate functionality')

    args = parser.parse_args()

    print("=" * 60)
    print("Age Classification Model Test")
    print("=" * 60)

    if not os.path.exists(args.model):
        print(f"Error: Model file not found: {args.model}")
        print("Please train the model first using model.py")
        sys.exit(1)

    try:
        verifier = AgeVerifier(
            model_path=args.model,
            device='auto',
            confidence_threshold=args.confidence
        )
    except Exception as e:
        print(f"Error loading model: {str(e)}")
        sys.exit(1)

    if args.image:
        if not os.path.exists(args.image):
            print(f"Error: Image file not found: {args.image}")
            sys.exit(1)

        if args.age_gate:
            test_age_gate(verifier, args.image)
        else:
            test_single_image(verifier, args.image, visualize=args.visualize)

    elif args.directory:
        if not os.path.isdir(args.directory):
            print(f"Error: Directory not found: {args.directory}")
            sys.exit(1)

        test_directory(verifier, args.directory, visualize=args.visualize)

    else:
        print("\nError: Please specify either --image or --directory")
        print("\nExamples:")
        print("  python test_model.py --image selfie.jpg --visualize")
        print("  python test_model.py --directory ./test_images/")
        print("  python test_model.py --image selfie.jpg --age-gate")
        sys.exit(1)


if __name__ == '__main__':
    main()
