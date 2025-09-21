import React from "react";
import { MapPin, Users, FileText } from "lucide-react";
import { Link } from "react-router-dom";


// Simple Button Component
const Button = ({ children, className = "", variant = "solid", ...props }) => {
  const base =
    "px-4 py-2 rounded-full font-semibold transition-colors duration-200";
  const solid = "bg-green-700 text-white hover:bg-green-800";
  const outline =
    "border border-green-700 text-green-700 bg-white hover:bg-gray-100";
  const styles = `${base} ${variant === "outline" ? outline : solid} ${className}`;
  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
};

// Simple Card Component
const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow ${className}`}>{children}</div>
);

const CardContent = ({ children, className = "" }) => (
  <div className={`p-4 ${className}`}>{children}</div>
);

export default function VanAdhikarPortal() {
  return (
    <div className="font-sans text-gray-800">
      {/* Header */}
      <header className="flex justify-between items-center px-6 py-3 bg-white shadow-md sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <img
            src="/public/images/emblem.png"
            alt="Govt Emblem"
            className="h-10 w-auto"
          />
          <img
            src="/public/images/tribal.png"
            alt="Ministry Logo"
            className="h-10 w-auto"
          />
        </div>
        <h1 className="text-lg font-bold text-center flex-1">
          वन अधिकार राष्ट्रीय पोर्टल | PRAGATI
        </h1>
        <nav className="hidden md:flex space-x-6 text-sm">
          <a href="#" className="hover:text-green-700">Home</a>
          <a href="#" className="hover:text-green-700">About the Act</a>
          <a href="#" className="hover:text-green-700">Public Dashboard</a>
          <a href="#" className="hover:text-green-700">Documents</a>
          <a href="#" className="hover:text-green-700">News & Updates</a>
          <a href="#" className="hover:text-green-700">Contact Us</a>
        </nav>
        <Button asChild className="ml-4">
             <Link to="/register">Official Login</Link>
                 </Button>
      </header>

      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[80vh] flex flex-col justify-center items-center text-center text-white"
        style={{
          backgroundImage: "url('/public/images/forest.jpg')",
        }}
      >
        <div className=" bg-opacity-50 p-6 rounded-2xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Securing Rights, Empowering Communities
          </h2>
          <p className="text-lg max-w-3xl mb-6">
            The official transparent dashboard for tracking the implementation of The Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006.
          </p>
          <div className="flex space-x-4 justify-center mt-8">
      <Link to="/register">
        <Button>Explore the Interactive Dashboard</Button>
      </Link>
      <Link to="/about-act">
        <Button variant="outline">Learn About the Act</Button>
      </Link>
    </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="bg-white py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div>
          <div className="text-5xl mb-2">🌳</div>
          <h3 className="text-2xl font-bold">4.2 Million+</h3>
          <p className="text-gray-600">Hectares Forest Land Rights Recognized</p>
        </div>
        <div>
          <div className="text-5xl mb-2">👨‍👩‍👧‍👦</div>
          <h3 className="text-2xl font-bold">2.1 Million+</h3>
          <p className="text-gray-600">Families Received Land Titles</p>
        </div>
        <div>
          <div className="text-5xl mb-2">📜</div>
          <h3 className="text-2xl font-bold">150,000+</h3>
          <p className="text-gray-600">Community Rights Granted</p>
        </div>
      </section>

      {/* Interactive Map */}
      <section className="py-16 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-6">FRA Progress Across India</h2>
        <div className="mx-auto w-full max-w-4xl bg-white shadow rounded-2xl p-6">
         <img
  src="/public/images/forest.jpg"
  alt="India Map"
  className="mx-auto w-1/3 h-auto rounded-lg"
/>
          <p className="mt-4 text-gray-600">
            Hover over any state to see a summary. Click the button below for a detailed district-wise view.
          </p>
          <Button className="mt-6">Go to Detailed Map Dashboard</Button>
        </div>
      </section>

      {/* About FRA */}
      <section className="py-16 px-6 md:px-16 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-4">About the Forest Rights Act</h2>
          <p className="text-gray-700 mb-6">
            The Forest Rights Act (FRA), 2006, is a historic law that recognizes the rights of tribal and forest-dwelling communities over the land and resources they have traditionally protected and depended on.
          </p>
          <a href="#" className="text-green-700 font-semibold hover:underline">
            Read More About the Act and Its Rules →
          </a>
        </div>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-white shadow rounded-xl">
            <Users className="mx-auto h-10 w-10 text-green-700 mb-2" />
            <p className="font-semibold">Individual Rights</p>
          </div>
          <div className="text-center p-4 bg-white shadow rounded-xl">
            <FileText className="mx-auto h-10 w-10 text-green-700 mb-2" />
            <p className="font-semibold">Community Rights</p>
          </div>
          <div className="text-center p-4 bg-white shadow rounded-xl">
            <MapPin className="mx-auto h-10 w-10 text-green-700 mb-2" />
            <p className="font-semibold">Forest Management</p>
          </div>
        </div>
      </section>

      {/* News & Updates */}
      <section className="py-16 bg-gray-100 px-6 md:px-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Latest Updates and Stories from the Ground
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="overflow-hidden">
              <img
                src={`/news${i}.jpg`}
                alt={`News ${i}`}
                className="h-40 w-full object-cover"
              />
              <CardContent>
                <h3 className="text-lg font-semibold mb-2">
                  {i === 1 && "New Guidelines Issued for CFR Management"}
                  {i === 2 && "Success Story: Village in Jharkhand managing forests"}
                  {i === 3 && "National Workshop on FRA Implementation in Delhi"}
                </h3>
                <p className="text-gray-600 mb-2">
                  {i === 1 && "Fresh guidelines to ensure smoother CFR management across states."}
                  {i === 2 && "A model village shows the way in sustainable community forest rights."}
                  {i === 3 && "Stakeholders gathered to discuss progress and challenges of FRA."}
                </p>
                <a href="#" className="text-green-700 font-semibold hover:underline">
                  Read More →
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 px-6 md:px-16">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6">
          <div className="space-x-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">FAQs</a>
            <a href="#" className="hover:text-white">Related Ministries</a>
          </div>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <img src="/digital-india.png" alt="Digital India" className="h-10" />
            <img src="/amrit.png" alt="Azadi Ka Amrit Mahotsav" className="h-10" />
          </div>
        </div>
        <p className="text-center text-sm">© 2025 Government of India. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
