import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, MapPin, Search, Users } from "lucide-react";
import heroImage from "@/assets/hero-travel.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Travelers exploring destinations"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-accent/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Discover Authentic
            <span className="block bg-gradient-to-r from-primary-glow to-accent bg-clip-text text-transparent">
              Travel Experiences
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Connect with local guides, find unique homestays, and create unforgettable memories with authentic cultural experiences.
          </p>

          {/* Search Form */}
          <div className="bg-card/95 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-elevated max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Destination
                </label>
                <Input placeholder="Where do you want to go?" className="border-border" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Check-in
                </label>
                <Input type="date" className="border-border" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Guests
                </label>
                <Select>
                  <SelectTrigger className="border-border">
                    <SelectValue placeholder="Select guests" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Guest</SelectItem>
                    <SelectItem value="2">2 Guests</SelectItem>
                    <SelectItem value="3">3 Guests</SelectItem>
                    <SelectItem value="4">4 Guests</SelectItem>
                    <SelectItem value="5">5+ Guests</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Experience Type
                </label>
                <Select>
                  <SelectTrigger className="border-border">
                    <SelectValue placeholder="What are you looking for?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="homestay">Homestays</SelectItem>
                    <SelectItem value="local-guides">Local Guides</SelectItem>
                    <SelectItem value="vacation-rentals">Vacation Rentals</SelectItem>
                    <SelectItem value="resorts">Resorts & Hotels</SelectItem>
                    <SelectItem value="experiences">Local Experiences</SelectItem>
                    <SelectItem value="travel-buddy">Travel Buddy</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <Button variant="hero" size="lg" className="w-full md:w-auto mt-6 px-12">
              <Search className="mr-2 h-5 w-5" />
              Search Experiences
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">10K+</div>
              <div className="text-white/80">Local Guides</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">25K+</div>
              <div className="text-white/80">Homestays</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">100K+</div>
              <div className="text-white/80">Happy Travelers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;