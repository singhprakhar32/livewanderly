import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-card/95 backdrop-blur-sm border-b border-border z-50 shadow-card">
      <div className="container mx-auto px-4 py-5"> {/* increased py for height */}
        <div className="flex items-center justify-between">
          {/* Logo + Brand */}
          <div className="flex items-center space-x-3">
            <img
              src="/logo.jpeg"
              alt="LiveWanderly Logo"
              className="h-20 w-20 object-contain rounded-md" // bigger logo
            />
            <span className="text-2xl font-extrabold tracking-tight text-foreground">
              LiveWanderly
            </span>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            {["Homestays", "Local Guides", "Experiences", "Travel Buddy"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="text-foreground/90 hover:text-primary font-medium transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost">Sign In</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Welcome Back</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Enter your email" />
                  </div>
                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" placeholder="Enter your password" />
                  </div>
                  <Button className="w-full">Sign In</Button>
                  <div className="text-center text-sm text-muted-foreground">
                    Don't have an account?{" "}
                    <span className="text-primary cursor-pointer hover:underline">Sign up</span>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="hero">Sign Up</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Create Account</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Enter your full name" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Enter your email" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number (Required)</Label>
                    <Input id="phone" type="tel" placeholder="Enter your phone number" />
                  </div>
                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" placeholder="Create a password" />
                  </div>
                  <Button className="w-full">Create Account</Button>
                  <div className="text-center text-sm text-muted-foreground">
                    Phone verification required for account security
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border">
            <nav className="flex flex-col space-y-4 mt-4">
              {["Homestays", "Local Guides", "Experiences", "Travel Buddy"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="text-foreground hover:text-primary font-medium transition-colors"
                >
                  {item}
                </a>
              ))}

              <div className="flex flex-col space-y-2 pt-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" className="w-full">Sign In</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Welcome Back</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="mobile-email">Email</Label>
                        <Input id="mobile-email" type="email" placeholder="Enter your email" />
                      </div>
                      <div>
                        <Label htmlFor="mobile-password">Password</Label>
                        <Input id="mobile-password" type="password" placeholder="Enter your password" />
                      </div>
                      <Button className="w-full">Sign In</Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="hero" className="w-full">Sign Up</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Create Account</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="mobile-name">Full Name</Label>
                        <Input id="mobile-name" placeholder="Enter your full name" />
                      </div>
                      <div>
                        <Label htmlFor="mobile-signup-email">Email</Label>
                        <Input id="mobile-signup-email" type="email" placeholder="Enter your email" />
                      </div>
                      <div>
                        <Label htmlFor="mobile-phone">Phone Number (Required)</Label>
                        <Input id="mobile-phone" type="tel" placeholder="Enter your phone number" />
                      </div>
                      <div>
                        <Label htmlFor="mobile-signup-password">Password</Label>
                        <Input id="mobile-signup-password" type="password" placeholder="Create a password" />
                      </div>
                      <Button className="w-full">Create Account</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
