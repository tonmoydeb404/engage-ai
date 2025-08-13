import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Key, Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { apiKeyStorage } from "@/lib/storage";

const apiKeySchema = z.object({
  apiKey: z
    .string()
    .min(1, "API key is required")
    .regex(/^AIza[0-9A-Za-z-_]{35}$/, "Invalid Gemini API key format")
});

type ApiKeyFormData = z.infer<typeof apiKeySchema>;

interface ApiKeyFormProps {
  onApiKeySet?: (apiKey: string) => void;
  initialApiKey?: string;
}

export function ApiKeyForm({ onApiKeySet, initialApiKey }: ApiKeyFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);

  const form = useForm<ApiKeyFormData>({
    resolver: zodResolver(apiKeySchema),
    defaultValues: {
      apiKey: initialApiKey || "",
    },
  });

  const onSubmit = async (data: ApiKeyFormData) => {
    setIsLoading(true);
    
    try {
      const success = await apiKeyStorage.setApiKey(data.apiKey);
      
      if (success) {
        toast.success("API key saved successfully!");
        onApiKeySet?.(data.apiKey);
      } else {
        toast.error("Failed to save API key. Please try again.");
      }
    } catch (error) {
      console.error("Error saving API key:", error);
      toast.error("An error occurred while saving the API key.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveKey = async () => {
    setIsLoading(true);
    
    try {
      const success = await apiKeyStorage.removeApiKey();
      
      if (success) {
        form.reset({ apiKey: "" });
        toast.success("API key removed successfully!");
        onApiKeySet?.("");
      } else {
        toast.error("Failed to remove API key. Please try again.");
      }
    } catch (error) {
      console.error("Error removing API key:", error);
      toast.error("An error occurred while removing the API key.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Key className="h-5 w-5" />
          Gemini API Configuration
        </CardTitle>
        <CardDescription>
          Enter your Google Gemini API key to enable AI features
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="apiKey"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>API Key</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type={showApiKey ? "text" : "password"}
                        placeholder="AIza..."
                        {...field}
                        className="pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                        onClick={() => setShowApiKey(!showApiKey)}
                      >
                        {showApiKey ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="flex gap-2 pt-2">
              <Button 
                type="submit" 
                disabled={isLoading}
                className="flex-1"
              >
                {isLoading ? "Saving..." : "Save API Key"}
              </Button>
              
              {initialApiKey && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleRemoveKey}
                  disabled={isLoading}
                >
                  Remove
                </Button>
              )}
            </div>
          </form>
        </Form>
        
        <div className="mt-4 text-xs text-muted-foreground">
          <p>Get your API key from the{" "}
            <a 
              href="https://makersuite.google.com/app/apikey" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Google AI Studio
            </a>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}