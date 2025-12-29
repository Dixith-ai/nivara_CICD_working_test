"""
ML Model Service for Skin Disease Detection
Loads the skin_disease_model.h5 and provides API endpoint for predictions
"""
from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import tensorflow as tf
from tensorflow import keras
from PIL import Image
import io
import os
from pathlib import Path

app = Flask(__name__)
CORS(app)

# Load the model once at startup
MODEL_PATH = Path(__file__).parent.parent / 'ML-trained-model' / 'skin_disease_model.h5'
model = None

def load_model():
    """Load the Keras model with compatibility handling"""
    global model
    if model is None:
        try:
            print(f"Loading model from: {MODEL_PATH}")
            import tensorflow as tf
            from keras.utils import custom_object_scope
            from keras import layers
            
            # Create custom objects for compatibility
            custom_objects = {}
            
            # Handle DTypePolicy compatibility
            class DTypePolicyCompat:
                def __init__(self, name='float32'):
                    self.name = name
                    if name == 'float32':
                        self.dtype = tf.float32
                    else:
                        self.dtype = tf.dtypes.as_dtype(name)
            
            custom_objects['DTypePolicy'] = DTypePolicyCompat
            
            # Custom InputLayer to handle batch_shape
            class InputLayerCompat(layers.InputLayer):
                @classmethod
                def from_config(cls, config):
                    # Convert batch_shape to input_shape
                    if 'batch_shape' in config:
                        batch_shape = config.pop('batch_shape')
                        if batch_shape and len(batch_shape) > 1:
                            config['input_shape'] = batch_shape[1:]
                    return super().from_config(config)
            
            custom_objects['InputLayer'] = InputLayerCompat
            
            # Try loading with custom objects
            load_errors = []
            
            # Method 1: Load with custom objects
            try:
                with custom_object_scope(custom_objects):
                    model = keras.models.load_model(str(MODEL_PATH), compile=False)
            except Exception as e1:
                load_errors.append(f"Custom objects: {str(e1)}")
                
                # Method 2: Try with safe_mode=False
                try:
                    with custom_object_scope(custom_objects):
                        model = keras.models.load_model(
                            str(MODEL_PATH), 
                            compile=False,
                            safe_mode=False
                        )
                except Exception as e2:
                    load_errors.append(f"Safe mode off: {str(e2)}")
                    
                    # Method 3: Try tf.keras
                    try:
                        import tensorflow.keras as tf_keras
                        with tf_keras.utils.custom_object_scope(custom_objects):
                            model = tf_keras.models.load_model(str(MODEL_PATH), compile=False)
                    except Exception as e3:
                        load_errors.append(f"TF Keras: {str(e3)}")
                        raise Exception(
                            f"Cannot load model - compatibility issue detected.\n\n"
                            f"Model appears to be from an older TensorFlow/Keras version.\n\n"
                            f"Solutions:\n"
                            f"1. Convert model using: python convert_model.py\n"
                            f"2. Use TensorFlow 2.10-2.13 for better compatibility\n"
                            f"3. Retrain model with TensorFlow 2.15+\n\n"
                            f"Errors encountered:\n" + "\n".join([f"  - {e}" for e in load_errors])
                        )
            
            print("✓ Model loaded successfully")
            if hasattr(model, 'input_shape') and model.input_shape:
                print(f"  Input shape: {model.input_shape}")
            if hasattr(model, 'output_shape') and model.output_shape:
                print(f"  Output shape: {model.output_shape}")
        except Exception as e:
            print(f"Error loading model: {e}")
            import traceback
            traceback.print_exc()
            raise
    return model

def preprocess_image(image_bytes, target_size=(128, 128)):
    """
    Preprocess image for model input
    - Resize to target size
    - Normalize pixel values to [0, 1]
    - Convert to numpy array
    """
    try:
        # Open image from bytes
        image = Image.open(io.BytesIO(image_bytes))
        
        # Convert to RGB if needed
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # Resize image
        image = image.resize(target_size)
        
        # Convert to numpy array and normalize
        img_array = np.array(image) / 255.0
        
        # Add batch dimension: (1, height, width, channels)
        img_array = np.expand_dims(img_array, axis=0)
        
        return img_array
    except Exception as e:
        raise ValueError(f"Error preprocessing image: {str(e)}")

def get_class_names():
    """
    Return class names for the model predictions
    Update these based on your actual model's classes
    Common skin disease classes might include:
    """
    # TODO: Update these based on your actual model's output classes
    # You may need to check the model's training data or model summary
    return [
        'Normal Skin',
        'Acne',
        'Eczema',
        'Psoriasis',
        'Melanoma',
        'Basal Cell Carcinoma',
        'Squamous Cell Carcinoma',
        'Benign Mole',
        'Atopic Dermatitis',
        'Contact Dermatitis',
        'Rosacea',
        'Seborrheic Keratosis',
        'Wart',
        'Fungal Infection',
        'Other'
    ]

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'OK',
        'model_loaded': model is not None,
        'model_path': str(MODEL_PATH)
    })

