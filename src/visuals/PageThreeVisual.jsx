import React, { useState } from "react";
import { Sparkles, MessageCircle, Lightbulb, Bot } from 'lucide-react';

const PageThreeVisual = () => {
  return (
    <div className="w-full max-w-[380px] bg-gradient-to-br from-teal-500 to-cyan-500 
                    rounded-3xl p-3 shadow-2xl">
      
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-6 space-y-6">
        
        {/* Top Feature Card */}
        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/30 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 space-y-3">
              <div className="h-2.5 bg-white/40 rounded-full w-full"></div>
              <div className="h-2.5 bg-white/30 rounded-full w-5/6"></div>
              <div className="h-2.5 bg-white/20 rounded-full w-3/4"></div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 bg-white/90 hover:bg-white text-teal-700 font-medium py-2.5 rounded-xl text-sm transition-all">
              Explain this
            </button>
            <button className="flex-1 bg-white/90 hover:bg-white text-teal-700 font-medium py-2.5 rounded-xl text-sm transition-all">
              Quiz me
            </button>
          </div>
        </div>

        {/* Chat & Tips Grid */}
        <div className="grid grid-cols-2 gap-4">
          
          {/* Chat Button */}
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:bg-white/30 transition-all">
            <div className="w-12 h-12 bg-white/30 rounded-2xl flex items-center justify-center">
              <MessageCircle className="w-7 h-7 text-white" />
            </div>
            <span className="text-white font-medium text-sm">Chat</span>
          </div>

          {/* Tips Button */}
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:bg-white/30 transition-all">
            <div className="w-12 h-12 bg-white/30 rounded-2xl flex items-center justify-center">
              <Lightbulb className="w-7 h-7 text-white" />
            </div>
            <span className="text-white font-medium text-sm">Tips</span>
          </div>

        </div>

        {/* AI-Powered Footer */}
        <div className="bg-white rounded-2xl p-4 flex items-center gap-4">
          <div className="w-9 h-9 bg-emerald-500 rounded-2xl flex items-center justify-center flex-shrink-0">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-semibold text-gray-800 text-base">AI-Powered</div>
            <div className="text-gray-500 text-sm">Smart learning assistant</div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PageThreeVisual;