import { motion } from "framer-motion";
import { Star, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Business } from "@/types";

interface BusinessCardProps {
  business: Business;
  index?: number;
}

const BusinessCard = ({ business, index = 0 }: BusinessCardProps) => {
  const categoryEmoji: Record<string, string> = {
    "Spa & Massage": "💆",
    "Hair Salon": "✂️",
    "Yoga & Fitness": "🧘",
    "Tattoo Studio": "🎨",
    "Skincare": "✨",
    "Nail Studio": "💅",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Link to={`/business/${business.id}`} className="group block">
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all duration-300 hover:shadow-soft hover:-translate-y-1">
          {/* Image placeholder */}
          <div className="relative h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
            <span className="text-5xl">{categoryEmoji[business.type] || "🏢"}</span>
            <div className="absolute top-3 right-3 rounded-full bg-background/90 backdrop-blur-sm px-2.5 py-1 text-xs font-medium text-foreground shadow-sm">
              {business.priceRange}
            </div>
          </div>

          <div className="p-4">
            <div className="mb-1 text-xs font-medium uppercase tracking-wider text-primary">
              {business.type}
            </div>
            <h3 className="text-lg font-display font-semibold text-foreground group-hover:text-primary transition-colors">
              {business.name}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {business.description}
            </p>

            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                <span className="text-sm font-medium text-foreground">{business.rating}</span>
                <span className="text-xs text-muted-foreground">({business.reviewCount})</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="h-3 w-3" />
                <span className="text-xs">{business.location.split(",")[0]}</span>
              </div>
            </div>

            <div className="mt-3 flex gap-1.5 overflow-hidden">
              {business.services.slice(0, 3).map((service) => (
                <span
                  key={service.id}
                  className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground whitespace-nowrap"
                >
                  {service.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default BusinessCard;
