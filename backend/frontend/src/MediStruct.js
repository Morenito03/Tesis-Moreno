import React, { useState } from "react";
import { uploadDocument, askPhi } from "./apiService";

const MediStruct = () => {
  const [message, setMessage] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [response, setResponse] = useState("");

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    setUploadedFile(file);
  };

  const handleSendMessage = async () => {
    if (!message.trim() && !uploadedFile) {
      alert("Escribe un mensaje o sube un archivo antes de enviar.");
      return;
    }

    try {
      if (uploadedFile) {
        const uploadResponse = await uploadDocument(uploadedFile);
        console.log("Archivo subido:", uploadResponse);
      }

      if (message.trim()) {
        const response = await askPhi(message);
        setResponse(response.respuesta);
      }
    } catch (error) {
      console.error("Error al procesar la solicitud:", error);
      setResponse("Error al obtener respuesta.");
    }

    setMessage("");
    setUploadedFile(null);
  };

  return (
    <div>
      <h1>MediStruct</h1>
      <textarea
        placeholder="Escribe tu mensaje aquí..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <input type="file" onChange={handleFileUpload} />
      <button onClick={handleSendMessage}>Enviar</button>
      <p>Respuesta: {response}</p>
    </div>
  );
};

export default MediStruct;
