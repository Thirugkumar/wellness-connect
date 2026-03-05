import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, ArrowRight, Star, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories, businesses } from "@/data/mockData";
import BusinessCard from "@/components/BusinessCard";
import heroImage from "@/assets/hero-wellness.jpg";

const HomePage = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Wellness spa interior" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/50 to-foreground/30" />
        </div>
        <div className="container relative mx-auto px-4 py-24 md:py-36">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl font-display font-bold leading-tight text-primary-foreground md:text-6xl">
              Your Glow-Up<br />Starts Here
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/80 font-body leading-relaxed max-w-lg">
              Discover top-rated beauty & wellness services. Book appointments at salons, spas, studios and more — all in one place.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search services or businesses..."
                  className="h-12 pl-10 bg-background/95 backdrop-blur-sm border-none shadow-soft"
                />
              </div>
              <Link to="/businesses">
                <Button size="lg" className="h-12 px-8 shadow-soft">
                  Explore
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto grid grid-cols-3 gap-4 px-4 py-6">
          {[
            { icon: <Star className="h-5 w-5 text-accent" />, value: "500+", label: "Businesses" },
            { icon: <Calendar className="h-5 w-5 text-primary" />, value: "10k+", label: "Bookings" },
            { icon: <Clock className="h-5 w-5 text-secondary" />, value: "4.8", label: "Avg Rating" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
              {stat.icon}
              <span className="text-2xl font-display font-bold text-foreground">{stat.value}</span>
              <span className="text-xs text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-display font-bold text-foreground">Browse by Category</h2>
          <p className="mt-2 text-muted-foreground">Find exactly what you're looking for</p>
        </motion.div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/businesses?category=${cat.name}`}
                className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-soft"
              >
                <span className="text-3xl">{cat.icon}</span>
                <span className="text-sm font-medium text-foreground">{cat.name}</span>
                <span className="text-xs text-muted-foreground">{cat.count} places</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured businesses */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-display font-bold text-foreground">Popular Near You</h2>
              <p className="mt-2 text-muted-foreground">Top-rated spots loved by the community</p>
            </div>
            <Link to="/businesses">
              <Button variant="ghost" className="text-primary">
                View All <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {businesses.slice(0, 3).map((biz, i) => (
              <BusinessCard key={biz.id} business={biz} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-center text-3xl font-display font-bold text-foreground">How It Works</h2>
        <p className="mt-2 text-center text-muted-foreground">Book your next appointment in 3 easy steps</p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            { step: "01", title: "Discover", desc: "Browse businesses and services by category, location, or rating." },
            { step: "02", title: "Book", desc: "Pick your service, choose a staff member, and select a time that works for you." },
            { step: "03", title: "Enjoy", desc: "Show up and enjoy your appointment. Pay at the venue — simple and easy." },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-xl font-display font-bold text-primary">
                {item.step}
              </div>
              <h3 className="mt-4 text-xl font-display font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-display font-bold text-primary-foreground">Ready to Book?</h2>
          <p className="mt-3 text-primary-foreground/80 max-w-md mx-auto">
            Join thousands of happy customers who trust Bloom for their beauty and wellness needs.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/businesses">
              <Button variant="secondary" size="lg">
                Browse Services
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="outline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
