import React, { useState } from 'react';
import {
  Upload,
  Download,
  FileText,
  CheckCircle,
  AlertTriangle,
  X,
  RefreshCw,
  Eye,
  Trash2,
  Play,
  Pause,
  RotateCcw,
  FileSpreadsheet,
  Info,
  AlertCircle
} from 'lucide-react';

const BulkUpload = () => {
  const [uploadStep, setUploadStep] = useState(1); // 1: Upload, 2: Validate, 3: Process, 4: Complete
  const [uploadedFile, setUploadedFile] = useState(null);
  const [validationResults, setValidationResults] = useState(null);
  const [processingStatus, setProcessingStatus] = useState('idle'); // idle, processing, paused, completed, error
  const [processedCount, setProcessedCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  // Sample validation results
  const sampleValidationResults = {
    totalRows: 150,
    validRows: 142,
    invalidRows: 8,
    warnings: 12,
    errors: [
      { row: 5, field: 'price', message: 'Price cannot be negative', severity: 'error' },
      { row: 12, field: 'sku', message: 'SKU already exists', severity: 'error' },
      { row: 23, field: 'category', message: 'Invalid category', severity: 'error' },
      { row: 34, field: 'stock', message: 'Stock quantity is very high', severity: 'warning' },
      { row: 45, field: 'expiry_date', message: 'Product expires within 30 days', severity: 'warning' }
    ]
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      setUploadStep(2);
      // Simulate validation
      setTimeout(() => {
        setValidationResults(sampleValidationResults);
      }, 2000);
    }
  };

  const handleStartProcessing = () => {
    setUploadStep(3);
    setProcessingStatus('processing');
    setTotalCount(validationResults.validRows);
    
    // Simulate processing
    const interval = setInterval(() => {
      setProcessedCount(prev => {
        if (prev >= validationResults.validRows) {
          clearInterval(interval);
          setProcessingStatus('completed');
          setUploadStep(4);
          return prev;
        }
        return prev + Math.floor(Math.random() * 5) + 1;
      });
    }, 500);
  };

  const resetUpload = () => {
    setUploadStep(1);
    setUploadedFile(null);
    setValidationResults(null);
    setProcessingStatus('idle');
    setProcessedCount(0);
    setTotalCount(0);
  };

  const renderUploadStep = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Upload className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Upload Product Data</h2>
          <p className="text-gray-600 mb-6">Upload your product data using CSV or Excel files</p>
          
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-blue-400 transition-colors">
            <FileSpreadsheet className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">Drag and drop your file here, or click to browse</p>
            <p className="text-sm text-gray-500 mb-4">Supports: CSV, XLSX (Max 10MB)</p>
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
            >
              <Upload className="w-4 h-4 mr-2" />
              Choose File
            </label>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Template & Guidelines</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Download Template</h4>
            <p className="text-sm text-gray-600 mb-3">Use our template to ensure proper formatting</p>
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Download CSV Template
            </button>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Required Fields</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Product Name</li>
              <li>• SKU (unique)</li>
              <li>• Category</li>
              <li>• Price & MRP</li>
              <li>• Stock Quantity</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Info className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-blue-800">Important Notes</h3>
            <ul className="text-sm text-blue-700 mt-1 space-y-1">
              <li>• Ensure all SKUs are unique</li>
              <li>• Use proper date format (YYYY-MM-DD)</li>
              <li>• Categories must match existing categories</li>
              <li>• Maximum 1000 products per upload</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const renderValidationStep = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Validation Results</h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">File: {uploadedFile?.name}</span>
            <button
              onClick={resetUpload}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!validationResults ? (
          <div className="text-center py-8">
            <RefreshCw className="w-8 h-8 text-blue-600 mx-auto mb-4 animate-spin" />
            <p className="text-gray-600">Validating your data...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-600">{validationResults.totalRows}</div>
                <div className="text-sm text-blue-700">Total Rows</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">{validationResults.validRows}</div>
                <div className="text-sm text-green-700">Valid Rows</div>
              </div>
              <div className="bg-red-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-red-600">{validationResults.invalidRows}</div>
                <div className="text-sm text-red-700">Invalid Rows</div>
              </div>
              <div className="bg-yellow-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-yellow-600">{validationResults.warnings}</div>
                <div className="text-sm text-yellow-700">Warnings</div>
              </div>
            </div>

            {/* Errors and Warnings */}
            {validationResults.errors.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Issues Found</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {validationResults.errors.map((error, index) => (
                    <div
                      key={index}
                      className={`flex items-start space-x-3 p-3 rounded-lg ${
                        error.severity === 'error' ? 'bg-red-50 border border-red-200' : 'bg-yellow-50 border border-yellow-200'
                      }`}
                    >
                      {error.severity === 'error' ? (
                        <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${error.severity === 'error' ? 'text-red-800' : 'text-yellow-800'}`}>
                          Row {error.row}: {error.field}
                        </p>
                        <p className={`text-sm ${error.severity === 'error' ? 'text-red-700' : 'text-yellow-700'}`}>
                          {error.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-200">
              <button
                onClick={resetUpload}
                className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Upload Different File
              </button>
              <div className="flex space-x-3">
                <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Download className="w-4 h-4 mr-2" />
                  Download Error Report
                </button>
                <button
                  onClick={handleStartProcessing}
                  disabled={validationResults.validRows === 0}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Process {validationResults.validRows} Valid Products
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderProcessingStep = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Processing Products</h2>
          <p className="text-gray-600 mb-6">Please wait while we import your products...</p>
          
          <div className="max-w-md mx-auto">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Progress</span>
              <span>{processedCount} of {totalCount}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${(processedCount / totalCount) * 100}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              {Math.round((processedCount / totalCount) * 100)}% Complete
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Processing Status</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-green-800">Products Created</span>
            </div>
            <span className="text-green-600 font-semibold">{processedCount}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <RefreshCw className="w-5 h-5 text-gray-500" />
              <span className="text-gray-800">Remaining</span>
            </div>
            <span className="text-gray-600 font-semibold">{totalCount - processedCount}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCompleteStep = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Upload Complete!</h2>
          <p className="text-gray-600 mb-6">Your products have been successfully imported</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-md mx-auto mb-6">
            <div className="bg-green-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600">{processedCount}</div>
              <div className="text-sm text-green-700">Products Added</div>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600">0</div>
              <div className="text-sm text-blue-700">Products Updated</div>
            </div>
            <div className="bg-red-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-red-600">{validationResults?.invalidRows || 0}</div>
              <div className="text-sm text-red-700">Skipped</div>
            </div>
          </div>
          
          <div className="flex justify-center space-x-3">
            <button
              onClick={resetUpload}
              className="inline-flex items-center px-6 py-3 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload More Products
            </button>
            <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Eye className="w-4 h-4 mr-2" />
              View Products
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Import Summary</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">File Name:</span>
            <span className="text-gray-900 font-medium">{uploadedFile?.name}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Import Date:</span>
            <span className="text-gray-900 font-medium">{new Date().toLocaleDateString()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Processing Time:</span>
            <span className="text-gray-900 font-medium">2 minutes 34 seconds</span>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-200">
          <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Download Import Report
          </button>
        </div>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (uploadStep) {
      case 1:
        return renderUploadStep();
      case 2:
        return renderValidationStep();
      case 3:
        return renderProcessingStep();
      case 4:
        return renderCompleteStep();
      default:
        return renderUploadStep();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Bulk Product Upload</h1>
            <p className="text-gray-600 mt-1">Import multiple products at once using CSV or Excel files</p>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <FileText className="w-4 h-4 mr-2" />
              View History
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Download Template
            </button>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between">
          {[
            { step: 1, title: 'Upload File', icon: Upload },
            { step: 2, title: 'Validate Data', icon: CheckCircle },
            { step: 3, title: 'Process Import', icon: RefreshCw },
            { step: 4, title: 'Complete', icon: CheckCircle }
          ].map((item, index) => {
            const IconComponent = item.icon;
            const isActive = uploadStep === item.step;
            const isCompleted = uploadStep > item.step;
            
            return (
              <div key={item.step} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                  isCompleted ? 'bg-green-100 text-green-600' :
                  isActive ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'
                }`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${
                    isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-400'
                  }`}>
                    {item.title}
                  </p>
                </div>
                {index < 3 && (
                  <div className={`flex-1 h-0.5 mx-4 ${
                    uploadStep > item.step ? 'bg-green-200' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      {renderStepContent()}
    </div>
  );
};

export default BulkUpload;