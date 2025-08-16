// src/components/UploadComponent.js
import React, { useState } from 'react';
import { uploadDocument } from '../apiService';

const UploadComponent = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');

  // Maneja el cambio de archivo
  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  // Maneja la carga del archivo
  const handleUpload = async () => {
    try {
      const response = await uploadDocument(file);
      setMessage(response.message);
    } catch (error) {
      setMessage('Error uploading document');
    }
  };

  return (
    <div>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>
      <p>{message}</p>
    </div>
  );
};

export default UploadComponent;
