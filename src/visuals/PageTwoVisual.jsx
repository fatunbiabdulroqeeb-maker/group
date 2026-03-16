import React, { useState } from "react";
import { TrendingUp, BarChart3, Award } from 'lucide-react';

const PageTwoVisual = () => {
  return (
    <div className="w-full max-w-[380px] bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 
                    rounded-3xl p-3 shadow-2xl">
      
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-6 space-y-4">
        
        {/* Three Activity Rows */}
        <div className="space-y-3">
          
          {/* Row 1 - Trending Up */}
          <div className="bg-white/20 hover:bg-white/30 transition-all rounded-2xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="h-2.5 bg-white/30 rounded-full w-3/4"></div>
              <div className="h-2.5 bg-white/20 rounded-full w-1/2"></div>
            </div>
          </div>

          {/* Row 2 - Bar Chart */}
          <div className="bg-white/20 hover:bg-white/30 transition-all rounded-2xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="h-2.5 bg-white/30 rounded-full w-11/12"></div>
              <div className="h-2.5 bg-white/20 rounded-full w-2/3"></div>
            </div>
          </div>

          {/* Row 3 - Award */}
          <div className="bg-white/20 hover:bg-white/30 transition-all rounded-2xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="h-2.5 bg-white/30 rounded-full w-4/5"></div>
              <div className="h-2.5 bg-white/20 rounded-full w-3/5"></div>
            </div>
          </div>

        </div>

        {/* Bottom Stats Bar Chart */}
        <div className="bg-white rounded-2xl p-6 mt-6">
          {/* Bar Chart */}
          <div className="flex items-end gap-3 h-28 mb-6">
            <div className="flex-1 bg-violet-300 rounded-t-xl h-[45%]"></div>
            <div className="flex-1 bg-violet-400 rounded-t-xl h-[65%]"></div>
            <div className="flex-1 bg-violet-300 rounded-t-xl h-[35%]"></div>
            <div className="flex-1 bg-violet-500 rounded-t-xl h-[80%]"></div>
            <div className="flex-1 bg-violet-600 rounded-t-xl h-[95%]"></div>
            <div className="flex-1 bg-violet-500 rounded-t-xl h-[70%]"></div>
          </div>

          {/* Percentage Text */}
          <div className="text-center">
            <div className="text-4xl font-bold text-gray-800">+45%</div>
            <div className="text-sm text-gray-500 font-medium">This week</div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PageTwoVisual;