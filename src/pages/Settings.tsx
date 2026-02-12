// import { useState } from "react";
// import { useSettings } from "@/hooks/useSettings";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Label } from "@/components/ui/label";
// import { toast } from "sonner";
// import { Check, Server } from "lucide-react";

// const Settings = () => {
//   const { apiUrl, updateApiUrl } = useSettings();
//   const [url, setUrl] = useState(apiUrl);

//   const handleSave = () => {
//     if (!url.trim()) return;
//     updateApiUrl(url.trim());
//     toast.success("API URL updated successfully");
//   };

//   return (
//     <div className="max-w-lg mx-auto space-y-6">
//       <div>
//         <h1 className="text-2xl font-bold">Settings</h1>
//         <p className="text-muted-foreground">Configure your backend API connection.</p>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <Server className="h-5 w-5" />
//             API Configuration
//           </CardTitle>
//           <CardDescription>
//             Set the base URL of your FastAPI backend server.
//           </CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="space-y-2">
//             <Label htmlFor="api-url">Backend URL</Label>
//             <Input
//               id="api-url"
//               type="url"
//               placeholder="http://localhost:8000"
//               value={url}
//               onChange={(e) => setUrl(e.target.value)}
//               className="h-11"
//             />
//             <p className="text-xs text-muted-foreground">
//               Default: http://localhost:8000
//             </p>
//           </div>

//           <Button onClick={handleSave} className="w-full">
//             <Check className="mr-2 h-4 w-4" />
//             Save Settings
//           </Button>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default Settings;
