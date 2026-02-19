import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const VideoSection = () => {
  const [videos, setVideos] = useState<any[]>([]);

  useEffect(() => {
    supabase
      .from("videos")
      .select("*")
      .eq("active", true)
      .order("sort_order", { ascending: true })
      .then(({ data }) => {
        if (data && data.length > 0) setVideos(data);
        else {
          // Fallback defaults
          setVideos([
            { id: "1", type: "concept", title: "What is bedridden?", url: "https://www.youtube.com/embed/ZyhrYis509A", desc: "Understand how our 108-day care program supports bedridden patients.", badge: "📖 How It Works" },
            { id: "2", type: "volunteer", title: "A Volunteer's Story", url: "https://www.youtube.com/embed/ZyhrYis509A", desc: "See the real impact of daily check-in calls on an elderly person's day.", badge: "❤️ Real Impact" },
            { id: "3", type: "family", title: "Peace of Mind for Families", url: "https://www.youtube.com/embed/ZyhrYis509A", desc: "Hear from families how bedridden gave them confidence.", badge: "👨‍👩‍👧 Family Stories" },
          ]);
        }
      });
  }, []);

  const badgeMap: Record<string, string> = {
    concept: "📖 How It Works",
    volunteer: "❤️ Real Impact",
    family: "👨‍👩‍👧 Family Stories",
  };

  const descMap: Record<string, string> = {
    concept: "Understand how our 108-day care program supports bedridden patients and their families through compassionate volunteer calls.",
    volunteer: "See the real impact of daily check-in calls — how a simple conversation can change an elderly person's day.",
    family: "Hear from families how bedridden gave them confidence that their loved ones are cared for, even from a distance.",
  };

  return (
    <section id="videos" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-teal-green uppercase tracking-wider">Real Stories</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-charcoal mt-2">
            See bedridden <span className="text-medical-blue">in Action</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Human stories of care, connection, and comfort — because words alone don't do justice.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {videos.map((video) => (
            <div key={video.id} className="group rounded-3xl overflow-hidden bg-background border border-border shadow-card hover:shadow-cta transition-all duration-300">
              <div className="relative aspect-video bg-muted overflow-hidden">
                <iframe
                  src={video.url}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <span className="inline-block text-xs font-semibold bg-muted px-3 py-1 rounded-full text-muted-foreground mb-3">
                  {badgeMap[video.type] ?? video.type}
                </span>
                <h3 className="font-bold text-charcoal mb-2 group-hover:text-medical-blue transition-colors">{video.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{descMap[video.type] ?? ""}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          Videos focused on elderly care, bedridden patient support, and emotional wellness. Admin can update video URLs from the dashboard.
        </p>
      </div>
    </section>
  );
};

export default VideoSection;
