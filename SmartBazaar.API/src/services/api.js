const API_BASE_URL = '/api';

let model = null;

// Load MobileNet model for image classification
export const loadImageModel = async () => {
  if (model) return model;
  
  try {
    // Dynamically import TensorFlow.js
    const tf = await import('@tensorflow/tfjs');
    const mobilenet = await import('@tensorflow-models/mobilenet');
    
    console.log('Loading MobileNet model...');
    model = await mobilenet.load();
    console.log('MobileNet model loaded successfully!');
    return model;
  } catch (error) {
    console.error('Error loading model:', error);
    throw error;
  }
};

export const recognizeImage = async (imageFile) => {
  try {
    // Load model if not already loaded
    const imageModel = await loadImageModel();
    
    // Create an image element from the file
    const img = document.createElement('img');
    const objectUrl = URL.createObjectURL(imageFile);
    
    return new Promise((resolve, reject) => {
      img.onload = async () => {
        try {
          // Classify the image
          const predictions = await imageModel.classify(img);
          
          // Clean up
          URL.revokeObjectURL(objectUrl);
          
          // Convert predictions to match expected format
          const results = predictions.map(pred => ({
            label: pred.className,
            score: pred.probability
          }));
          
          console.log('Image recognition results:', results);
          resolve(results);
        } catch (error) {
          URL.revokeObjectURL(objectUrl);
          reject(error);
        }
      };
      
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Failed to load image'));
      };
      
      img.src = objectUrl;
    });
  } catch (error) {
    console.error('Image Recognition Error:', error);
    return { error: true, message: error.message };
  }
};

export const searchProducts = async (query) => {
  try {
    const response = await fetch(`${API_BASE_URL}/scraper/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) {
      throw new Error('Search failed');
    }
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
};

export const scrapeProduct = async (url) => {
  try {
    const response = await fetch(`${API_BASE_URL}/scraper/test-naheed?url=${encodeURIComponent(url)}`);
    if (!response.ok) {
      throw new Error('Scrape failed');
    }
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    return null;
  }
};

export const checkHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) {
      throw new Error('Health check failed');
    }
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    return null;
  }
};
