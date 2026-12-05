import { SectionBody, SectionHeader, Reveal } from './ui';

// Verification links (`url`) are kept in the data but not shown for now.
const certifications = [
  {
    title: 'Seize the Moment: Software Development Training',
    issuer: 'Ontario Tech University via Brilliant Catalyst',
    date: 'October 2024',
    description: 'A comprehensive course on software development covering methodologies like Waterfall and Agile, coding skills, cloud computing, software testing, and version control for effective project management.',
    url: 'https://verified.sertifier.com/en/verify/51757711823358/'
  },
  {
    title: 'Harvard CS50x: Introduction to Computer Science',
    issuer: 'Harvard University via edX',
    date: 'January 2025',
    description: 'A comprehensive introduction to computer science covering programming fundamentals, algorithms, data structures, Artificial intelligence, Deep learning and web development using languages like C, Python, SQL, and JavaScript.',
    url: 'https://pll.harvard.edu/course/cs50-introduction-computer-science'
  },
  {
    title: 'Python Bootcamp: From Zero to Hero in Python',
    issuer: 'Udemy',
    date: 'August 2020',
    description: 'An in-depth course covering Python fundamentals, object-oriented programming, data structures, and other advanced techniques including real-world applications for automation and data processing.',
    url: 'https://www.udemy.com/certificate/UC-87877d62-3c66-4547-a35b-da992f714ddb/'
  },
  {
    title: 'Harvard CS50: Introduction to Artificial Intelligence with Python',
    issuer: 'Harvard University via edX',
    date: 'December 2024',
    description: 'Explored foundational concepts of artificial intelligence, including graph search algorithms, machine learning, reinforcement learning, and optimization. Built intelligent systems and applications using Python and machine learning libraries, with a focus on technologies like game-playing engines, recommendation systems, and handwriting recognition.',
    url: 'https://pll.harvard.edu/course/cs50s-introduction-artificial-intelligence-python'
  },
  {
    title: 'Harvard CS50W: Web Programming with Python and JavaScript',
    issuer: 'Harvard University via edX',
    date: 'Currently Enrolled',
    description: 'Developed web applications using HTML, CSS, JavaScript, Python, and Django. Worked on database design, API integration, scalability, security, and user experience. Leveraged tools like Git, Heroku, and SQL to design, implement, and deploy dynamic, scalable web applications.',
    url: 'https://pll.harvard.edu/course/cs50s-web-programming-python-and-javascript'
  },
  {
    // Not earned yet: rendered with a "Planned" badge and dashed border.
    title: 'NVIDIA-Certified Associate (NCA-AMAD or NCA-GENL)',
    issuer: 'NVIDIA',
    date: 'Planned: January 2027',
    description: 'Planned certification, not yet earned. I intend to sit one of the NVIDIA associate exams (NCA-AMAD or NCA-GENL) in January 2027.',
    url: '',
    planned: true
  }
];

export default function Certifications() {
  return (
    <SectionBody>
      <SectionHeader eyebrow="Certifications" title="Courses and certificates" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <Reveal
            key={cert.title}
            delay={Math.min(i, 5) * 0.04}
            className={`rounded-xl border p-6 ${
              cert.planned ? 'border-dashed border-amber-400/30 bg-transparent' : 'border-white/10 bg-white/[0.02]'
            }`}
          >
            {cert.planned && (
              <p className="mb-3 inline-block rounded-md border border-amber-400/30 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-amber-300">
                Planned · not yet earned
              </p>
            )}
            <h3 className="font-semibold leading-snug text-white">{cert.title}</h3>
            <p className="mt-1 text-sm text-zinc-500">
              {cert.issuer} · {cert.date}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{cert.description}</p>
          </Reveal>
        ))}
      </div>
    </SectionBody>
  );
}
