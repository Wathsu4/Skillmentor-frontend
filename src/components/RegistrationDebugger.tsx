import React, { useState } from "react";
import { useAuth } from "@/contexts/SimpleAuth";

const RegistrationDebugger: React.FC = () => {
  const { registerWithBackend } = useAuth();
  const [formData, setFormData] = useState({
    firstName: "Test",
    lastName: "User",
    email: "test@example.com",
    password: "test123",
    confirmPassword: "test123",
  });
  const [logs, setLogs] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const addLog = (message: string) => {
    setLogs((prev) => [
      ...prev,
      `${new Date().toLocaleTimeString()}: ${message}`,
    ]);
  };

  const handleRegister = async () => {
    setIsLoading(true);
    setLogs([]);

    addLog("Starting registration process...");
    addLog(`Form data: ${JSON.stringify(formData, null, 2)}`);

    try {
      if (!registerWithBackend) {
        addLog("ERROR: registerWithBackend function not available");
        return;
      }

      addLog("Calling registerWithBackend...");
      const result = await registerWithBackend(formData);

      addLog(`Registration result: ${JSON.stringify(result, null, 2)}`);

      if (result.success) {
        addLog("✅ Registration successful!");
      } else {
        addLog(`❌ Registration failed: ${result.message}`);
      }
    } catch (error) {
      addLog(`💥 Exception occurred: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "monospace" }}>
      <h2>Registration Debugger</h2>

      <div style={{ marginBottom: "20px" }}>
        <h3>Form Data:</h3>
        {Object.entries(formData).map(([key, value]) => (
          <div key={key} style={{ marginBottom: "10px" }}>
            <label style={{ display: "inline-block", width: "150px" }}>
              {key}:
            </label>
            <input
              type={key.includes("password") ? "password" : "text"}
              value={value}
              onChange={(e) => handleInputChange(key, e.target.value)}
              style={{ width: "200px", padding: "5px" }}
            />
          </div>
        ))}
      </div>

      <button
        onClick={handleRegister}
        disabled={isLoading}
        style={{
          padding: "10px 20px",
          backgroundColor: isLoading ? "#ccc" : "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: isLoading ? "not-allowed" : "pointer",
        }}
      >
        {isLoading ? "Registering..." : "Test Registration"}
      </button>

      <div style={{ marginTop: "20px" }}>
        <h3>Debug Logs:</h3>
        <div
          style={{
            backgroundColor: "#f8f9fa",
            border: "1px solid #dee2e6",
            borderRadius: "4px",
            padding: "15px",
            maxHeight: "400px",
            overflowY: "auto",
          }}
        >
          {logs.length === 0 ? (
            <em>
              No logs yet. Click "Test Registration" to see debug information.
            </em>
          ) : (
            logs.map((log, index) => (
              <div key={index} style={{ marginBottom: "5px" }}>
                {log}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default RegistrationDebugger;
