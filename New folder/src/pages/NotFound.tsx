
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-lg mx-auto text-center px-6 py-12">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-red-50 rounded-full mb-8">
          <span className="text-5xl font-display font-bold text-brand-navy">404</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Button 
          asChild
          size="lg"
          className="bg-brand-navy hover:bg-brand-darkBlue text-white button-animation"
        >
          <a href="/">
            <Home className="mr-2 h-5 w-5" />
            Return to Home
          </a>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
