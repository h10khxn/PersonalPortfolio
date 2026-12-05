import { Stage } from './ui';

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

type Cert = (typeof certifications)[number];

// Three states: finished, currently enrolled, or planned (not yet earned).
const stateOf = (c: Cert) =>
  'planned' in c && c.planned ? 'planned' : /enrolled/i.test(c.date) ? 'running' : 'passed';

const earned = certifications.filter((c) => stateOf(c) === 'passed').length;

function State({ cert }: { cert: Cert }) {
  const state = stateOf(cert);
  if (state === 'passed') {
    return (
      <span className="inline-flex items-center gap-1.5 font-condensed text-[14px] font-semibold text-ink">
        <span className="h-2 w-2 rounded-full bg-ink" />
        Completed
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-condensed text-[14px] font-semibold text-alarm-text">
      <span className={`h-2 w-2 rounded-full border-2 border-alarm ${state === 'planned' ? 'border-dashed' : ''}`} />
      {state === 'planned' ? 'Planned, not yet earned' : 'In progress'}
    </span>
  );
}

export default function Certifications() {
  return (
    <Stage
      index="04"
      name="Validate"
      log={`${earned} completed, ${certifications.length - earned} open`}
      title="Courses and certificates"
    >
      <ul className="divide-y divide-ink/15 border-y-2 border-ink">
        {certifications.map((cert) => (
          <li key={cert.title} className="grid gap-x-10 gap-y-2 py-6 md:grid-cols-[1fr_13rem]">
            <div className="max-w-3xl">
              <h3 className="font-semibold text-ink">{cert.title}</h3>
              <p className="mt-0.5 font-condensed text-[14px] text-steel">
                {cert.issuer}, {cert.date.replace(/^Planned: /, '')}
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-steel">{cert.description}</p>
            </div>
            <div className="md:pt-0.5 md:text-right">
              <State cert={cert} />
            </div>
          </li>
        ))}
      </ul>
    </Stage>
  );
}
