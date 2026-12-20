import React, { useState, useEffect } from 'react';
import { Linkedin, Github, Mail } from 'lucide-react';
// No need to import the CSS here since it's already imported in index.css

const titles = [
  "Cybersecurity Trainee",
  "Cloud Security & VAPT Analyst",
  "Cybersecurity Specialist",
  "Penetration Tester",
  "Network Security Specialist",
  "Security Researcher",
  "IoT Security Analyst"
];

// Use profile photo
const photos = [
  "/profile.jpg"
];

const ProfileCard = () => {
  const [displayText, setDisplayText] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  // Typing effect for titles
  useEffect(() => {
    const timer = setTimeout(() => {
      const currentTitle = titles[titleIndex];
      
      if (!isDeleting) {
        // Typing forward
        if (charIndex < currentTitle.length) {
          setDisplayText(currentTitle.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
          setTypingSpeed(100); // Normal typing speed
        } else {
          // Pause at the end of typing before starting to delete
          setIsDeleting(true);
          setTypingSpeed(1500); // Pause before deleting
        }
      } else {
        // Deleting
        if (charIndex > 0) {
          setDisplayText(currentTitle.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
          setTypingSpeed(50); // Faster when deleting
        } else {
          // Move to the next title
          setIsDeleting(false);
          setTitleIndex((titleIndex + 1) % titles.length);
          setTypingSpeed(250); // Pause before typing the next title
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, titleIndex, typingSpeed]);

  // Current photo URL. You can change the photos array above or replace "/profile.jpg" in the public/ folder.
  const currentPhoto = photos[0];

  return (
    <div className="rounded-xl overflow-hidden bg-[#1e1e1e] w-full relative">
      <div className="relative">
        <div className="w-full aspect-[4/5] relative overflow-hidden">
          {/* Bind --current-photo-url to dynamically align the glitch animation's background with the profile image */}
          <div className="glitch relative" style={{ '--current-photo-url': `url(${currentPhoto})` } as React.CSSProperties}>
            <img 
              src={currentPhoto}
              alt="Shervin J"
              className="w-full h-full object-cover"
            />
            {/* Hacker overlay layer that flashes during glitches */}
            <div className="hacker-flash absolute inset-0 bg-cover bg-center opacity-0 pointer-events-none z-10 mix-blend-screen" style={{ backgroundImage: "url('/hacker.png')" }}></div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(30,30,30,0.2)] to-[#1e1e1e] z-30"></div>
        </div>
        <div className="absolute bottom-0 w-full text-center pb-4 z-40">
          <h1 className="text-3xl font-bold text-white font-terminal drop-shadow-lg">SHERVIN J</h1>
          <div className="h-6">
            <p className="text-neon text-sm mt-1 font-mono inline-block drop-shadow-md">
              {displayText}
              <span className="animate-text-blink">|</span>
            </p>
          </div>
        </div>
      </div>
      <div className="flex justify-center py-3 gap-4">
        <a href="https://linkedin.com/in/itzmeshervin" target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-neon hover:text-black transition-all duration-300">
          <Linkedin size={14} />
        </a>
        <a href="https://github.com/itzmeshervin" target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-neon hover:text-black transition-all duration-300">
          <Github size={14} />
        </a>
        <a href="mailto:itzmeshervin@gmail.com" className="w-7 h-7 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-neon hover:text-black transition-all duration-300">
          <Mail size={14} />
        </a>
      </div>
    </div>
  );
};

export default ProfileCard;
