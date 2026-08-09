import Hero from "@/components/ui/Hero";
import TrustBar from "@/components/ui/TrustBar";
import Services from "@/components/ui/Services";
import DoctorProfile from "@/components/ui/DoctorProfile";
import BookingForm from "@/components/ui/BookingForm";
import LocationAndFooter from "@/components/ui/LocationAndFooter";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7FAF9] font-sans selection:bg-[#0F6E5C] selection:text-white">
      <Hero />
      <TrustBar />
      <Services />
      <DoctorProfile />
      <BookingForm />
      <LocationAndFooter />
    </main>
  );
}