@app.route('/predict', methods=['POST'])
def predict():
    """Predict skin disease from uploaded image"""
    try:
        # Check if model is loaded
        if model is None:
            try:
                load_model()
            except Exception as load_error:
                print(f"Model loading failed: {load_error}")
                return jsonify({
                    'error': 'Model failed to load',
                    'details': str(load_error),
                    'message': 'The ML model could not be loaded. Please check model compatibility.'
                }), 500
        
        # Check if image file is present
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        image_file = request.files['image']
        
        if image_file.filename == '':
            return jsonify({'error': 'No image file selected'}), 400
        
        # Read image bytes
        image_bytes = image_file.read()
        
        if len(image_bytes) == 0:
            return jsonify({'error': 'Empty image file'}), 400
        
        print(f"Processing image: {len(image_bytes)} bytes")
        
        # Preprocess image
        try:
            processed_image = preprocess_image(image_bytes)
            print(f"Image preprocessed, shape: {processed_image.shape}")
        except Exception as preprocess_error:
            return jsonify({'error': f'Image preprocessing failed: {str(preprocess_error)}'}), 400
        
        # Run prediction
        print("Running model prediction...")
        predictions = model.predict(processed_image, verbose=0)
        print(f"Prediction output shape: {predictions.shape}")
        
        # Get class names
        class_names = get_class_names()
        
        # Ensure we have enough class names
        num_classes = predictions.shape[1] if len(predictions.shape) > 1 else len(predictions)
        print(f"Number of classes: {num_classes}")
        
        if len(class_names) < num_classes:
            # Generate generic names if we don't have enough
            class_names = class_names + [f'Class {i}' for i in range(len(class_names), num_classes)]
        
        # Get top predictions
        pred_probs = predictions[0] if len(predictions.shape) > 1 else predictions
        
        # Create predictions list with condition names and confidence
        predictions_list = []
        for i, prob in enumerate(pred_probs):
            predictions_list.append({
                'condition': class_names[i] if i < len(class_names) else f'Class {i}',
                'confidence': float(prob)
            })
        
        # Sort by confidence (descending)
        predictions_list.sort(key=lambda x: x['confidence'], reverse=True)
        
        # Get top 3 predictions
        top_predictions = predictions_list[:3]
        
        top_preds_str = [f"{p['condition']}: {p['confidence']:.2%}" for p in top_predictions]
        print(f"Top predictions: {top_preds_str}")
        
        # Generate recommendations based on top prediction
        recommendations = generate_recommendations(top_predictions[0])
        
        # Determine severity
        severity = determine_severity(top_predictions[0])
        
        # Create timestamp
        import time
        timestamp = int(time.time() * 1000)  # Unix timestamp in milliseconds
        
        result = {
            'predictions': top_predictions,
            'recommendations': recommendations,
            'severity': severity,
            'timestamp': timestamp
        }
        
        print(f"Returning result with {len(top_predictions)} predictions")
        return jsonify(result)
        
    except Exception as e:
        print(f"Error in prediction: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({
            'error': str(e),
            'type': type(e).__name__
        }), 500

def generate_recommendations(top_prediction):
    """Generate recommendations based on the top prediction"""
    condition = top_prediction['condition'].lower()
    confidence = top_prediction['confidence']
    recommendations = []
    
    if 'normal' in condition or 'healthy' in condition:
        recommendations.append('Your skin appears healthy. Continue with your current skincare routine.')
        recommendations.append('Maintain regular hydration and sun protection.')
    elif 'acne' in condition:
        recommendations.append('Consider using non-comedogenic skincare products.')
        recommendations.append('Avoid touching or picking at affected areas.')
        recommendations.append('Consult with a dermatologist for treatment options.')
    elif 'eczema' in condition or 'dermatitis' in condition:
        recommendations.append('Use gentle, fragrance-free moisturizers.')
        recommendations.append('Avoid harsh soaps and hot water.')
        recommendations.append('Consider consulting with a dermatologist for proper treatment.')
    elif 'psoriasis' in condition:
        recommendations.append('Keep skin moisturized with emollients.')
        recommendations.append('Avoid triggers like stress and certain foods.')
        recommendations.append('Consult with a dermatologist for treatment options.')
    elif 'melanoma' in condition or 'carcinoma' in condition:
        recommendations.append('⚠️ This requires immediate medical attention.')
        recommendations.append('Please consult with a dermatologist or healthcare professional immediately.')
        recommendations.append('Do not delay seeking professional medical evaluation.')
    elif 'mole' in condition:
        recommendations.append('Monitor the mole for changes in size, shape, or color.')
        recommendations.append('Use the ABCDE rule: Asymmetry, Border, Color, Diameter, Evolving.')
        recommendations.append('Consider professional evaluation if concerned.')
    else:
        recommendations.append('Monitor the affected area for any changes.')
        recommendations.append('Consider consulting with a healthcare professional for accurate diagnosis.')
    
    if confidence < 0.7:
        recommendations.append('Note: Confidence level is moderate. Professional evaluation is recommended for accurate diagnosis.')
    
    return recommendations

def determine_severity(top_prediction):
    """Determine severity based on prediction"""
    condition = top_prediction['condition'].lower()
    confidence = top_prediction['confidence']
    
    # High severity conditions
    if any(term in condition for term in ['melanoma', 'carcinoma', 'cancer']):
        return 'high'
    
    # Medium severity conditions
    if any(term in condition for term in ['psoriasis', 'eczema', 'infection']):
        return 'medium'
    
    # Low severity or normal
    if 'normal' in condition or 'healthy' in condition:
        return 'low'
    
    # Default based on confidence
    if confidence > 0.8:
        return 'medium'
    
    return 'low'

if __name__ == '__main__':
    # Load model on startup
    try:
        load_model()
    except Exception as e:
        print(f"Warning: Could not load model: {e}")
        print("The service will attempt to load the model on first prediction request.")
    
    # Run Flask app
    port = int(os.environ.get('PORT', 5001))
    print(f"\n🚀 ML Service starting on port {port}")
    print(f"Model path: {MODEL_PATH}")
    app.run(host='0.0.0.0', port=port, debug=False)

