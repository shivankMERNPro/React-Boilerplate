import React from "react";
import { Box } from "@mui/material";

/**
 * PageContainer provides a centralized, responsive layout wrapper for all pages.
 * It ensures consistent horizontal padding and maximum width across the application.
 */
const PageContainer = ({ children, className = "", maxWidth = "max-w-[1400px]" }) => {
  return (
    <Box className={`pb-24 animate-fade-in transition-colors duration-300 w-full`}>
      {/* Centralized background decorative glimpse */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />
      
      <div className={`container mx-auto px-4 sm:px-6 lg:px-8 ${maxWidth} flex flex-col gap-8 pt-8 ${className}`}>
        {children}
      </div>
    </Box>
  );
};

export default PageContainer;
