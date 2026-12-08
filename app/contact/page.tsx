import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Send } from "lucide-react";

const info = [
  { label: "Email", value: "mikmorico@gbox.ncf.edu.ph", icon: Mail },
  { label: "Phone", value: "+63 9207965547", icon: Phone },
  { label: "Location", value: "San Jose East, Canaman", icon: MapPin },
];

export default function Contact() {
  return (
    <div className="bg-contact min-h-[calc(100vh-4rem)] px-4 py-6">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="text-center">
          <h1 className="oval-title font-display outline-text text-4xl tracking-wide md:text-5xl">CONTACT ME!</h1>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
          <div className="space-y-6 md:col-span-2">
            {info.map(({ label, value, icon: Icon }) => (
              <div key={label} className="card-yellow flex items-center gap-3 p-5">
                <div className="icon-circle">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <p className="font-bold">{label}</p>
                  <p className="break-words text-sm font-semibold">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="card-yellow p-6 md:col-span-3">
            <h2 className="font-bold">Send a Message</h2>
            <form className="mt-2 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label htmlFor="name" className="font-bold">Name</label>
                  <Input id="name" placeholder="Miko Morico" required className="rounded-lg border-black bg-white" />
                </div>
                <div className="space-y-1">
                  <label htmlFor="email" className="font-bold">Email</label>
                  <Input id="email" type="email" placeholder="mikmorico@gbox..." required className="rounded-lg border-black bg-white" />
                </div>
              </div>
              <div className="space-y-1">
                <label htmlFor="subject" className="font-bold">Subject</label>
                <Input id="subject" placeholder="Inquire / Hello" required className="rounded-lg border-black bg-white" />
              </div>
              <div className="space-y-1">
                <label htmlFor="message" className="font-bold">Message</label>
                <Textarea id="message" rows={4} placeholder="Your message here..." required className="rounded-lg border-black bg-white" />
              </div>
              <button type="submit" className="btn-green">
                <Send className="h-4 w-4" /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
