import React from "react";

// MUI Icons
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import BoltIcon from "@mui/icons-material/Bolt";
import SearchIcon from "@mui/icons-material/Search";

// Components :-
import Heading from "../../components/public/homeComponents/Heading";
import FeaturesSection from "../../components/public/homeComponents/FeaturesSection";
import StepsSection from "../../components/public/homeComponents/StepsSection";

const HomeContainer = () => {
  const featureData = [
    {
      id: "feature-1",
      icon: <CloudUploadIcon fontSize="large" />,
      title: "Smart Upload",
      description:
        "Upload images, videos, and documents. Our AI automatically processes them in the background.",
    },
    {
      id: "feature-2",
      icon: <BoltIcon fontSize="large" />,
      title: "AI Analysis",
      description:
        "Automatic description generation, intelligent tagging, and topic extraction using GPT-4.",
    },
    {
      id: "feature-3",
      icon: <SearchIcon fontSize="large" />,
      title: "Semantic Search",
      description:
        "Find media using natural language. Search by meaning, not just keywords.",
    },
  ];

  return (
    <div>
      <Heading />
      <FeaturesSection features={featureData} />
      <StepsSection />
    </div>
  );
};

export default HomeContainer;
