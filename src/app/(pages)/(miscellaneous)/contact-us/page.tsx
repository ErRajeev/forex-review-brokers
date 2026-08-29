import ContactForm from "@/src/components/client/forms/ContactForm";
import ContactDetails from "@/src/components/contact/ContactDetails";

export default function contactUs() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-blue-50 via-white to-green-50 flex items-center justify-center p-6 md:p-12">
      <div className="grid md:grid-cols-2 gap-16 max-w-7xl w-full items-center">
        <ContactDetails />
        <div className="flex items-center justify-center animate-fadeIn">
          <div className="w-full max-w-lg bg-white shadow-2xl rounded-3xl p-5 space-y-5">
            <p className="text-gray-800 md:text-2xl font-semibold">
              Contact with Us
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
