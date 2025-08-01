'use client';
import axios from 'axios';
import { useState } from 'react';

import toast from 'react-hot-toast';
import { AiOutlineUpload, AiOutlineClose, AiOutlineExclamationCircle } from 'react-icons/ai';

const UploadFile = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleFileChange = (selectedFile) => {
    const allowedTypes = ['text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'];
    
    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Only CSV, XLSX or XLS files are allowed');
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setErrorMessage('');
  };

  const handleSubmit = async () => {
    if (!file) {
      setError('Please select a file');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      setLoading(true);
      setErrorMessage('');
      
      const res = await axios.post('http://localhost:5000/api/task/upload-tasks', formData);
      console.log(res?.data)
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('Tasks uploaded successfully!');
      setFile(null);
    } catch (error) {
      setErrorMessage(error?.response?.data?.error);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <AiOutlineUpload className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Upload Tasks</h2>
        <p className="text-gray-500 mt-1">CSV, XLSX or XLS files</p>
      </div>

      <div className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-all ${
        file ? 'border-green-400 bg-green-50' : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
      }`}>
        <input
          type="file"
          accept=".csv, .xlsx, .xls"
          onChange={(e) => e.target.files[0] && handleFileChange(e.target.files[0])}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        {!file ? (
          <div>
            <AiOutlineUpload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 font-medium">Drop file here or click to browse</p>
          </div>
        ) : (
          <div className="flex items-center justify-between bg-white rounded-lg p-3 border">
            <span className="text-gray-700 font-medium truncate">{file.name}</span>
            <button
              onClick={() => { setFile(null); setError(''); }}
              className="text-red-500 hover:bg-red-50 p-1 rounded"
            >
              <AiOutlineClose className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {errorMessage && (
        <div className="flex items-center gap-2 mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <AiOutlineExclamationCircle className="w-4 h-4 text-red-500" />
          <span className="text-red-700 text-sm">{errorMessage}</span>
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={loading || !file}
        className={`w-full mt-6 py-3 px-4 rounded-xl font-semibold transition-all ${
          loading || !file
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg transform hover:scale-105'
        }`}
      >
        {loading ? (
          <div className="flex items-center justify-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Uploading...
          </div>
        ) : (
          'Upload & Distribute'
        )}
      </button>
    </div>
  );
};

export default UploadFile;