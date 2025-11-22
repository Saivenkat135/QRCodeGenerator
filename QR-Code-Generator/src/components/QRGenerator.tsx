import React, { useState, useRef } from 'react';
import QRCode from 'react-qr-code';
import '../styles/QRGenerator.css';

const QRGenerator: React.FC = () => {
  const [text, setText] = useState<string>('');
  const [size, setSize] = useState<number>(256);
  const [bgColor, setBgColor] = useState<string>('#ffffff');
  const [fgColor, setFgColor] = useState<string>('#000000');
  const [downloadFormat, setDownloadFormat] = useState<string>('png');
  const qrRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    if (!text) return;
    
    const svg = qrRef.current?.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    canvas.width = size;
    canvas.height = size;
    
    img.onload = () => {
      ctx?.drawImage(img, 0, 0);
      const link = document.createElement('a');
      link.download = `qr-code.${downloadFormat}`;
      link.href = canvas.toDataURL(`image/${downloadFormat}`);
      link.click();
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  const handleClear = () => {
    setText('');
  };

  const predefinedTexts = [
    'https://www.google.com',
    'https://www.github.com',
    'Hello World!',
    'Contact: +1-234-567-8900',
    'WiFi:T:WPA;S:MyNetwork;P:password123;;'
  ];

  return (
    <div className="qr-generator">
      <div className="qr-container">
        <div className="qr-content">
          
          {/* Input Section */}
          <div className="input-section">
            <h2 className="section-title">
              <span className="title-icon">🎯</span>
              Generate Your QR Code
            </h2>
            
            <div className="input-group">
              <div className="input-wrapper">
                <input
                  className="input-field"
                  type="text"
                  placeholder="Enter text, URL, or any data..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <button 
                  className="clear-btn"
                  onClick={handleClear}
                  disabled={!text}
                >
                  ✕
                </button>
              </div>
              
              {/* <div className="quick-options">
                <p className="quick-label">Quick Options:</p>
                <div className="quick-buttons">
                  {predefinedTexts.map((predefined, index) => (
                    <button
                      key={index}
                      className="quick-btn"
                      onClick={() => setText(predefined)}
                    >
                      {predefined.length > 20 ? predefined.substring(0, 20) + '...' : predefined}
                    </button>
                  ))}
                </div>
              </div> */}
            </div>
          </div>

          {/* Customization Section */}
          <div className="customization-section">
            <h3 className="section-subtitle">
              <span className="subtitle-icon">🎨</span>
              Customize Your QR Code
            </h3>
            
            <div className="controls-grid">
              <div className="control-group">
                <label className="control-label">Size</label>
                <input
                  type="range"
                  min="128"
                  max="512"
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="range-slider"
                />
                <span className="control-value">{size}px</span>
              </div>
              
              <div className="control-group">
                <label className="control-label">Background Color</label>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="color-picker"
                />
              </div>
              
              <div className="control-group">
                <label className="control-label">Foreground Color</label>
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="color-picker"
                />
              </div>
              
              <div className="control-group">
                <label className="control-label">Download Format</label>
                <select
                  value={downloadFormat}
                  onChange={(e) => setDownloadFormat(e.target.value)}
                  className="format-select"
                >
                  <option value="png">PNG</option>
                  <option value="jpeg">JPEG</option>
                </select>
              </div>
            </div>
          </div>

          {/* QR Code Preview Section */}
          {text && (
            <div className="qr-preview-section">
              <h3 className="section-subtitle">
                <span className="subtitle-icon">📱</span>
                Your QR Code
              </h3>
              
              <div className="qr-preview">
                <div className="qr-code-wrapper" ref={qrRef}>
                  <QRCode
                    value={text}
                    size={size}
                    bgColor={bgColor}
                    fgColor={fgColor}
                    level="M"
                  />
                </div>
                
                <div className="qr-info">
                  <p className="qr-text-preview">
                    <strong>Content:</strong> {text.length > 50 ? text.substring(0, 50) + '...' : text}
                  </p>
                  {/* <p className="qr-stats">
                    <span>Size: {size}×{size}px</span>
                    <span>Characters: {text.length}</span>
                  </p> */}
                </div>
              </div>
              
              <div className="action-buttons">
                <button className="download-btn" onClick={handleDownload}>
                  <span className="btn-icon">💾</span>
                  Download QR Code
                </button>
                <button className="share-btn" onClick={() => navigator.share?.({text: text})}>
                  <span className="btn-icon">🔗</span>
                  Share Content
                </button>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!text && (
            <div className="empty-state">
              <div className="empty-icon">📱</div>
              <h3 className="empty-title">Ready to Create?</h3>
              <p className="empty-description">
                Enter any text, URL, or data above to generate your custom QR code instantly!
              </p>
              <div className="empty-features">
                <div className="feature-item">
                  <span className="feature-icon">⚡</span>
                  <span>Instant Generation</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🎨</span>
                  <span>Customizable Colors</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">💾</span>
                  <span>Download Ready</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QRGenerator;