import { useEffect, useState } from "react";
import { Toaster } from "sonner";

import { ApiKeyForm } from "@/components/api-key-form";
import { ApiKeyStatus } from "@/components/api-key-status";
import { apiKeyStorage } from "@/lib/storage";

type ViewMode = "status" | "configure";

const App = () => {
  const [viewMode, setViewMode] = useState<ViewMode>("status");
  const [currentApiKey, setCurrentApiKey] = useState<string>("");

  useEffect(() => {
    loadInitialApiKey();
  }, []);

  const loadInitialApiKey = async () => {
    try {
      const apiKey = await apiKeyStorage.getApiKey();
      if (apiKey) {
        setCurrentApiKey(apiKey);
      } else {
        setViewMode("configure");
      }
    } catch (error) {
      console.error("Error loading API key:", error);
      setViewMode("configure");
    }
  };

  const handleApiKeySet = (apiKey: string) => {
    setCurrentApiKey(apiKey);
    if (apiKey) {
      setViewMode("status");
    }
  };

  const handleConfigureClick = () => {
    setViewMode("configure");
  };

  const handleBackToStatus = () => {
    setViewMode("status");
  };

  return (
    <div className="w-[400px] min-h-[500px] p-4 bg-background">
      <div className="space-y-4">
        <header className="text-center">
          <h1 className="text-xl font-bold">Engage AI</h1>
          <p className="text-sm text-muted-foreground">
            AI-powered browser extension
          </p>
        </header>

        <main>
          {viewMode === "status" ? (
            <div className="space-y-4">
              <ApiKeyStatus onConfigureClick={handleConfigureClick} />

              {currentApiKey && (
                <div className="text-center">
                  <button
                    onClick={handleConfigureClick}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Need to update your API key?
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <ApiKeyForm
                onApiKeySet={handleApiKeySet}
                initialApiKey={currentApiKey}
              />

              {currentApiKey && (
                <div className="text-center">
                  <button
                    onClick={handleBackToStatus}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    ← Back to status
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      <Toaster position="top-center" expand={false} richColors closeButton />
    </div>
  );
};

export default App;
