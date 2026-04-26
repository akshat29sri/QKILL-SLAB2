const navLinks = ["Courses", "Practice", "Scholarships", "Job Bootcamp", "For Business"];

const featuredPrograms = [
  {
    title: "Full Stack Web Development with GenAI",
    badge: "Most Popular",
    duration: "9 months",
    learners: "12,000+ learners",
    fee: "Starting at Rs 7,999/month",
  },
  {
    title: "Data Analytics with Power BI & SQL",
    badge: "New Launch",
    duration: "7 months",
    learners: "4,500+ learners",
    fee: "Starting at Rs 6,499/month",
  },
  {
    title: "Data Science & Machine Learning",
    badge: "Career Track",
    duration: "11 months",
    learners: "8,400+ learners",
    fee: "Starting at Rs 8,999/month",
  },
  {
    title: "DSA to Development",
    badge: "Interview Focused",
    duration: "6 months",
    learners: "20,000+ learners",
    fee: "Starting at Rs 5,999/month",
  },
];

const outcomes = [
  { value: "1.5L+", label: "Learners trained" },
  { value: "3000+", label: "Hiring partners" },
  { value: "4.8/5", label: "Average learner rating" },
  { value: "200+", label: "Live classes every month" },
];

const testimonials = [
  {
    name: "Ritika S.",
    role: "SDE-1 at PhonePe",
    text: "The structure of classes and mock interviews helped me convert my first big product company role in under 8 months.",
  },
  {
    name: "Aman Verma",
    role: "Data Analyst at Zomato",
    text: "I was from a non-CS background. The mentors broke down SQL, BI and case studies so I could confidently switch careers.",
  },
  {
    name: "Nikhil P.",
    role: "Backend Engineer at Razorpay",
    text: "The coding rounds in practice platform felt close to real interviews. That preparation made a huge difference in placements.",
  },
];

const faqs = [
  {
    q: "Who should join Coding Ninjas programs?",
    a: "Students, working professionals, and career switchers looking for structured upskilling in coding, data, or placement-focused tracks.",
  },
  {
    q: "Do I get placement support?",
    a: "Yes, most career tracks include resume reviews, mock interviews, profile building support, and hiring partner opportunities.",
  },
  {
    q: "Are classes live or recorded?",
    a: "Programs include live mentor-led classes plus recordings for revision, along with assignments and doubt support.",
  },
  {
    q: "Can beginners apply?",
    a: "Yes. Beginner-friendly cohorts start with fundamentals, then move to projects, interview prep, and guided practice.",
  },
];

