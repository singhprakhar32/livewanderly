import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Smartphone, 
  Shield, 
  Bell, 
  Video, 
  MapPin, 
  Users,
  Apple,
  PlayCircle
} from "lucide-react";

const AppDownload = () => {
  return (
    <section className="py-20 bg-gradient-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <Badge className="bg-white/20 text-white border-white/30 mb-6">
              <Smartphone className="h-4 w-4 mr-2" />
              Mobile App Available
            </Badge>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Take Your Adventures
              <span className="block">Anywhere You Go</span>
            </h2>
            
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Download our mobile app for iOS and Android to access all features, get real-time notifications, 
              and stay connected with your travel community wherever you are.
            </p>

            {/* App Store Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button variant="app" size="lg" className="bg-white text-primary hover:bg-white/90 flex items-center gap-3">
                <Apple className="h-6 w-6" />
                <div className="text-left">
                  <div className="text-xs text-muted-foreground">Download on the</div>
                  <div className="font-semibold">App Store</div>
                </div>
              </Button>
              
              <Button variant="app" size="lg" className="bg-white text-primary hover:bg-white/90 flex items-center gap-3">
                <PlayCircle className="h-6 w-6" />
                <div className="text-left">
                  <div className="text-xs text-muted-foreground">Get it on</div>
                  <div className="font-semibold">Google Play</div>
                </div>
              </Button>
            </div>

            {/* App Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Video className="h-5 w-5 text-white" />
                </div>
                <span className="text-white">Live Video Verification</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Bell className="h-5 w-5 text-white" />
                </div>
                <span className="text-white">Real-time Notifications</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <span className="text-white">Live Location Sharing</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <span className="text-white">Family Safety Features</span>
              </div>
            </div>
          </div>

          {/* Right Content - App Features Cards */}
          <div className="space-y-6">
            <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-elevated">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Advanced Verification</h3>
                    <p className="text-muted-foreground mb-4">
                      Live video verification similar to security apps ensures your safety and authenticity.
                    </p>
                    <Badge variant="outline">Security First</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-elevated">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <Users className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Family Safety Sharing</h3>
                    <p className="text-muted-foreground mb-4">
                      Share your travel itinerary, location, and experiences with family members for peace of mind.
                    </p>
                    <Badge variant="outline">Family Features</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-elevated">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Bell className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Smart Notifications</h3>
                    <p className="text-muted-foreground mb-4">
                      Get alerts about your bookings, new experiences, and travel buddy requests.
                    </p>
                    <Badge variant="outline">Stay Connected</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;