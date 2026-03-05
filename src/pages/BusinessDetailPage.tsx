import { useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, MapPin, Clock, ArrowLeft, ChevronRight, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { businesses } from "@/data/mockData";
import { Service, Staff, TimeSlot } from "@/types";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

const BusinessDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const business = businesses.find((b) => b.id === id);

  const [step, setStep] = useState<"browse" | "service" | "staff" | "datetime" | "confirm">("browse");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [promoCode, setPromoCode] = useState("");

  if (!business) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-lg text-muted-foreground">Business not found.</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate("/businesses")}>
          Back to Explore
        </Button>
      </div>
    );
  }

  const availableStaff = selectedService
    ? business.staff.filter((s) => selectedService.staffIds.includes(s.id))
    : [];

  const generateTimeSlots = (): TimeSlot[] => {
    if (!selectedDate || !selectedService) return [];
    const dayName = format(selectedDate, "EEEE");
    const hours = business.workingHours[dayName];
    if (!hours) return [];

    const slots: TimeSlot[] = [];
    const [openH, openM] = hours.open.split(":").map(Number);
    const [closeH, closeM] = hours.close.split(":").map(Number);
    const startMinutes = openH * 60 + openM;
    const endMinutes = closeH * 60 + closeM;

    for (let m = startMinutes; m + selectedService.duration <= endMinutes; m += 30) {
      const h = Math.floor(m / 60);
      const min = m % 60;
      const timeStr = `${h.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`;
      slots.push({ time: timeStr, available: Math.random() > 0.3 }); // Mock availability
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  const handleBook = () => {
    toast({
      title: "Booking Confirmed! 🎉",
      description: `${selectedService?.name} with ${selectedStaff?.name || "Any available"} on ${selectedDate ? format(selectedDate, "PPP") : ""} at ${selectedTime}`,
    });
    setStep("browse");
    setSelectedService(null);
    setSelectedStaff(null);
    setSelectedDate(undefined);
    setSelectedTime("");
    setPromoCode("");
  };

  const categoryEmoji: Record<string, string> = {
    "Spa & Massage": "💆", "Hair Salon": "✂️", "Yoga & Fitness": "🧘",
    "Tattoo Studio": "🎨", "Skincare": "✨", "Nail Studio": "💅",
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back button */}
      <Button variant="ghost" size="sm" onClick={() => step === "browse" ? navigate("/businesses") : setStep("browse")} className="mb-4 text-muted-foreground">
        <ArrowLeft className="mr-1 h-4 w-4" /> {step === "browse" ? "Back to Explore" : "Back to Details"}
      </Button>

      {step === "browse" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* Business header */}
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="h-56 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
              <span className="text-7xl">{categoryEmoji[business.type] || "🏢"}</span>
            </div>
            <div className="p-6">
              <div className="text-xs font-medium uppercase tracking-wider text-primary">{business.type}</div>
              <h1 className="mt-1 text-3xl font-display font-bold text-foreground">{business.name}</h1>
              <p className="mt-2 text-muted-foreground leading-relaxed">{business.description}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <strong>{business.rating}</strong>
                  <span className="text-muted-foreground">({business.reviewCount} reviews)</span>
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-4 w-4" /> {business.location}
                </span>
                <span className="text-muted-foreground">{business.priceRange}</span>
              </div>
            </div>
          </div>

          {/* Working hours */}
          <div className="mt-6 rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-display font-semibold text-foreground flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" /> Working Hours
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {Object.entries(business.workingHours).map(([day, hours]) => (
                <div key={day} className="text-sm">
                  <span className="font-medium text-foreground">{day.slice(0, 3)}</span>
                  <span className="ml-2 text-muted-foreground">
                    {hours ? `${hours.open} – ${hours.close}` : "Closed"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="mt-6">
            <h2 className="text-xl font-display font-semibold text-foreground">Services</h2>
            <div className="mt-4 grid gap-3">
              {business.services.map((service) => (
                <div
                  key={service.id}
                  className="flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-foreground">{service.name}</h3>
                      {service.genderRestriction !== "unisex" && (
                        <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                          {service.genderRestriction === "male" ? "♂ Male" : "♀ Female"} only
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-muted-foreground">{service.description}</p>
                    <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{service.duration} min</span>
                      <span>{service.price === 0 ? "Free" : `$${service.price}`}</span>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => { setSelectedService(service); setStep("staff"); }}
                  >
                    Book
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Staff */}
          <div className="mt-6">
            <h2 className="text-xl font-display font-semibold text-foreground">Our Team</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {business.staff.map((member) => (
                <div key={member.id} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Booking flow: Staff selection */}
      {step === "staff" && selectedService && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="max-w-lg mx-auto">
            <div className="mb-6 rounded-xl bg-muted/50 p-4">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Selected Service</p>
              <p className="font-display font-semibold text-foreground">{selectedService.name}</p>
              <p className="text-sm text-muted-foreground">{selectedService.duration} min · ${selectedService.price}</p>
            </div>

            <h2 className="text-xl font-display font-semibold text-foreground">Choose a Specialist</h2>
            <p className="text-sm text-muted-foreground mt-1">Or let us assign the best available</p>

            <div className="mt-4 grid gap-3">
              <button
                onClick={() => { setSelectedStaff(null); setStep("datetime"); }}
                className={cn(
                  "flex items-center gap-3 rounded-xl border p-4 text-left transition-colors hover:border-primary/30",
                  !selectedStaff ? "border-primary bg-primary/5" : "border-border bg-card"
                )}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                  <User className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Any Available</p>
                  <p className="text-xs text-muted-foreground">We'll match you with the best fit</p>
                </div>
                <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground" />
              </button>
              {availableStaff.map((member) => (
                <button
                  key={member.id}
                  onClick={() => { setSelectedStaff(member); setStep("datetime"); }}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/30"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.role}</p>
                  </div>
                  <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Booking flow: Date & Time */}
      {step === "datetime" && selectedService && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="max-w-lg mx-auto">
            <div className="mb-6 rounded-xl bg-muted/50 p-4">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Booking Summary</p>
              <p className="font-display font-semibold text-foreground">{selectedService.name}</p>
              <p className="text-sm text-muted-foreground">
                with {selectedStaff?.name || "Any available"} · {selectedService.duration} min · ${selectedService.price}
              </p>
            </div>

            <h2 className="text-xl font-display font-semibold text-foreground">Pick a Date</h2>
            <div className="mt-4 flex justify-center">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(d) => { setSelectedDate(d); setSelectedTime(""); }}
                disabled={(date) => {
                  const dayName = format(date, "EEEE");
                  return date < new Date() || !business.workingHours[dayName];
                }}
                className="rounded-xl border border-border bg-card p-3 pointer-events-auto"
              />
            </div>

            {selectedDate && (
              <div className="mt-6">
                <h3 className="text-lg font-display font-semibold text-foreground">
                  Available Times — {format(selectedDate, "EEEE, MMM d")}
                </h3>
                {timeSlots.length > 0 ? (
                  <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.time}
                        disabled={!slot.available}
                        onClick={() => setSelectedTime(slot.time)}
                        className={cn(
                          "rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                          slot.time === selectedTime
                            ? "border-primary bg-primary text-primary-foreground"
                            : slot.available
                            ? "border-border bg-card text-foreground hover:border-primary/30"
                            : "border-border bg-muted/50 text-muted-foreground/40 cursor-not-allowed"
                        )}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-muted-foreground">No available slots for this date.</p>
                )}
              </div>
            )}

            {selectedTime && (
              <div className="mt-6">
                <Button className="w-full" size="lg" onClick={() => setStep("confirm")}>
                  Continue to Confirm
                </Button>
              </div>
            )}

            <Button variant="ghost" className="mt-3 w-full text-muted-foreground" onClick={() => setStep("staff")}>
              ← Back to staff selection
            </Button>
          </div>
        </motion.div>
      )}

      {/* Booking flow: Confirm */}
      {step === "confirm" && selectedService && selectedDate && selectedTime && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="max-w-lg mx-auto">
            <h2 className="text-xl font-display font-semibold text-foreground">Confirm Your Booking</h2>

            <div className="mt-4 rounded-xl border border-border bg-card p-6 space-y-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Business</p>
                <p className="font-medium text-foreground">{business.name}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Service</p>
                <p className="font-medium text-foreground">{selectedService.name}</p>
                <p className="text-sm text-muted-foreground">{selectedService.duration} min</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Specialist</p>
                <p className="font-medium text-foreground">{selectedStaff?.name || "Any available"}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Date & Time</p>
                <p className="font-medium text-foreground">{format(selectedDate, "EEEE, MMMM d, yyyy")} at {selectedTime}</p>
              </div>

              <div className="border-t border-border pt-4">
                <label className="text-sm font-medium text-foreground">Promo Code (optional)</label>
                <Input
                  className="mt-1"
                  placeholder="e.g. FIRST10"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
              </div>

              <div className="border-t border-border pt-4 flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Total (pay at venue)</span>
                <span className="text-2xl font-display font-bold text-foreground">
                  {selectedService.price === 0 ? "Free" : `$${selectedService.price}`}
                </span>
              </div>
            </div>

            <Button className="mt-6 w-full" size="lg" onClick={handleBook}>
              Confirm Booking
            </Button>
            <Button variant="ghost" className="mt-2 w-full text-muted-foreground" onClick={() => setStep("datetime")}>
              ← Back to date & time
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default BusinessDetailPage;
