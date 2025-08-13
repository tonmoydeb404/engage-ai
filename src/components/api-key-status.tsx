import { useState, useEffect } from "react";
import { CheckCircle, XCircle, Settings } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { apiKeyStorage } from "@/lib/storage";

interface ApiKeyStatusProps {
  onConfigureClick?: () => void;
}

export function ApiKeyStatus({ onConfigureClick }: ApiKeyStatusProps) {
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkApiKeyStatus();
  }, []);

  const checkApiKeyStatus = async () => {
    setIsLoading(true);
    try {
      const hasKey = await apiKeyStorage.hasApiKey();
      setHasApiKey(hasKey);
    } catch (error) {
      console.error("Error checking API key status:", error);
      setHasApiKey(false);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshStatus = () => {
    checkApiKeyStatus();
  };

  if (isLoading) {
    return (
      <Card className="w-full">
        <CardContent className="flex items-center justify-center py-6">
          <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between">
          <span className="text-lg">API Status</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={refreshStatus}
            className="h-8 w-8"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-3 mb-4">
          {hasApiKey ? (
            <>
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div className="flex-1">
                <p className="font-medium text-green-700 dark:text-green-400">
                  API Key Configured
                </p>
                <p className="text-sm text-muted-foreground">
                  Your Gemini API key is ready to use
                </p>
              </div>
            </>
          ) : (
            <>
              <XCircle className="h-5 w-5 text-red-500" />
              <div className="flex-1">
                <p className="font-medium text-red-700 dark:text-red-400">
                  No API Key Found
                </p>
                <p className="text-sm text-muted-foreground">
                  Configure your Gemini API key to get started
                </p>
              </div>
            </>
          )}
        </div>

        <Separator className="my-4" />

        <div className="space-y-2">
          <Button
            onClick={onConfigureClick}
            variant={hasApiKey ? "outline" : "default"}
            className="w-full"
          >
            {hasApiKey ? "Update API Key" : "Configure API Key"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}