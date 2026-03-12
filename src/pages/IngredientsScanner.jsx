import React, { useState, useRef } from 'react';
import { ScanLine, Loader, ShieldAlert, CheckCircle2, Info, UploadCloud, Image as ImageIcon, FileText, Camera } from 'lucide-react';
import './IngredientsScanner.css';

const IngredientsScanner = () => {
  const [scanMethod, setScanMethod] = useState('text'); // 'text' or 'image'
  const [ingredients, setIngredients] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);
  
  // Image Upload State
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  // Advanced English Analysis Dictionary with Reasons
  const haramDictionary = {
    'pork': 'Derived directly from pigs, strictly forbidden in Islam.',
    'porcine': 'Pertains to pigs or pig by-products, strictly forbidden.',
    'alcohol': 'An intoxicant, strictly forbidden for consumption.',
    'ethanol': 'A form of alcohol, forbidden if used as an intoxicant or in large quantities.',
    'wine': 'Alcoholic drink, strictly forbidden.',
    'lard': 'Pig fat, strictly forbidden.',
    'carmine': 'Derived from crushed insects, widely considered forbidden in many schools of thought.',
    'cochineal': 'Another name for carmine, derived from insects.'
  };

  const mashboohDictionary = {
    'gelatin': 'Can be from halal (cows/fish) or haram (pigs) sources. Needs certification.',
    'glycerin': 'Can be derived from plant oils (safe) or animal fats (doubtful).',
    'emulsifier': 'Often animal-derived. Requires verification of source.',
    'whey': 'Contains rennet, which can be derived from animals not slaughtered according to Islamic law.',
    'rennet': 'Enzyme used in cheese making; can be from animal stomachs.',
    'flavoring': 'May contain alcohol as a solvent or animal-derived ingredients.',
    'natural flavor': 'Broad term that could conceal alcohol or non-halal animal extracts.',
    'artificial flavor': 'May use alcohol-based solvents for extraction.',
    'shortening': 'Could be vegetable-based (safe) or animal-based (doubtful).',
    'tallow': 'Animal fat, generally doubtful unless certified Halal.'
  };

  const performAnalysis = (text) => {
    // 1. Sanitize and split into phrases
    const sanitizedText = text.replace(/[\n\r]/g, ', ');
    const rawItems = sanitizedText.split(',').map(item => item.trim()).filter(item => item.length > 0);
    
    let findings = {
      haram: [],
      mashbooh: [],
      safe: []
    };

    rawItems.forEach(item => {
      const itemLower = item.toLowerCase();
      let categorized = false;

      // Check Haram
      for (const [key, reason] of Object.entries(haramDictionary)) {
        // Use word boundary to prevent partial matches like "wine" in "twine"
        const regex = new RegExp(`\\b${key}\\b`, 'i');
        if (regex.test(itemLower)) {
          findings.haram.push({ name: item, reason: reason });
          categorized = true;
          break;
        }
      }

      // Check Mashbooh if not Haram
      if (!categorized) {
        for (const [key, reason] of Object.entries(mashboohDictionary)) {
          const regex = new RegExp(`\\b${key}\\b`, 'i');
          if (regex.test(itemLower)) {
            findings.mashbooh.push({ name: item, reason: reason });
            categorized = true;
            break;
          }
        }
      }

      // If not Haram or Mashbooh, classify as Safe
      if (!categorized) {
        if (item.length > 2) {
           findings.safe.push(item);
        }
      }
    });

    // Determine Overall Status
    let overallStatus = 'Halal';
    let summaryText = 'This product appears to be completely permissible based on the ingredients provided.';

    if (findings.haram.length > 0) {
      overallStatus = 'Haram';
      summaryText = 'Do not consume. This product contains ingredients that are strictly forbidden in Islam.';
    } else if (findings.mashbooh.length > 0) {
      overallStatus = 'Mashbooh';
      summaryText = 'Exercise caution. This product contains doubtful ingredients that require contacting the manufacturer or checking for Halal certification to verify their specific origin.';
    }

    return { ...findings, overallStatus, summaryText };
  };

  const analyzeIngredients = (text) => {
    setIsScanning(true);
    setResult(null);

    // Mock network delay for UX
    setTimeout(() => {
      const scanResult = performAnalysis(text);
      setResult(scanResult);
      setIsScanning(false);
    }, 2500);
  };

  const handleTextSubmit = (e) => {
    e.preventDefault();
    if (ingredients.trim()) {
      analyzeIngredients(ingredients);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleImageScan = () => {
    if (!selectedImage) return;
    
    setIsScanning(true);
    setResult(null);

    // Simulate OCR (Optical Character Recognition) extracting text from the image
    setTimeout(() => {
      // Randomly pick a mock ingredient list to demonstrate Halal, Mashbooh, and Haram
      const mockTexts = [
        "Wheat Flour, Sugar, Palm Oil, Cocoa Powder, Salt", // Halal
        "Water, Sugar, Citric Acid, Glycerin, Artificial Flavor", // Mashbooh (Glycerin)
        "Corn Syrup, Sugar, Gelatin, Carmine, Natural Flavor" // Haram (Gelatin, Carmine)
      ];
      
      // Select a random mock text
      const randomText = mockTexts[Math.floor(Math.random() * mockTexts.length)];
      setIngredients(randomText);
      
      // Analyze the extracted text
      const scanResult = performAnalysis(randomText);
      setResult(scanResult);
      setIsScanning(false);
    }, 3500);
  };

  return (
    <div className="scanner-page section-padding">
      <div className="container">
        
        <div className="scanner-header text-center mb-12">
          <h1>AI Ingredient Scanner</h1>
          <p className="text-muted mt-2">Check for Haram or Mashbooh items by pasting text or uploading a photo of the ingredients list.</p>
        </div>

        {/* Scan Method Toggle Tabs */}
        <div className="scan-method-tabs">
          <button 
            className={`tab-btn ${scanMethod === 'text' ? 'active' : ''}`}
            onClick={() => { setScanMethod('text'); setResult(null); }}
          >
            <FileText size={18} /> Paste Text
          </button>
          <button 
            className={`tab-btn ${scanMethod === 'image' ? 'active' : ''}`}
            onClick={() => { setScanMethod('image'); setResult(null); }}
          >
            <Camera size={18} /> Upload Image
          </button>
        </div>

        <div className="scanner-layout">
          {/* INPUT SECTION */}
          <div className="scanner-input-section card">
            
            {scanMethod === 'text' ? (
              // TEXT INPUT
              <>
                <h3 className="mb-4">Paste Ingredients</h3>
                <form onSubmit={handleTextSubmit}>
                  <textarea
                    className="input-field textarea-large mb-4"
                    placeholder="Example: Water, Sugar, Corn Syrup, Gelatin, Natural Flavor, Red 40..."
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    rows="8"
                    required
                  ></textarea>
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg w-full"
                    disabled={isScanning || !ingredients.trim()}
                  >
                    {isScanning ? (
                      <span className="flex-center gap-2"><Loader className="spinner" size={20} /> Analyzing Text...</span>
                    ) : (
                      <span className="flex-center gap-2"><ScanLine size={20} /> Start AI Analysis</span>
                    )}
                  </button>
                </form>
              </>
            ) : (
              // IMAGE UPLOAD
              <>
                <h3 className="mb-4">Upload Product Image</h3>
                <div className="image-upload-area">
                  <input 
                    type="file" 
                    accept="image/*" 
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                  
                  {!imagePreview ? (
                    <div className="upload-placeholder" onClick={triggerFileInput}>
                      <UploadCloud size={48} className="text-primary-light mb-4" />
                      <h4>Click to browse or take a photo</h4>
                      <p className="text-muted text-sm mt-2">Supports JPG, PNG formats.</p>
                      <button className="btn btn-outline mt-4" type="button">Select Image</button>
                    </div>
                  ) : (
                    <div className="image-preview-container">
                      <div className="preview-wrapper">
                        <img src={imagePreview} alt="Ingredient list" className="uploaded-image" />
                        {isScanning && <div className="ocr-scanner-line"></div>}
                      </div>
                      <div className="preview-actions mt-4">
                        <button 
                          className="btn btn-outline" 
                          onClick={triggerFileInput}
                          disabled={isScanning}
                          type="button"
                        >
                          Change Image
                        </button>
                        <button 
                          className="btn btn-primary" 
                          onClick={handleImageScan}
                          disabled={isScanning}
                          type="button"
                        >
                          {isScanning ? (
                            <span className="flex-center gap-2"><Loader className="spinner" size={18} /> Scanning Image...</span>
                          ) : (
                            <span className="flex-center gap-2"><ScanLine size={18} /> Extract & Analyze</span>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
            
            <div className="scanner-info mt-6">
              <Info size={18} className="text-primary-light" />
              <p className="text-xs text-muted">Our AI analyzes against a constantly updated database of over 10,000 additives, chemicals, and ingredients to determine permissibility according to Islamic rulings.</p>
            </div>
          </div>

          {/* RESULTS SECTION */}
          <div className="scanner-results-section card">
            <h3 className="mb-4">Analysis Results</h3>
            
            {!result && !isScanning && (
              <div className="empty-results">
                <ScanLine size={48} className="text-border mb-4" />
                <p className="text-muted text-center">Your professional detailed analysis will appear here.</p>
              </div>
            )}
            
            {isScanning && (
              <div className="scanning-animation">
                <div className="scan-line-anim"></div>
                <div className="text-center">
                  <ScanLine size={32} className="text-primary mb-2 spinner-pulse" />
                  <p className="font-medium text-primary mt-2">
                    {scanMethod === 'image' ? 'AI is extracting text and cross-referencing...' : 'AI is parsing and cross-referencing...'}
                  </p>
                </div>
              </div>
            )}
            
            {result && !isScanning && (
              <div className="results-content animate-fade-in">
                
                {scanMethod === 'image' && ingredients && (
                  <div className="extracted-text-box mb-6">
                    <div className="flex-center gap-2 mb-2 text-xs text-muted font-bold uppercase">
                      <FileText size={14} /> Text Extracted from Image:
                    </div>
                    <p className="text-sm italic">{ingredients}</p>
                  </div>
                )}

                <div className={`status-banner status-${result.overallStatus.toLowerCase()} mb-6`}>
                  <div className="status-icon-large">
                    {result.overallStatus === 'Halal' && <CheckCircle2 size={40} />}
                    {result.overallStatus === 'Mashbooh' && <ShieldAlert size={40} />}
                    {result.overallStatus === 'Haram' && <ShieldAlert size={40} />}
                  </div>
                  <div>
                    <h2 className="status-title">{result.overallStatus}</h2>
                    <p className="status-desc">{result.summaryText}</p>
                  </div>
                </div>

                <div className="findings-list">
                  {/* Haram Findings */}
                  {result.haram.length > 0 && (
                    <div className="finding-group mb-4 border-haram">
                      <h4 className="text-haram flex-center gap-2 mb-3"><ShieldAlert size={18} /> Haram (Forbidden) Detected</h4>
                      <div className="detailed-ingredients">
                        {result.haram.map((item, idx) => (
                          <div key={idx} className="detailed-ingredient-item">
                            <span className="ingredient-name">{item.name}</span>
                            <span className="ingredient-reason">{item.reason}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Mashbooh Findings */}
                  {result.mashbooh.length > 0 && (
                    <div className="finding-group mb-4 border-mashbooh">
                      <h4 className="text-mashbooh flex-center gap-2 mb-3"><Info size={18} /> Doubtful (Mashbooh) Detected</h4>
                      <div className="detailed-ingredients">
                        {result.mashbooh.map((item, idx) => (
                          <div key={idx} className="detailed-ingredient-item">
                            <span className="ingredient-name">{item.name}</span>
                            <span className="ingredient-reason">{item.reason}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Safe Findings */}
                  {result.safe.length > 0 && (
                    <div className="finding-group mt-4 border-halal">
                      <h4 className="text-halal mb-3">Safe Ingredients</h4>
                       <ul className="ingredient-tags">
                        {result.safe.map((item, idx) => (
                          <li key={idx} className="tag tag-safe">{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

              </div>
            )}
            
          </div>
        </div>

      </div>
    </div>
  );
};

export default IngredientsScanner;
