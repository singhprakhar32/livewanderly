import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { 
  MapPin, 
  Home, 
  Compass, 
  Users, 
  Star, 
  Shield, 
  Camera,
  Wine,
  Mountain,
  Waves,
  Utensils,
  Music
} from "lucide-react";
import localGuidesImage from "@/assets/local-guides.jpg";
import homestayImage from "@/assets/homestay.jpg";
import experiencesImage from "@/assets/experiences.jpg";

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Everything You Need for
            <span className="block text-primary">Authentic Travel</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From local guides to unique stays, discover a world of authentic experiences tailored just for you.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {/* Local Guides */}
          <Card className="group hover:shadow-elevated transition-all duration-300 bg-gradient-card border-border">
            <CardHeader className="pb-4">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={localGuidesImage}
                  alt="Local guide showing tourists around"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-primary text-primary-foreground">
                    <MapPin className="h-3 w-3 mr-1" />
                    Local Guides
                  </Badge>
                </div>
              </div>
              <CardTitle className="text-2xl">Connect with Local Guides</CardTitle>
              <CardDescription className="text-base">
                Discover hidden gems and authentic experiences with verified local experts who know their cities inside out.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Shield className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm">Verified local experts</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Star className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm">Personalized experiences</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Camera className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm">Cultural immersion</span>
              </div>
              <Button variant="outline" className="w-full mt-4">
                Find Local Guides
              </Button>
            </CardContent>
          </Card>

          {/* Homestays & Accommodations */}
          <Card className="group hover:shadow-elevated transition-all duration-300 bg-gradient-card border-border">
            <CardHeader className="pb-4">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={homestayImage}
                  alt="Beautiful homestay accommodation"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-accent text-accent-foreground">
                    <Home className="h-3 w-3 mr-1" />
                    Homestays
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-card/90 backdrop-blur-sm rounded-lg p-3">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/api/placeholder/32/32" />
                        <AvatarFallback>MH</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="text-sm font-medium">Maria & Family</div>
                        <div className="text-xs text-muted-foreground">Your local hosts</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <CardTitle className="text-2xl">Unique Accommodations</CardTitle>
              <CardDescription className="text-base">
                Stay with local families, vacation rentals, or boutique hotels for an authentic and memorable experience.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="text-sm font-medium">Accommodation Types:</div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Local Room Stays</Badge>
                  <Badge variant="outline">Vacation Rentals</Badge>
                  <Badge variant="outline">Resorts & Hotels</Badge>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                Browse Stays
              </Button>
            </CardContent>
          </Card>

          {/* Local Experiences */}
          <Card className="group hover:shadow-elevated transition-all duration-300 bg-gradient-card border-border">
            <CardHeader className="pb-4">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={experiencesImage}
                  alt="Diverse local experiences"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-primary text-primary-foreground">
                    <Compass className="h-3 w-3 mr-1" />
                    Experiences
                  </Badge>
                </div>
              </div>
              <CardTitle className="text-2xl">Local Experiences</CardTitle>
              <CardDescription className="text-base">
                Immerse yourself in authentic local culture with curated experiences led by passionate locals.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-2">
                <div className="text-center p-2">
                  <Utensils className="h-6 w-6 mx-auto text-primary mb-1" />
                  <span className="text-xs">Cooking</span>
                </div>
                <div className="text-center p-2">
                  <Wine className="h-6 w-6 mx-auto text-primary mb-1" />
                  <span className="text-xs">Wine Tours</span>
                </div>
                <div className="text-center p-2">
                  <Mountain className="h-6 w-6 mx-auto text-primary mb-1" />
                  <span className="text-xs">Hiking</span>
                </div>
                <div className="text-center p-2">
                  <Music className="h-6 w-6 mx-auto text-primary mb-1" />
                  <span className="text-xs">Dancing</span>
                </div>
                <div className="text-center p-2">
                  <Waves className="h-6 w-6 mx-auto text-primary mb-1" />
                  <span className="text-xs">Beach</span>
                </div>
                <div className="text-center p-2">
                  <Camera className="h-6 w-6 mx-auto text-primary mb-1" />
                  <span className="text-xs">Tours</span>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                Explore Experiences
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Travel Buddy Feature */}
        <Card className="max-w-4xl mx-auto bg-gradient-hero text-white border-0 shadow-hero">
          <CardContent className="p-8 md:p-12 text-center">
            <Users className="h-16 w-16 mx-auto mb-6 text-white" />
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Find Your Travel Buddy</h3>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Connect with like-minded travelers, share experiences, and explore the world together. Make new friends and create lasting memories.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="app" size="lg" className="bg-white text-primary hover:bg-white/90">
                Find Travel Partners
              </Button>
              <Button variant="ghost" size="lg" className="text-white border-white hover:bg-white/10">
                Learn More
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default FeaturesSection;