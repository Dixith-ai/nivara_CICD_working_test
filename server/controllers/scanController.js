import Scan from '../models/Scan.js';
import path from 'path';
import { fileURLToPath } from 'url';
import FormData from 'form-data';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ML Service URL
const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:5001';

/**
 * Call ML service to analyze image
 */
const analyzeImageWithML = async (imagePath) => {
  try {
    const formData = new FormData();
    formData.append('image', fs.createReadStream(imagePath));

    const response = await fetch(`${ML_SERVICE_URL}/predict`, {
      method: 'POST',
      body: formData,
      headers: formData.getHeaders(),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'ML service error' }));
      throw new Error(error.error || `ML service error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('ML Service Error:', error.message);
    throw new Error(`Failed to analyze image: ${error.message}`);
  }
};

export const createScan = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    const { isTrial } = req.body;
    const imagePath = path.join(__dirname, '..', 'uploads', req.file.filename);

    // Analyze image using ML model
    let analysisResult;
    try {
      console.log('Calling ML service for analysis...');
      console.log('ML Service URL:', ML_SERVICE_URL);
      analysisResult = await analyzeImageWithML(imagePath);
      console.log('ML analysis complete:', JSON.stringify(analysisResult, null, 2));
      
      // Validate analysis result structure
      if (!analysisResult || !analysisResult.predictions || !Array.isArray(analysisResult.predictions)) {
        throw new Error('Invalid analysis result format from ML service');
      }
    } catch (mlError) {
      console.error('ML analysis failed:', mlError.message);
      console.error('Full error:', mlError);
      
      // Return error but don't fail completely - allow user to see what happened
      return res.status(500).json({ 
        error: 'Failed to analyze image with ML model',
        details: mlError.message,
        message: 'ML service is not available or model failed to load. Please ensure ML service is running.'
      });
    }

    const scan = await Scan.create({
      userId: req.user._id,
      imagePath: `/uploads/${req.file.filename}`,
      imageOriginalName: req.file.originalname,
      analysisResult: analysisResult,
      isTrial: isTrial === 'true' || isTrial === true
    });

    console.log('Scan created for user:', req.user._id);
    console.log('Scan ID:', scan._id);
    console.log('Is Trial:', scan.isTrial);

    res.status(201).json(scan);
  } catch (error) {
    console.error('Error creating scan:', error);
    res.status(400).json({ error: error.message });
  }
};

export const getScans = async (req, res) => {
  try {
    const scans = await Scan.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .select('-__v');
    
    res.json(scans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getScan = async (req, res) => {
  try {
    const scan = await Scan.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!scan) {
      return res.status(404).json({ error: 'Scan not found' });
    }

    res.json(scan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getTrialCount = async (req, res) => {
  try {
    const trialScans = await Scan.countDocuments({
      userId: req.user._id,
      isTrial: true
    });

    const remainingTrials = Math.max(0, 3 - trialScans);

    res.json({
      used: trialScans,
      remaining: remainingTrials,
      canUse: remainingTrials > 0
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Serve uploaded images
export const getImage = async (req, res) => {
  try {
    const imagePath = path.join(__dirname, '..', req.params.path);
    res.sendFile(imagePath);
  } catch (error) {
    res.status(404).json({ error: 'Image not found' });
  }
};

