import { BookOpen, Clapperboard, Headphones, Palette } from "lucide-react";

const hobbies = [
  {
    title: "Journaling",
    icon: BookOpen,
    description: "Writing down daily thoughts, personal reflections, and quiet moments to unwind and clear my mind.",
  },
  {
    title: "Movies",
    icon: Clapperboard,
    description: "Watching compelling films and storytelling across different genres during downtime.",
  },
  {
    title: "Music",
    icon: Headphones,
    description: "Listening to music that sets the mood, helps me focus, and keeps me company.",
  },
  {
    title: "Draw",
    icon: Palette,
    description: "Sketching ideas and practicing creative illustration in my free time.",
  },
];

export default function Hobbies() {
  return (
    <div className="bg-hobbies min-h-[calc(100vh-4rem)] px-4 py-6">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="text-center">
          <h1 className="oval-title font-display outline-text text-4xl tracking-wide md:text-5xl">
            HOBBIES &amp; INTERESTS
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {hobbies.map((hobby) => {
            const Icon = hobby.icon;
            return (
              <div key={hobby.title} className="card-pink flex items-start gap-3 p-5">
                <div className="icon-circle icon-circle-yellow">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h2 className="mb-1 font-bold">{hobby.title}</h2>
                  <p className="card-blue rounded-xl p-3 text-sm font-semibold leading-snug !rounded-2xl !shadow-md">
                    {hobby.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
