import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { UserPlus, Newspaper } from "lucide-react";
import heroImg from "../assets/hero-illustration.png";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col md:flex-row justify-center items-center gap-10 px-6 md:px-16 py-24 bg-gray-50 dark:bg-[#0A0A0A]">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-xl text-center md:text-left"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
          Connect. Share. Grow Professionally.
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
          Join a community of professionals. Post updates, engage with others,
          and build your network with our mini LinkedIn platform.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <Button className="text-white bg-blue-600 hover:bg-blue-700">
            <UserPlus className="mr-2" size={18} /> Get Started
          </Button>
          <Button variant="outline" className="dark:text-white">
            <Newspaper className="mr-2" size={18} /> Explore Feed
          </Button>
        </div>
      </motion.div>

      <motion.img
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        src={heroImg}
        alt="Professional community"
        className="w-full max-w-md rounded-2xl shadow-xl"
      />
    </section>
  );
};

export default HeroSection;
