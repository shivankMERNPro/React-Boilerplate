const StepsSection = () => (
  <section className="bg-purple-700/20 border border-purple-500/30 rounded-2xl p-10 mt-12 backdrop-blur">
    <h2 className="text-3xl font-bold text-white text-center mb-8">
      How it works
    </h2>

    <div className="space-y-6">
      {[
        "Upload your media files (images, videos, or documents)",
        "AI analyzes content and generates descriptions, tags, and topics",
        "Search using natural language or filter by type and tags",
        "View, download, and manage your media library",
      ].map((step, index) => (
        <div key={index} className="flex items-start gap-4">
          <div className="bg-pink-500 text-white h-10 w-10 flex items-center justify-center rounded-full text-lg font-bold">
            {index + 1}
          </div>
          <p className="text-purple-200 text-lg">{step}</p>
        </div>
      ))}
    </div>
  </section>
);

export default StepsSection;
