import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border bg-muted/50">
    <div className="container mx-auto px-4 py-12">
      <div className="grid gap-8 md:grid-cols-4">
        <div>
          <span className="text-xl font-display font-bold text-primary">Bloom</span>
          <span className="ml-1 text-xs font-body text-muted-foreground tracking-wider uppercase">wellness</span>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            Discover and book beauty & wellness services near you.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold font-body text-foreground">Explore</h4>
          <div className="flex flex-col gap-2">
            <Link to="/businesses" className="text-sm text-muted-foreground hover:text-primary transition-colors">Browse Businesses</Link>
            <Link to="/businesses" className="text-sm text-muted-foreground hover:text-primary transition-colors">Categories</Link>
            <Link to="/businesses" className="text-sm text-muted-foreground hover:text-primary transition-colors">Near Me</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold font-body text-foreground">For Business</h4>
          <div className="flex flex-col gap-2">
            <span className="text-sm text-muted-foreground">List Your Business</span>
            <span className="text-sm text-muted-foreground">Business Portal</span>
            <span className="text-sm text-muted-foreground">Pricing</span>
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold font-body text-foreground">Support</h4>
          <div className="flex flex-col gap-2">
            <span className="text-sm text-muted-foreground">Help Center</span>
            <span className="text-sm text-muted-foreground">Contact Us</span>
            <span className="text-sm text-muted-foreground">Privacy Policy</span>
          </div>
        </div>
      </div>
      <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © 2026 Bloom Wellness. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
