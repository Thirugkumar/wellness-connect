import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";
import { sampleBookings } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const statusColors: Record<string, string> = {
  pending: "bg-accent/20 text-accent-foreground border-accent/30",
  confirmed: "bg-secondary/20 text-secondary border-secondary/30",
  completed: "bg-muted text-muted-foreground border-border",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  "no-show": "bg-destructive/10 text-destructive border-destructive/20",
};

const BookingsPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold text-foreground">My Bookings</h1>
        <p className="mt-1 text-muted-foreground">Track your upcoming and past appointments</p>
      </motion.div>

      <div className="mt-8 space-y-4">
        {sampleBookings.map((booking, i) => (
          <motion.div
            key={booking.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-xl border border-border bg-card p-5"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-semibold text-foreground">{booking.serviceName}</h3>
                  <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${statusColors[booking.status]}`}>
                    {booking.status}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{booking.businessName}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{booking.date}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{booking.time}</span>
                  <span>with {booking.staffName}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-display font-bold text-foreground">${booking.price}</p>
                {booking.discount && (
                  <p className="text-xs text-secondary">-${booking.discount.toFixed(2)} ({booking.promoCode})</p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link to="/businesses">
          <Button variant="outline">Book Another Appointment</Button>
        </Link>
      </div>
    </div>
  );
};

export default BookingsPage;
