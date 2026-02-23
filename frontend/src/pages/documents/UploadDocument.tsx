import React, { useState } from 'react';
import { Upload, X, Check, Search, Trash2, FileText, CloudUpload } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';

const DEPARTMENTS = [
  'Engineering',
  'Manufacturing',
  'Quality Control',
  'Supply Chain',
  'Research & Development',
];

const UploadDocumentContent: React.FC = () => {
  const { isDark } = useAppSelector((s) => s.theme);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [fileName, setFileName] = useState('');
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDepartmentDropdown, setShowDepartmentDropdown] = useState(false);

  const filteredDepartments = DEPARTMENTS.filter(dept =>
    dept.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setSelectedFiles(prev => [...prev, ...newFiles]);
      
      // Auto-set name for single file if not set
      if (newFiles.length === 1 && selectedFiles.length === 0 && !fileName) {
        setFileName(newFiles[0].name.replace(/\.[^/.]+$/, ''));
      }
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files);
      setSelectedFiles(prev => [...prev, ...newFiles]);
      
      if (newFiles.length === 1 && selectedFiles.length === 0 && !fileName) {
        setFileName(newFiles[0].name.replace(/\.[^/.]+$/, ''));
      }
    }
  };

  const toggleDepartment = (dept: string) => {
    setSelectedDepartments(prev =>
      prev.includes(dept) ? prev.filter(d => d !== dept) : [...prev, dept]
    );
  };

  const removeDepartment = (dept: string) => {
    setSelectedDepartments(prev => prev.filter(d => d !== dept));
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFiles.length === 0 || selectedDepartments.length === 0) {
      alert('Please select files and departments');
      return;
    }
    
    if (selectedFiles.length === 1 && !fileName) {
      alert('Please enter a document name');
      return;
    }

    // TODO: Implement actual upload logic
    
    alert(`${selectedFiles.length} document(s) uploaded successfully!`);
    handleReset();
  };

  const handleReset = () => {
    setSelectedFiles([]);
    setFileName('');
    setSelectedDepartments([]);
    setSearchTerm('');
    setShowDepartmentDropdown(false);
  };

  const isSingleFile = selectedFiles.length === 1;
  const totalSize = selectedFiles.reduce((acc, file) => acc + file.size, 0);

  return (
    <div className={`h-[calc(100vh-4rem)] overflow-hidden ${isDark ? 'text-white' : 'text-gray-900'}`}>
      {/* Main Content */}
      <div className="h-full overflow-y-auto">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {/* Header Section */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-3 rounded-xl ${isDark ? 'bg-blue-600/10' : 'bg-blue-50'}`}>
                  <CloudUpload className={`h-8 w-8 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div>
                  <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Upload Documents
                  </h1>
                  <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Upload single or multiple documents to share across departments
                  </p>
                </div>
              </div>
            </div>

            {/* Upload Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - File Upload & Name */}
                <div className="lg:col-span-2 space-y-6">
                  {/* File Upload Area */}
                  <div
                    className={`
                      rounded-2xl border transition-all shadow-sm hover:shadow-md
                      ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}
                    `}
                  >
                    <div className="p-8">
                      <label className={`block text-base font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
                        <span className={`w-2 h-2 rounded-full ${isDark ? 'bg-blue-500' : 'bg-blue-600'}`}></span>
                        Select Files *
                      </label>
                      <div
                        className={`
                          relative border-2 border-dashed rounded-2xl p-16 text-center transition-all cursor-pointer
                          ${dragActive
                            ? isDark ? 'border-blue-500 bg-blue-500/10 scale-[1.01] shadow-lg shadow-blue-500/25' : 'border-blue-500 bg-blue-50 scale-[1.01] shadow-lg shadow-blue-500/15'
                            : isDark ? 'border-gray-700 hover:border-gray-600 hover:bg-gray-800/50' : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/50'
                          }
                        `}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                      >
                        <input
                          type="file"
                          multiple
                          onChange={handleFileChange}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          accept=".pdf,.doc,.docx,.txt,.xlsx,.xls"
                        />
                        <div className={`inline-flex items-center justify-center h-24 w-24 rounded-2xl mb-6 ${
                          isDark ? 'bg-gradient-to-br from-gray-800 to-gray-700' : 'bg-gradient-to-br from-blue-50 to-indigo-50'
                        }`}>
                          <Upload className={`h-12 w-12 ${dragActive ? 'text-blue-500 animate-bounce' : isDark ? 'text-gray-400' : 'text-blue-500'}`} />
                        </div>
                        <p className={`text-xl font-bold mb-3 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
                          Drop files here or click to browse
                        </p>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          Supports: PDF, DOC, DOCX, TXT, XLSX, XLS
                        </p>
                        <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                          Multiple files allowed • Max 50MB per file
                        </p>
                      </div>
                    </div>

                    {/* Selected Files List */}
                    {selectedFiles.length > 0 && (
                      <div className={`border-t p-8 ${isDark ? 'border-gray-800 bg-gray-900/50' : 'border-gray-200 bg-gray-50/50'}`}>
                        <div className="flex items-center justify-between mb-5">
                          <h3 className={`text-base font-bold flex items-center gap-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
                            <FileText className="h-5 w-5" />
                            Selected Files ({selectedFiles.length})
                          </h3>
                          <button
                            type="button"
                            onClick={() => setSelectedFiles([])}
                            className={`text-xs font-semibold px-4 py-2 rounded-lg transition-all ${
                              isDark ? 'text-red-400 hover:bg-red-500/10 border border-red-500/20' : 'text-red-600 hover:bg-red-50 border border-red-200'
                            }`}
                          >
                            Clear All
                          </button>
                        </div>
                        <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                          {selectedFiles.map((file, index) => (
                            <div
                              key={index}
                              className={`flex items-center gap-4 p-4 rounded-xl transition-all group ${
                                isDark ? 'bg-gray-800 hover:bg-gray-750 border border-gray-700' : 'bg-white hover:bg-gray-50 border border-gray-200 shadow-sm'
                              }`}
                            >
                              <div className={`p-3 rounded-lg ${isDark ? 'bg-blue-600/10' : 'bg-blue-50'}`}>
                                <FileText className={`h-6 w-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className={`text-sm font-semibold truncate ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>
                                  {file.name}
                                </p>
                                <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                                  {(file.size / 1024 / 1024).toFixed(2)} MB
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFile(index)}
                                className={`p-2.5 rounded-lg transition-all opacity-0 group-hover:opacity-100 ${
                                  isDark ? 'hover:bg-gray-700 text-gray-400 hover:text-red-400' : 'hover:bg-red-50 text-gray-500 hover:text-red-600'
                                }`}
                              >
                                <Trash2 className="h-5 w-5" />
                              </button>
                            </div>
                          ))}
                        </div>
                        <div className={`mt-5 pt-5 border-t flex items-center justify-between ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                          <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            Total Size:
                          </p>
                          <p className={`text-base font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                            {(totalSize / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Document Name - Only for Single File */}
                  {isSingleFile && (
                    <div
                  className={`
                    rounded-2xl border p-8 transition-all shadow-sm hover:shadow-md
                    ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}
                  `}
                >
                  <label htmlFor="fileName" className={`block text-base font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
                    <span className={`w-2 h-2 rounded-full ${isDark ? 'bg-blue-500' : 'bg-blue-600'}`}></span>
                    Document Name *
                  </label>
                  <input
                    type="text"
                    id="fileName"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    placeholder="Enter document name"
                    className={`
                      w-full px-5 py-4 rounded-xl border-2 transition-all text-base
                      ${isDark
                        ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-blue-500 focus:bg-gray-750'
                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:bg-white'
                      }
                      focus:outline-none focus:ring-4 focus:ring-blue-500/20
                    `}
                  />
                </div>
                )}
                </div>

                {/* Right Column - Department Selection */}
                <div className="space-y-6">
              <div
                className={`
                  rounded-2xl border p-8 transition-all shadow-sm hover:shadow-md
                  ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}
                `}
              >
                <label className={`block text-base font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
                  <span className={`w-2 h-2 rounded-full ${isDark ? 'bg-blue-500' : 'bg-blue-600'}`}></span>
                  Select Departments *
                </label>

                {/* Search Input */}
                <div className="relative mb-5">
                  <Search className={`absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onFocus={() => setShowDepartmentDropdown(true)}
                    placeholder="Search departments..."
                    className={`
                      w-full pl-12 pr-5 py-4 rounded-xl border-2 transition-all text-base
                      ${isDark
                        ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-blue-500 focus:bg-gray-750'
                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:bg-white'
                      }
                      focus:outline-none focus:ring-4 focus:ring-blue-500/20
                    `}
                  />
                </div>

                {/* Dropdown */}
                {showDepartmentDropdown && filteredDepartments.length > 0 && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowDepartmentDropdown(false)}
                    />
                    <div className={`
                      relative z-20 rounded-xl border shadow-xl max-h-72 overflow-y-auto mb-5 
                      ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}
                    `}>
                      {filteredDepartments.map((dept) => {
                        const isSelected = selectedDepartments.includes(dept);
                        return (
                          <button
                            key={dept}
                            type="button"
                            onClick={() => {
                              toggleDepartment(dept);
                              setSearchTerm('');
                            }}
                            className={`
                              w-full px-5 py-4 text-left transition-all flex items-center justify-between group
                              ${isSelected
                                ? isDark ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-50 text-blue-700'
                                : isDark ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-50 text-gray-700'
                              }
                            `}
                          >
                            <span className="font-semibold text-sm">{dept}</span>
                            {isSelected && <Check className="h-5 w-5 text-blue-500" />}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {/* Selected Department Tags */}
                {selectedDepartments.length > 0 && (
                  <div className="space-y-3">
                    <p className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      Selected ({selectedDepartments.length})
                    </p>
                    <div className="space-y-2.5">
                      {selectedDepartments.map((dept) => (
                        <div
                          key={dept}
                          className={`
                            flex items-center justify-between p-4 rounded-xl transition-all group
                            ${isDark ? 'bg-blue-600/10 border border-blue-500/20 hover:border-blue-500/40' : 'bg-blue-50 border border-blue-200 hover:border-blue-300'}
                          `}
                        >
                          <span className={`text-sm font-bold ${isDark ? 'text-blue-400' : 'text-blue-700'}`}>
                            {dept}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeDepartment(dept)}
                            className={`p-1.5 rounded-lg transition-all ${
                              isDark ? 'hover:bg-blue-500/20 text-blue-400 hover:text-blue-300' : 'hover:bg-blue-100 text-blue-600 hover:text-blue-700'
                            }`}
                          >
                            <X className="h-5 w-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Summary Card */}
              <div
                className={`
                  rounded-2xl border p-8 transition-all shadow-sm hover:shadow-md
                  ${isDark ? 'bg-gradient-to-br from-gray-900 to-gray-800 border-gray-800' : 'bg-gradient-to-br from-white to-gray-50 border-gray-200'}
                `}
              >
                <h3 className={`text-base font-bold mb-6 flex items-center gap-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
                  <span className={`w-2 h-2 rounded-full ${isDark ? 'bg-blue-500' : 'bg-blue-600'}`}></span>
                  Upload Summary
                </h3>
                <div className="space-y-5">
                  <div className="flex justify-between items-center">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Files:</span>
                    <span className={`text-lg font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                      {selectedFiles.length}
                    </span>
                  </div>
                  <div className={`h-px ${isDark ? 'bg-gray-800' : 'bg-gray-200'}`} />
                  <div className="flex justify-between items-center">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Departments:</span>
                    <span className={`text-lg font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                      {selectedDepartments.length}
                    </span>
                  </div>
                  <div className={`h-px ${isDark ? 'bg-gray-800' : 'bg-gray-200'}`} />
                  <div className="flex justify-between items-center">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Size:</span>
                    <span className={`text-lg font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                      {(totalSize / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                </div>
              </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 justify-end pt-8">
                <button
                  type="button"
                  onClick={handleReset}
                  className={`
                    px-8 py-4 rounded-xl font-bold text-base transition-all
                    ${isDark
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border-2 border-gray-700 hover:border-gray-600 hover:shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-300 hover:border-gray-400 hover:shadow-lg'
                    }
                  `}
                >
                  Reset
                </button>
                <button
                  type="submit"
                  disabled={
                    selectedFiles.length === 0 ||
                    selectedDepartments.length === 0 ||
                    (isSingleFile && !fileName)
                  }
                  className={`
                    px-10 py-4 rounded-xl font-bold text-base transition-all
                    ${selectedFiles.length === 0 ||
                    selectedDepartments.length === 0 ||
                    (isSingleFile && !fileName)
                      ? isDark
                        ? 'bg-gray-800 text-gray-600 cursor-not-allowed border-2 border-gray-800'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed border-2 border-gray-200'
                      : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/25 border-2 border-blue-600 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-[1.02]'
                    }
                  `}
                >
                  Upload {selectedFiles.length > 0 ? `${selectedFiles.length} Document${selectedFiles.length > 1 ? 's' : ''}` : 'Documents'}
                </button>
              </div>
            </form>
          </div>
        </div>
    </div>
  );
};

const UploadDocument: React.FC = () => <UploadDocumentContent />;

export default UploadDocument;
