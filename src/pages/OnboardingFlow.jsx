import React, { useState } from "react";

import PageOneVisual from "../visuals/PageOneVisual.jsx";
import PageTwoVisual from "../visuals/PageTwoVisual.jsx";
import PageThreeVisual from "../visuals/PageThreeVisual";
import InputField from "../components/InputField";
import SocialButton from "../components/SocialButton";
import image from "../assets/Icon.png";

const OnboardingFlow = () => {
  const [stepIndex, setStepIndex] = useState(0);

  const steps = [
    {
      title: "Smart Planning",
      description: "Create personalized study schedules that adapt to your goals and deadlines.",
      features: ["Adaptive study schedules", "Time optimization", "Goal-oriented planning"],
      themeColor: "bg-teal-500",
      btnGradient: "from-[#1E6B91] to-[#14B8A6]",
    },
    {
      title: "Track Progress",
      description: "Monitor your study sessions and watch your knowledge grow.",
      features: ["Real-time progress tracking", "Detailed analytics & insights", "Achievement milestones"],
      themeColor: "bg-purple-500",
      btnGradient: "from-[#1E6B91] to-[#14B8A6]",
    },
    {
      title: "AI Support",
      description: "Get instant help and personalized study tips from your AI companion.",
      features: ["24/7 AI tutoring assistance", "Personalized study recommendations", "Adaptive learning techniques"],
      themeColor: "bg-emerald-600",
      btnGradient: "from-[#1E6B91] to-[#14B8A6]",
    },
  ];

  const handleNext = () => setStepIndex((prev) => prev + 1);
  const handleBack = () => setStepIndex((prev) => prev - 1);
  const handleSkip = () => setStepIndex(3);

  if (stepIndex === 3) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="p-10 w-full max-w-md border border-gray-100 rounded-3xl">
          <h2 className="text-2xl font-bold text-slate-800 mb-8">Create Account</h2>
          <div className="space-y-4">
            <InputField label="Full Name" placeholder="Enter name" />
            <InputField label="Email Address" placeholder="Enter email" />
            <InputField label="Password" placeholder="Enter password" type="password" />
          </div>
          <button className="w-full bg-teal-500 text-white py-4 rounded-xl mt-8 font-bold hover:bg-teal-600 transition-colors">
            Create Account
          </button>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <SocialButton label="Google" />
            <SocialButton label="Facebook" />
          </div>
        </div>
      </div>
    );
  }

  const current = steps[stepIndex];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-8">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-14 items-center">
        

        <div className="space-y-8">
          <div className="flex items-center gap-3">
        

          <div className="w-10 h-10 border-2 border-teal-500 rounded-xl overflow-hidden flex items-center justify-center">
            <img 
              src="Icon.png"
              alt="Logo" 
              className="w-full h-full object-cover" 
            />
          </div>
  
          <span className="font-black text-2xl text-slate-800 tracking-tight">Plan</span>
       </div>

          <div className="space-y-4">
            <h1 className="text-5xl font-black text-slate-900 leading-tight">
              {current.title}
            </h1>
            <p className="text-slate-500 text-lg leading-relaxed max-w-md">
              {current.description}
            </p>
          </div>

          <div className="space-y-4">
            {current.features.map((f, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className={`w-3 h-3 border-2 border-gray-200 rounded-full`} />
                <span className="text-slate-700 font-medium">{f}</span>
              </div>
            ))}
          </div>

          {/* PROGRESS DOTS */}
          <div className="flex gap-2 pt-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`h-2 rounded-full transition-all ${stepIndex === i ? "w-6 bg-teal-500" : "w-2 bg-gray-200"}`} />
            ))}
          </div>

          {/* ACTIONS */}
          <div className="flex gap-4 pt-6 max-w-sm">
            {stepIndex > 0 && (
              <button onClick={handleBack} className="flex-1 border border-gray-200 py-3 rounded-xl font-bold text-gray-400 hover:bg-gray-50">
                Back
              </button>
            )}
            <button onClick={handleNext} className={`flex-[2] bg-gradient-to-r ${current.btnGradient} text-white py-3 rounded-xl font-bold shadow-lg hover:opacity-90`}>
              {stepIndex === 2 ? "Get Started" : "Next"}
            </button>
          </div>
        </div>

        {/* RIGHT VISUAL AREA - COMPLETELY TRANSPARENT */}
        <div className="flex justify-center w-full">
          {/* I have removed 'bg-gradient', 'shadow', and 'border'. 
              This div is now just a container for your visuals.
          */}
          <div className="w-full max-w-md aspect-[4/5] flex items-center justify-center relative">
            {stepIndex === 0 && <PageOneVisual />}
            {stepIndex === 1 && <PageTwoVisual />}
            {stepIndex === 2 && <PageThreeVisual />}
          </div>
        </div>

      </div>
    </div>
  );
};

export default OnboardingFlow;