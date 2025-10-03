import React, { useEffect } from "react";
import { Loader2 } from "lucide-react";

const FullScreenLoader = () => {
    useEffect(() => {
        // Disable scroll
        document.body.classList.add("overflow-hidden");
        return () => {
            // Re-enable scroll
            document.body.classList.remove("overflow-hidden");
        };
    }, []);
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
    );
};

export default FullScreenLoader;
