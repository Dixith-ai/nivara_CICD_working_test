import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Upload, Camera, Image as ImageIcon, X, CheckCircle, AlertCircle, Loader2, Lock, Sparkles } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { getRemainingTrials, canUseTrial, recordTrial } from "@/lib/trialTracker";
import { analyzeImage, type AnalysisResult } from "@/lib/mlAnalysis";
import { scansAPI } from "@/lib/api";
import { toast } from "@/hooks/use-toast";

const Demo = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [remainingTrials, setRemainingTrials] = useState(3);
  const [canUse, setCanUse] = useState(true);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    setIsAuthenticated(!!token);
  }, []);

  useEffect(() => {
    // Fetch trial count on mount (user is logged in since this is a protected route)
    const fetchTrialCount = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (token) {
          // User is logged in - fetch from backend
          const data = await scansAPI.getTrialCount();
          setRemainingTrials(data.remaining);
          setCanUse(data.canUse);
        }
      } catch (error) {
        console.error('Failed to fetch trial count:', error);
        // On error, assume no trials remaining (conservative approach)
        setRemainingTrials(0);
        setCanUse(false);
      }
    };
    fetchTrialCount();
  }, []);

  useEffect(() => {
    return () => {
      // Cleanup camera stream on unmount
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [cameraStream]);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const canUseTrialCheck = await canUseTrial();
      if (!canUseTrialCheck) {
        toast({
          title: "Trial Limit Reached",
          description: "You have used all 3 free trials. Please sign up for full access.",
          variant: "destructive",
        });
        return;
      }

      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid File",
          description: "Please select an image file.",
          variant: "destructive",
        });
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setImageFile(file);
        setAnalysisResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraClick = async () => {
    const canUseTrialCheck = await canUseTrial();
    if (!canUseTrialCheck) {
      toast({
        title: "Trial Limit Reached",
        description: "You have used all 3 free trials. Please sign up for full access.",
        variant: "destructive",
      });
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' } // Use back camera if available
      });
      setCameraStream(stream);
      setShowCamera(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      toast({
        title: "Camera Access Denied",
        description: "Please allow camera access to take a photo.",
        variant: "destructive",
      });
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], 'captured-image.jpg', { type: 'image/jpeg' });
            setImageFile(file);
            setSelectedImage(canvas.toDataURL('image/jpeg'));
            setAnalysisResult(null);
            stopCamera();
          }
        }, 'image/jpeg', 0.95);
      }
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
      setShowCamera(false);
    }
  };

  const handleAnalyze = async () => {
    if (!imageFile) return;

    const canUseTrialCheck = await canUseTrial();
    if (!canUseTrialCheck) {
      toast({
        title: "Trial Limit Reached",
        description: "You have used all 3 free trials. Please sign up for full access.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      // Save to database and run ML analysis on backend
      const token = localStorage.getItem('authToken');
      if (token && imageFile) {
        try {
          // Backend will handle ML analysis
          const scanData = await scansAPI.createScan(imageFile, null, true);
          console.log('Scan created successfully:', scanData);
          setAnalysisResult(scanData.analysisResult);
          
          const trialData = await scansAPI.getTrialCount();
          setRemainingTrials(trialData.remaining);
          setCanUse(trialData.canUse);
          
          // Notify other tabs/pages that a scan was created
          localStorage.setItem('scanCreated', Date.now().toString());
          
          toast({
            title: "Scan Saved",
            description: "Your scan has been saved to your profile.",
          });
        } catch (err) {
          console.error('Failed to save scan:', err);
          // Fallback: try frontend analysis if backend fails
          try {
            const result = await analyzeImage(imageFile);
            setAnalysisResult(result);
            await recordTrial(selectedImage?.substring(0, 100) || '', result);
            const remaining = await getRemainingTrials();
            setRemainingTrials(remaining);
            setCanUse(remaining > 0);
          } catch (fallbackErr) {
            throw err; // Throw original error
          }
        }
      } else {
        // Not logged in - use frontend analysis (fallback)
        const result = await analyzeImage(imageFile);
        setAnalysisResult(result);
        await recordTrial(selectedImage?.substring(0, 100) || '', result);
        const remaining = await getRemainingTrials();
        setRemainingTrials(remaining);
        setCanUse(remaining > 0);
      }

      toast({
        title: "Analysis Complete",
        description: "Your image has been analyzed successfully.",
      });
    } catch (error: any) {
      toast({
        title: "Analysis Failed",
        description: error.message || "An error occurred while analyzing the image.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setImageFile(null);
    setAnalysisResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case 'high':
        return 'text-red-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-green-600';
      default:
        return 'text-muted-foreground';
    }
  };

  const getSeverityBgColor = (severity?: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-50 border-red-200';
      case 'medium':
        return 'bg-yellow-50 border-yellow-200';
      case 'low':
        return 'bg-green-50 border-green-200';
      default:
        return 'bg-muted';
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12 relative">
            <div className="absolute inset-0 gradient-hero opacity-20 blur-3xl" />
            <div className="relative z-10">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/20 shadow-soft mb-6">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-sm font-medium text-primary">AI-Powered Analysis</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                Try NIVARA Free Demo
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-6">
                Experience our advanced skin analysis technology. Upload an image or capture one with your camera to get instant insights.
              </p>
              
              {/* Trial Counter */}
              <div className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm px-6 py-3 rounded-full border border-primary/20 shadow-soft">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold">
                  {remainingTrials} {remainingTrials === 1 ? 'trial' : 'trials'} remaining
                </span>
              </div>
            </div>
          </div>

          {/* Trial Limit Alert */}
          {!canUse && (
            <Alert className="mb-8 border-yellow-500 bg-yellow-50">
              <AlertCircle className="h-4 w-4 text-yellow-600" />
              <AlertTitle className="text-yellow-800">Trial Limit Reached</AlertTitle>
              <AlertDescription className="text-yellow-700">
                You've used all 3 free trials. <a href="/signup" className="underline font-semibold">Sign up</a> to get unlimited access to NIVARA's skin analysis features.
              </AlertDescription>
            </Alert>
          )}

          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column - Image Upload/Analysis */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upload or Capture Image</CardTitle>
                  <CardDescription>
                    Select an image from your device or use your camera to capture one.
                    {!isAuthenticated && (
                      <span className="block mt-2 text-sm text-muted-foreground">
                        You have <strong>{remainingTrials}</strong> free trial{remainingTrials !== 1 ? 's' : ''} remaining.
                        {remainingTrials === 0 && (
                          <span className="block mt-1">
                            <Link to="/signup" className="text-primary hover:underline">
                              Sign up
                            </Link>{" "}
                            for unlimited access.
                          </span>
                        )}
                      </span>
                    )}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {!selectedImage && !showCamera && (
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <Button
                          onClick={() => fileInputRef.current?.click()}
                          disabled={!canUse}
                          className="flex-1"
                          variant="outline"
                        >
                          <Upload className="mr-2 h-4 w-4" />
                          Upload Image
                        </Button>
                        <Button
                          onClick={handleCameraClick}
                          disabled={!canUse}
                          className="flex-1"
                          variant="outline"
                        >
                          <Camera className="mr-2 h-4 w-4" />
                          Use Camera
                        </Button>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                    </div>
                  )}

                  {showCamera && (
                    <div className="space-y-4">
                      <div className="relative aspect-square bg-black rounded-lg overflow-hidden">
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          className="w-full h-full object-cover"
                        />
                        <canvas ref={canvasRef} className="hidden" />
                      </div>
                      <div className="flex gap-4">
                        <Button
                          onClick={capturePhoto}
                          className="flex-1"
                        >
                          <Camera className="mr-2 h-4 w-4" />
                          Capture Photo
                        </Button>
                        <Button
                          onClick={stopCamera}
                          variant="outline"
                          className="flex-1"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}

                  {selectedImage && !showCamera && (
                    <div className="space-y-4">
                      <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
                        <img
                          src={selectedImage}
                          alt="Selected"
                          className="w-full h-full object-contain"
                        />
                        <Button
                          onClick={handleReset}
                          variant="destructive"
                          size="icon"
                          className="absolute top-2 right-2"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      <Button
                        onClick={handleAnalyze}
                        disabled={isAnalyzing || !canUse}
                        className="w-full"
                        size="lg"
                      >
                        {isAnalyzing ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <ImageIcon className="mr-2 h-4 w-4" />
                            Analyze Image
                          </>
                        )}
                      </Button>
                    </div>
                  )}

                  {isAnalyzing && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Processing image...</span>
                        <span>This may take a few seconds</span>
                      </div>
                      <Progress value={undefined} className="h-2" />
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Results */}
            <div className="space-y-6">
              {analysisResult ? (
                <Card className={getSeverityBgColor(analysisResult.severity)}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className={`h-5 w-5 ${getSeverityColor(analysisResult.severity)}`} />
                      Analysis Results
                    </CardTitle>
                    <CardDescription>
                      Analysis completed at {new Date(analysisResult.timestamp).toLocaleTimeString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Top Predictions */}
                    <div>
                      <h3 className="font-semibold mb-3">Predictions</h3>
                      {analysisResult.predictions && analysisResult.predictions.length > 0 ? (
                        <div className="space-y-3">
                          {analysisResult.predictions.slice(0, 3).map((prediction, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
                              <span className="font-medium">{prediction.condition}</span>
                              <div className="flex items-center gap-2">
                                <Progress 
                                  value={prediction.confidence * 100} 
                                  className="w-24 h-2"
                                />
                                <span className="text-sm font-semibold w-12 text-right">
                                  {(prediction.confidence * 100).toFixed(1)}%
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="p-4 bg-muted rounded-lg text-center text-muted-foreground">
                          <AlertCircle className="w-6 h-6 mx-auto mb-2 opacity-50" />
                          <p className="text-sm">No predictions available</p>
                          <p className="text-xs mt-1">ML model may not be loaded or analysis failed</p>
                        </div>
                      )}
                    </div>

                    {/* Recommendations */}
                    <div>
                      <h3 className="font-semibold mb-3">Recommendations</h3>
                      {analysisResult.recommendations && analysisResult.recommendations.length > 0 ? (
                        <ul className="space-y-2">
                          {analysisResult.recommendations.map((rec, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="p-4 bg-muted rounded-lg text-center text-muted-foreground">
                          <p className="text-sm">No recommendations available</p>
                        </div>
                      )}
                    </div>

                    {/* Disclaimer */}
                    <Alert>
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription className="text-xs">
                        This analysis is for informational purposes only and should not replace professional medical advice. 
                        Consult with a healthcare professional for accurate diagnosis and treatment.
                      </AlertDescription>
                    </Alert>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Analysis Results</CardTitle>
                    <CardDescription>
                      Your analysis results will appear here after you upload and analyze an image
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                      <ImageIcon className="h-12 w-12 mb-4 opacity-50" />
                      <p>No analysis yet</p>
                      <p className="text-sm mt-2">Upload an image to get started</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Info Section */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary font-bold">1</span>
                  </div>
                  <h3 className="font-semibold mb-2">Upload or Capture</h3>
                  <p className="text-sm text-muted-foreground">
                    Select an image from your device or use your camera to capture a photo
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary font-bold">2</span>
                  </div>
                  <h3 className="font-semibold mb-2">AI Analysis</h3>
                  <p className="text-sm text-muted-foreground">
                    Our advanced ML model analyzes your image using medical-grade algorithms
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary font-bold">3</span>
                  </div>
                  <h3 className="font-semibold mb-2">Get Insights</h3>
                  <p className="text-sm text-muted-foreground">
                    Receive detailed predictions and personalized recommendations
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Demo;

