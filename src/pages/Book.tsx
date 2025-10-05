import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, FormEvent } from "react";
import { toast } from "sonner";
import { Calendar, Clock, Users, MapPin } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import bookSidebar from "@/assets/book-sidebar.jpg";

const Book = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [packageType, setPackageType] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    pickup: "",
    destination: "",
    passengers: "1",
    time: "",
  });

  const templeDestinations = [
    { name: "Vaitheeswaran Koil", timing: "6 AM - 1 PM & 4 PM - 9 PM" },
    { name: "Thiruvarur Temple", timing: "Custom Timing" },
    { name: "Kumbakonam Temples", timing: "Full Day Available" },
    { name: "Chidambaram Temple", timing: "Custom Timing" },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!selectedDate || !packageType || !formData.name || !formData.phone || !formData.destination) {
      toast.error("Please fill in all required fields");
      return;
    }

    const bookingDetails = `
*New Booking Request*

📅 Date: ${selectedDate.toLocaleDateString()}
⏰ Time: ${formData.time || "Not specified"}
🚗 Package: ${packageType}
📍 Destination: ${formData.destination}
📍 Pickup: ${formData.pickup || "Mayiladuthurai"}
👤 Name: ${formData.name}
📞 Phone: ${formData.phone}
${formData.email ? `📧 Email: ${formData.email}` : ""}
👥 Passengers: ${formData.passengers}
    `.trim();

    const whatsappUrl = `https://wa.me/918778072747?text=${encodeURIComponent(bookingDetails)}`;
    window.open(whatsappUrl, "_blank");
    
    toast.success("Redirecting to WhatsApp to confirm your booking!");
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section
        className="relative py-24 bg-cover bg-center"
        style={{ backgroundImage: `url(${bookSidebar})` }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container mx-auto px-4 text-center fade-in">
          <h1 className="hero-title text-white mb-4">Book Your Divine Journey</h1>
          <p className="text-xl text-white/95 playfair italic">Reserve your comfortable travel today</p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-12 container mx-auto px-4 -mt-12">
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Main Booking Form */}
          <Card className="md:col-span-2 shadow-xl fade-in-up">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold text-primary mb-6">Reservation Details</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Date and Package Type */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Select Date *</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-4 h-4 text-muted-foreground z-10" />
                      <DatePicker
                        selected={selectedDate}
                        onChange={(date: Date | null) => setSelectedDate(date)}
                        minDate={new Date()}
                        dateFormat="dd/MM/yyyy"
                        placeholderText="Pick a date"
                        className="w-full pl-10 pr-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="time">Preferred Time *</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground z-10" />
                      <Input
                        id="time"
                        type="time"
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="package">Package Type *</Label>
                  <Select value={packageType} onValueChange={setPackageType} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a package" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="temple">Temple Tour</SelectItem>
                      <SelectItem value="tourism">Tourism Package</SelectItem>
                      <SelectItem value="custom">Custom Trip</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Destination and Pickup */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="destination">Destination *</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground z-10" />
                      <Input
                        id="destination"
                        value={formData.destination}
                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                        placeholder="e.g., Vaitheeswaran Koil"
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="pickup">Pickup Location</Label>
                    <Input
                      id="pickup"
                      value={formData.pickup}
                      onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
                      placeholder="Mayiladuthurai (default)"
                    />
                  </div>
                </div>

                {/* Contact Details */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Your Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Full name"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="10-digit number"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email (Optional)</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="passengers">Number of Passengers</Label>
                    <div className="relative">
                      <Users className="absolute left-3 top-3 w-4 h-4 text-muted-foreground z-10" />
                      <Select
                        value={formData.passengers}
                        onValueChange={(value) => setFormData({ ...formData, passengers: value })}
                      >
                        <SelectTrigger className="pl-10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 Passenger</SelectItem>
                          <SelectItem value="2">2 Passengers</SelectItem>
                          <SelectItem value="3">3 Passengers</SelectItem>
                          <SelectItem value="4">4 Passengers</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                >
                  Confirm Booking via WhatsApp
                </Button>
                
                <p className="text-sm text-center text-muted-foreground">
                  You'll be redirected to WhatsApp to finalize your booking
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Sidebar - Temple Timings */}
          <div className="space-y-6 fade-in-up" style={{ animationDelay: "0.2s" }}>
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-primary mb-4">Popular Temples</h3>
                <div className="space-y-3">
                  {templeDestinations.map((temple, index) => (
                    <div
                      key={index}
                      className="p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors cursor-pointer"
                      onClick={() => setFormData({ ...formData, destination: temple.name })}
                    >
                      <h4 className="font-medium">{temple.name}</h4>
                      <p className="text-sm text-muted-foreground">{temple.timing}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg bg-secondary/5">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-primary mb-3">Our Vehicle</h3>
                <img src={bookSidebar} alt="Our vehicle" className="rounded-lg mb-3 w-full" />
                <p className="text-sm text-foreground/80">
                  <strong>Maruti Suzuki Swift</strong><br />
                  TN 10 AJ 6220<br />
                  Air-conditioned • Clean • Comfortable<br />
                  Up to 4 passengers
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Book;
