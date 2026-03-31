import React from "react";
import Card from "@mui/material/Card";

const FeaturesSection = ({ features }) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
      {features.map((item) => (
        <Card
          key={item.id}
          className="bg-purple-700/30 border border-purple-500/20 rounded-2xl p-6 text-center backdrop-blur"
        >
          <div className="text-3xl mb-4">{item.icon}</div>
          <h3 className="text-xl font-semibold text-white mb-2">
            {item.title}
          </h3>
          <p className="text-purple-200 text-sm">{item.description}</p>
        </Card>
      ))}
    </section>
  );
};

export default FeaturesSection;
