import React, { useState } from "react";
import { motion } from "framer-motion";


const ModeToggle = ({ value, setIsAdvancedMode }: any) => {
    const [mode, setMode] = useState(value ? 'advanced' : 'basic');

    const handleChange = (newMode: "basic" | "advanced") => {
        setMode(newMode);
        setIsAdvancedMode(newMode === "advanced");

    };

    return (
        <div className="relative flex bg-[#EFEFEF] rounded-full p-1 w-[200px] sm:w-[230px] mt-8 sm:mt-[50px] mb-6 sm:mb-[40px]">
            {/* Animated background */}
            <motion.div
                className="absolute top-1 bottom-1 w-1/2 bg-royalBlue rounded-full"
                initial={false}
                animate={{ x: mode === "basic" ? 0 : "100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />
            {/* Tabs */}
            <button
                onClick={() => handleChange("basic")}
                className={`relative flex-1 py-3 sm:py-[15px] px-4 sm:px-[30px] text-sm sm:text-base text-center font-medium z-10 transition-colors duration-200 ${mode === "basic" ? "text-white" : "text-dimGray"
                    }`}
            >
                Basic
            </button>
            <button
                onClick={() => handleChange("advanced")}
                className={`relative flex-1 text-center text-sm sm:text-base py-3 sm:py-[15px] px-4 sm:px-[30px] font-medium z-10 transition-colors duration-200 ${mode === "advanced" ? "text-white" : "text-dimGray"
                    }`}
            >
                Advance
            </button>
        </div>
    );
};

export default ModeToggle;
