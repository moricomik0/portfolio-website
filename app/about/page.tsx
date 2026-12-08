const skills = [
  "JavaScript/TypeScript",
  "React & Next.js",
  "Tailwind CSS",
  "Node.js & Express",
  "MySQL / Oracle",
  "Git & GitHub",
  "REST APIs & GraphQL",
  "Shadcn UI",
];

export default function About() {
  return (
    <div className="bg-about min-h-[calc(100vh-4rem)] px-4 py-6">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="text-center">
          <h1 className="oval-title font-display outline-text text-4xl tracking-wide md:text-5xl">ABOUT ME</h1>
        </div>

        <section className="card-pink p-8 text-justify font-semibold leading-relaxed">
          <p>
            I&apos;m Miko Morico, a 20-year-old college student from Naga College Foundation. As an introverted
            person, navigating busy student life and social situations can be completely overwhelming — honestly,
            there are times when I&apos;m just trying hard not to pass out mid-situation. But beneath the quiet
            exterior, I&apos;m just someone taking things one day at a time, finding my footing, and pushing
            through the anxiety.
          </p>
          <p className="mt-6">
            Everything I do right now is driven by one big goal: working hard to make my mom proud. I miss her more
            than words can say, and my ultimate dream is to reach a point where she can finally resign from her
            job, come back to her home country for good, and never have to worry again. Until then, I&apos;m
            putting in the hours, studying, and doing everything I can to make her sacrifices worth it.
          </p>
        </section>

        <section className="card-pink p-6">
          <h2 className="font-bold">Skills &amp; Technologies</h2>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 font-semibold">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