function ProgramCard({ program }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <span className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
        {program.badge}
      </span>
      <h3 className="mt-3 text-lg font-semibold text-slate-900">{program.title}</h3>
      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p>{program.duration}</p>
        <p>{program.learners}</p>
        <p className="font-semibold text-slate-900">{program.fee}</p>
      </div>
      <button className="mt-5 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700">
        Explore Program
      </button>
    </article>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#fffdf8] text-slate-900">
      <div className="bg-[#fff1de] px-4 py-2 text-center text-sm text-slate-700">
        New batches starting this week. Enroll now for exclusive scholarship tests.
      </div>

      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <a href="/" className="text-xl font-black tracking-tight text-slate-900">
              coding<span className="text-orange-600">ninjas</span>
            </a>
            <nav className="hidden items-center gap-5 text-sm font-medium text-slate-700 lg:flex">
              {navLinks.map((link) => (
                <a key={link} href="/" className="transition hover:text-orange-600">
                  {link}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:block">
              Login
            </button>
            <button className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600">
              Explore Programs
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="bg-[#0b1324]">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
            <div>
              <p className="inline-flex rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-orange-300">
                Trusted by 1.5L+ learners
              </p>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                Crack top tech roles with structured learning and mentorship.
              </h1>
              <p className="mt-5 max-w-xl text-base text-slate-300 sm:text-lg">
                Learn from industry experts through live classes, projects, coding practice,
                and interview prep designed to help you become job-ready.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button className="rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
                  Book Free Counselling
                </button>
                <button className="rounded-lg border border-slate-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                  Watch Program Demo
                </button>
              </div>
              <div className="mt-9 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
                {outcomes.map((item) => (
                  <div key={item.label} className="rounded-lg bg-slate-900/70 p-3">
                    <p className="text-xl font-bold text-orange-300">{item.value}</p>
                    <p className="text-xs text-slate-300">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-2xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-orange-600">
                Upcoming Live Class
              </p>
              <h2 className="mt-3 text-2xl font-bold text-slate-900">
                How to Land an SDE Role in 2026
              </h2>
              <p className="mt-3 text-sm text-slate-600">
                Join a free expert session to understand roadmap, projects, DSA strategy, and
                interview expectations for top tech companies.
              </p>
              <div className="mt-5 rounded-lg bg-slate-100 p-4">
                <p className="text-sm font-semibold text-slate-800">Sunday, 6:00 PM IST</p>
                <p className="mt-1 text-sm text-slate-600">By Ex-Microsoft Mentor</p>
              </div>
              <button className="mt-5 w-full rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
                Reserve Seat
              </button>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm font-medium text-slate-500 sm:px-6 lg:px-8">
            <span>Amazon</span>
            <span>Google</span>
            <span>Microsoft</span>
            <span>Adobe</span>
            <span>Paytm</span>
            <span>Flipkart</span>
            <span>Razorpay</span>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-orange-600">
                Programs
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                Pick the right path for your career goals
              </h2>
            </div>
            <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
              View All Programs
            </button>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {featuredPrograms.map((program) => (
              <ProgramCard key={program.title} program={program} />
            ))}
          </div>
        </section>

        <section className="bg-[#fff4e7]">
          <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Why learners choose Coding Ninjas
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              <article className="rounded-xl border border-orange-100 bg-white p-6">
                <h3 className="text-lg font-semibold text-slate-900">Industry mentors</h3>
                <p className="mt-3 text-sm text-slate-600">
                  Learn from engineers and data experts from leading product companies with
                  practical guidance on current hiring standards.
                </p>
              </article>
              <article className="rounded-xl border border-orange-100 bg-white p-6">
                <h3 className="text-lg font-semibold text-slate-900">Project-first learning</h3>
                <p className="mt-3 text-sm text-slate-600">
                  Build portfolio-ready projects across web, backend, data, and AI tracks with
                  mentor reviews and structured feedback loops.
                </p>
              </article>
              <article className="rounded-xl border border-orange-100 bg-white p-6">
                <h3 className="text-lg font-semibold text-slate-900">Placement support</h3>
                <p className="mt-3 text-sm text-slate-600">
                  Resume workshops, mock interviews, profile reviews, and referral opportunities
                  from an ecosystem of active hiring partners.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Learner success stories
            </h2>
            <a href="/" className="text-sm font-semibold text-orange-600 hover:text-orange-700">
              Read more stories
            </a>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.name} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm leading-6 text-slate-600">{item.text}</p>
                <p className="mt-6 text-base font-semibold text-slate-900">{item.name}</p>
                <p className="text-sm text-slate-500">{item.role}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-slate-900">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-orange-300">
                Mobile App
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                Practice coding daily with guided challenges
              </h2>
              <p className="mt-4 text-sm text-slate-300">
                Solve topic-wise problems, take timed contests, revise with notes, and track your
                consistency all in one app experience.
              </p>
              <button className="mt-6 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
                Download App
              </button>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">
              <h3 className="text-lg font-semibold text-white">Top hiring domains</h3>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                {["SDE", "Data Analyst", "Data Scientist", "Backend", "Frontend", "DevOps"].map(
                  (role) => (
                    <div key={role} className="rounded-md bg-slate-700 px-3 py-2 text-slate-200">
                      {role}
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Frequently Asked Questions</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="rounded-xl border border-slate-200 bg-white p-5">
                <summary className="cursor-pointer list-none text-base font-semibold text-slate-900">
                  {faq.q}
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-[#101828]">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <p className="text-xl font-black text-white">
              coding<span className="text-orange-400">ninjas</span>
            </p>
            <p className="mt-3 text-sm text-slate-400">
              Outcome-driven learning for ambitious students and professionals.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-300">Programs</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>Web Development</li>
              <li>Data Science</li>
              <li>Data Analytics</li>
              <li>Competitive Programming</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-300">Resources</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>Practice Problems</li>
              <li>Interview Prep</li>
              <li>Free Courses</li>
              <li>Blog</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-300">Support</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>Contact</li>
              <li>FAQs</li>
              <li>Terms</li>
              <li>Privacy</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
          Copyright 2026 Coding Ninjas Clone. Built with React and Tailwind.
        </div>
      </footer>
    </div>
  );
}
