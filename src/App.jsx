import profilePic from './assets/picture.png'
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  User, 
  Briefcase, 
  BookOpen, 
  GraduationCap, 
  FileText, 
  Award, 
  Mail, 
  Phone, 
  MapPin, 
  Link, 
  ChevronRight, 
  ChevronLeft,
  Github,
  Twitter,
  Linkedin,
  Globe,
  ArrowUp,
  Search,
  Menu,
  X
} from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrollY = React.useRef(0);
  const [, forceUpdate] = React.useState(false);


  useEffect(() => {
    const handleScroll = () => {
      scrollY.current = window.scrollY;
      forceUpdate(v => !v); // triggers ONLY button update
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);













  const sections = [
    { id: 'about', title: 'ABOUT', icon: User },
    { id: 'career', title: 'CAREER', icon: Briefcase },
    { id: 'publications', title: 'PUBLICATIONS', icon: BookOpen },
    { id: 'research', title: 'RESEARCH', icon: GraduationCap },
    { id: 'certificates', title: 'CERTIFICATES', icon: FileText },
    { id: 'initiatives', title: 'INITIATIVES', icon: Award },
    { id: 'studies', title: 'STUDIES', icon: BookOpen },
    { id: 'communication', title: 'COMMUNICATION', icon: Mail }
  ];

  const personalInfo = {
    name: 'DAHIRU TANKO',
    title: 'Ph.D. Candidate in Digital Forensics Engineering',
    location: 'Elazig, Turkey',
    phone: '+905419626114',
    email: 'tankodahiru07@gmail.com',
    orcid: '0000-0001-7376-3306',
    scholar: 'https://scholar.google.com/citations?user=CgSHTCcAAAAJ&hl=en'
  };

  const careerExperience = [
    {
      title: 'Ph.D. Research Fellow (Biometric Forensic Lab)',
      institution: 'Firat University, Elazig, Turkey',
      period: '09/2023 – Present',
      responsibilities: [
        'Conducting and supporting research in the field of Digital Forensics and Artificial Intelligence.',
        'Conducting research in biomedical signal processing and EEG-based diagnosis tools.',
        'Preparing progress reports and aligning project outcomes with academic and grant objectives.'
      ]
    },
    {
      title: 'Cambridge ICT Instructor',
      institution: 'Gokkusagi International College, Izmir, Turkey',
      period: '06/2022 – 06/2023',
      responsibilities: [
        'Taught Cambridge A-Level and IGCSE ICT curriculum with modern instructional tools.',
        'Mentored students in national competitions (e.g., Teknofest) and led training in web/smart systems.'
      ]
    },
    {
      title: 'Graduate Student (Biometric Forensic Lab)',
      institution: 'Firat University, Elazig, Turkey',
      period: '02/2020 – 02/2022',
      responsibilities: [
        'Contributed to research on biomedical signal processing and EEG-based diagnosis tools.',
        'Participated in proposal writing and internal research symposiums.'
      ]
    },
    {
      title: 'IT Specialist',
      institution: 'TarbiyahBooksPlus, Abuja, Nigeria',
      period: '05/2017 – 12/2019',
      responsibilities: [
        'Ensured robust network security with proactive vulnerability testing and system hardening.',
        'Administered cloud-based platforms, including Google Workspace.'
      ]
    }
  ];

  const education = [
    {
      degree: 'Ph.D. in Digital Forensics Engineering',
      institution: 'Firat University, Elazig, Turkey',
      period: 'Expected 01/2026',
      cgpa: '3.9/4.0'
    },
    {
      degree: 'Master of Science, Digital Forensics Engineering (Cyber Forensics)',
      institution: 'Firat University, Elazig, Turkey',
      period: 'February 2022',
      cgpa: '3.69/4.0'
    },
    {
      degree: 'Bachelor of Engineering, Electrical Electronic Engineering',
      institution: 'Federal University of Technology, Minna, Nigeria',
      period: 'October 2016',
      cgpa: ''
    }
  ];

  const publications = [
    {
      title: 'TurkerPat: EEG-Based Detection of Hunger, Thirst, and Nicotine Withdrawal',
      date: 'November 2025',
      doi: '10.1016/j.physbeh.2025.115156',
      journal: 'SCIE, Q2'
    },
    {
      title: 'TBP-XFE: A transformer-based explainable framework for EEG music genre classification with hemispheric and directed lobish analysis',
      date: 'May 2025',
      doi: '10.1016/j.apacoust.2025.110855',
      journal: 'SCIE, Q1'
    },
    {
      title: 'Zipper Pattern: An Investigation into Psychotic Criminal Detection Using EEG Signals',
      date: 'Jan 2025',
      doi: '10.3390/diagnostics15020154',
      journal: 'SCIE, Q2'
    },
    {
      title: 'CubicPat: Investigation on the Mental Performance and Stress Detection Using EEG Signal',
      date: 'Feb 2025',
      doi: '10.3390/diagnostics15030363',
      journal: 'SCIE, Q2'
    },
    {
      title: 'Automated speech emotion polarization for a distance education system based on orbital local binary pattern and an appropriate sub-band selection technique',
      date: 'June 2023',
      doi: '10.1007/s11042-023-14648-y',
      journal: 'SCIE, Q1'
    },
    {
      title: 'Regression Methods for Social Media Data Analysis',
      date: 'May 2022',
      doi: '10.1007/s11042-023-14648-y',
      journal: 'SCIE, Q1'
    },
    {
      title: 'EPSPatNet86: eight-pointed star pattern learning network for detection ADHD disorder using EEG signals',
      date: 'April 2022',
      doi: '10.1088/1361-6579/ac59dc',
      journal: 'SCIE, Q2'
    },
    {
      title: 'Shoelace pattern-based speech emotion recognition of the lecturers in distance education',
      date: 'Feb 2022',
      doi: '10.1016/j.apacoust.2022.108637',
      journal: 'SCIE, Q1'
    },
    {
      title: 'EEG-based emotion recognition using tunable Q wavelet transform and rotation forest ensemble classifier',
      date: 'June 2021',
      doi: '10.1016/j.bspc.2021.102648',
      journal: 'Biomedical Signal Processing and Control, SCIE, Q1'
    },
    {
      title: 'Local binary pattern-based feature extraction and machine learning for epileptic seizure prediction and detection',
      date: 'Dec 2020',
      doi: '10.1088/1361-6579/ac59dc',
      journal: 'SCIE, Q2'
    }
  ];

  const researchInterests = [
    'Digital Forensics', 'Cyber Forensics', 'Mobile & Multimedia Forensics', 'Malware Analysis', 'Cybersecurity',
    'Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Audio Processing', 'Biomedical Signal Processing',
    'Open-Source Intelligence (OSINT)', 'Python', 'MATLAB', 'JavaScript'
  ];

  const projectsAndAwards = [
    {
      title: 'TÜBİTAK Project – Creating a Brain-Based Linguistic Development Exploration Architecture Using Machine Learning Methods: Explorer',
      status: 'Ongoing'
    },
    {
      title: 'Fully Funded M.Sc. Scholarship by the Nigerian IT Development Fund',
      status: 'Completed'
    }
  ];

  const references = [
    {
      name: 'Prof. Dr. Sengul DOGAN',
      position: 'Head of Department, Digital Forensics Engineering',
      institution: 'Firat University, Turkey'
    },
    {
      name: 'Prof. Dr. Turker TUNCER',
      position: 'Department of Digital Forensics Engineering',
      institution: 'Firat University, Turkey'
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const Sidebar = () => (
    <motion.aside 
      className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-gray-800 text-white p-6 flex flex-col justify-between"
      initial={false} //{{ x: -300 }}
      animate={{ x: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="space-y-8">
        <div className="text-center">
          <div className="w-32 h-32 mx-auto rounded-lg overflow-hidden mb-4">
            <img src={profilePic} alt="Profile" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-xl font-bold">{personalInfo.name}</h1>
          <p className="text-sm text-gray-300 mt-1">{personalInfo.title}</p>
          <p className="text-xs text-gray-400 mt-2">Digital Forensics Engineering</p>
        </div>

        <nav className="space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => {
                setActiveSection(section.id);
                setIsMenuOpen(false);
              }}
              className={`flex items-center w-full px-4 py-3 rounded-lg transition-colors ${
                activeSection === section.id 
                  ? 'bg-teal-500 text-white' 
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              <section.icon className="w-5 h-5 mr-3" />
              <span className="font-medium">{section.title}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="pt-6 border-t border-gray-700">
        <div className="flex space-x-4">
          <a href="#" className="text-gray-400 hover:text-white">
            <Twitter size={20} />
          </a>
          <a href="#" className="text-gray-400 hover:text-white">
            <Linkedin size={20} />
          </a>
          <a href="#" className="text-gray-400 hover:text-white">
            <Github size={20} />
          </a>
          <a href="#" className="text-gray-400 hover:text-white">
            <Globe size={20} />
          </a>
        </div>
        <div className="mt-4 text-xs text-gray-500">
          © 2026 Dahiru Tanko
        </div>
      </div>
    </motion.aside>
  );

  const Header = () => (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-gray-900"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="hidden md:flex items-center space-x-1">
            <Home className="w-5 h-5 text-teal-500" />
            <span className="text-sm text-gray-500">CURRENT: 05/01/2026</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Mail size={16} />
            <span>{personalInfo.email}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Phone size={16} />
            <span>{personalInfo.phone}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <MapPin size={16} />
            <span>{personalInfo.location}</span>
          </div>
        </div>
      </div>
    </header>
  );

  const AboutSection = () => (
    <motion.div 
      className="ml-64 pt-20 pb-10 px-8"
      initial={false} //{{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 bg-teal-500 rounded flex items-center justify-center mr-3">
            <User className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">ABOUT</h2>
        </div>
        <div className="border-b-2 border-teal-500 w-12"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-gray-100 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">PERSONAL DETAILS</h3>
            <div className="space-y-3">
              <div className="flex items-center p-3 bg-white rounded">
                <Mail className="w-5 h-5 text-gray-500 mr-3" />
                <span className="text-gray-700">{personalInfo.email}</span>
              </div>
              <div className="flex items-center p-3 bg-white rounded">
                <Phone className="w-5 h-5 text-gray-500 mr-3" />
                <span className="text-gray-700">{personalInfo.phone}</span>
              </div>
              <div className="flex items-center p-3 bg-white rounded">
                <MapPin className="w-5 h-5 text-gray-500 mr-3" />
                <span className="text-gray-700">{personalInfo.location}</span>
              </div>
              <div className="flex items-center p-3 bg-white rounded">
                <Link className="w-5 h-5 text-gray-500 mr-3" />
                <a href={personalInfo.scholar} target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-teal-600">
                  Google Scholar Profile
                </a>
              </div>
              <div className="flex items-center p-3 bg-white rounded">
                <Link className="w-5 h-5 text-gray-500 mr-3" />
                <span className="text-gray-700">ORCID: {personalInfo.orcid}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">PROFESSIONAL SUMMARY</h3>
            <p className="text-gray-700 leading-relaxed">
              Ph.D.(in view) in Digital Forensics Engineering with a visionary interdisciplinary research agenda at the intersection of Artificial Intelligence, Biomedical Signal Processing, and Cybersecurity. My research focuses on building intelligent systems for high-impact applications, including mental health detection, fraud prevention, speech emotion recognition, and forensic investigations. With a proven publication record and experience in mentoring, teaching, and collaborative international research, I aim to contribute to groundbreaking research and foster inclusive academic excellence.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">RESEARCH INTERESTS & SKILLS</h3>
            <div className="flex flex-wrap gap-2">
              {researchInterests.map((interest, index) => (
                <span key={index} className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs">
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">PROJECTS AND AWARDS</h3>
            <div className="space-y-4">
              {projectsAndAwards.map((project, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded">
                  <h4 className="font-medium text-gray-800">{project.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{project.status}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">REFERENCES</h3>
            <div className="space-y-4">
              {references.map((ref, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded">
                  <h4 className="font-medium text-gray-800">{ref.name}</h4>
                  <p className="text-sm text-gray-600">{ref.position}</p>
                  <p className="text-sm text-gray-600">{ref.institution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const CareerSection = () => (
    <motion.div 
      className="ml-64 pt-20 pb-10 px-8"
      initial={false}//{{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 bg-teal-500 rounded flex items-center justify-center mr-3">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">CAREER</h2>
        </div>
        <div className="border-b-2 border-teal-500 w-12"></div>
      </div>

      <div className="space-y-6">
        {careerExperience.map((experience, index) => (
          <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">{experience.title}</h3>
                <p className="text-gray-600">{experience.institution}</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500 mb-1">{experience.period}</div>
                <div className="flex items-center text-sm text-gray-500">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>Elazig</span>
                </div>
              </div>
            </div>
            
            <div className="border-l-4 border-teal-500 pl-4">
              <ul className="space-y-2">
                {experience.responsibilities.map((responsibility, idx) => (
                  <li key={idx} className="text-gray-700 text-sm">
                    • {responsibility}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  const PublicationsSection = () => (
    <motion.div 
      className="ml-64 pt-20 pb-10 px-8"
      initial={false} //{{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 bg-teal-500 rounded flex items-center justify-center mr-3">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">PUBLICATIONS</h2>
        </div>
        <div className="border-b-2 border-teal-500 w-12"></div>
      </div>

      <div className="space-y-6">
        {publications.map((pub, index) => (
          <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{pub.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{pub.date}</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500 mb-1">{pub.journal}</div>
                <div className="text-sm text-gray-500">
                  DOI: <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">
                    {pub.doi}
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  const ResearchSection = () => (
    <motion.div 
      className="ml-64 pt-20 pb-10 px-8"
      initial={false} //{{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 bg-teal-500 rounded flex items-center justify-center mr-3">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">RESEARCH</h2>
        </div>
        <div className="border-b-2 border-teal-500 w-12"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Current Research Focus</h3>
          <p className="text-gray-700 mb-4">
            My current research focuses on developing intelligent systems at the intersection of Artificial Intelligence, Biomedical Signal Processing, and Cybersecurity. I am particularly interested in:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li>• Mental health detection using EEG signals</li>
            <li>• Fraud prevention systems using AI</li>
            <li>• Speech emotion recognition for educational applications</li>
            <li>• Forensic investigations enhanced by machine learning</li>
            <li>• Biomedical signal processing for diagnostic tools</li>
          </ul>
        </div>

        <div className="bg-white rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Research Methodology</h3>
          <p className="text-gray-700 mb-4">
            I employ a multidisciplinary approach combining:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li>• Advanced signal processing techniques</li>
            <li>• Deep learning and neural networks</li>
            <li>• Feature extraction and selection methods</li>
            <li>• Statistical analysis and validation</li>
            <li>• Cross-disciplinary collaboration</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Research Projects</h3>
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded">
            <h4 className="font-medium text-gray-800">Brain-Based Linguistic Development Exploration Architecture</h4>
            <p className="text-sm text-gray-600 mt-1">Funded by TÜBİTAK, ongoing project focusing on creating a machine learning-based architecture for linguistic development exploration using brain signals.</p>
          </div>
          <div className="p-4 bg-gray-50 rounded">
            <h4 className="font-medium text-gray-800">EEG-Based Diagnosis Tools</h4>
            <p className="text-sm text-gray-600 mt-1">Developing diagnostic tools for various neurological conditions using EEG signal analysis and machine learning algorithms.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const StudiesSection = () => (
    <motion.div 
      className="ml-64 pt-20 pb-10 px-8"
      initial={false} //{{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 bg-teal-500 rounded flex items-center justify-center mr-3">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">STUDIES</h2>
        </div>
        <div className="border-b-2 border-teal-500 w-12"></div>
      </div>

      <div className="space-y-6">
        {education.map((edu, index) => (
          <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">{edu.degree}</h3>
                <p className="text-gray-600">{edu.institution}</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500 mb-1">{edu.period}</div>
                {edu.cgpa && (
                  <div className="text-sm text-gray-500">
                    CGPA: {edu.cgpa}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  const CommunicationSection = () => (
    <motion.div 
      className="ml-64 pt-20 pb-10 px-8"
      initial={false} //{{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 bg-teal-500 rounded flex items-center justify-center mr-3">
            <Mail className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">COMMUNICATION</h2>
        </div>
        <div className="border-b-2 border-teal-500 w-12"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Contact Information</h3>
          <div className="space-y-4">
            <div className="flex items-center p-3 bg-gray-50 rounded">
              <Mail className="w-5 h-5 text-gray-500 mr-3" />
              <span className="text-gray-700">{personalInfo.email}</span>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded">
              <Phone className="w-5 h-5 text-gray-500 mr-3" />
              <span className="text-gray-700">{personalInfo.phone}</span>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded">
              <MapPin className="w-5 h-5 text-gray-500 mr-3" />
              <span className="text-gray-700">{personalInfo.location}</span>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded">
              <Link className="w-5 h-5 text-gray-500 mr-3" />
              <a href={personalInfo.scholar} target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-teal-600">
                Google Scholar Profile
              </a>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded">
              <Link className="w-5 h-5 text-gray-500 mr-3" />
              <span className="text-gray-700">ORCID: {personalInfo.orcid}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Connect With Me</h3>
          <div className="flex flex-col space-y-4">
            <a href="#" className="flex items-center p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors">
              <Twitter className="w-5 h-5 text-gray-500 mr-3" />
              <span className="text-gray-700">Twitter</span>
            </a>
            <a href="#" className="flex items-center p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors">
              <Linkedin className="w-5 h-5 text-gray-500 mr-3" />
              <span className="text-gray-700">LinkedIn</span>
            </a>
            <a href="#" className="flex items-center p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors">
              <Github className="w-5 h-5 text-gray-500 mr-3" />
              <span className="text-gray-700">GitHub</span>
            </a>
            <a href="#" className="flex items-center p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors">
              <Globe className="w-5 h-5 text-gray-500 mr-3" />
              <span className="text-gray-700">Personal Website</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderActiveSection = () => {
    switch(activeSection) {
      case 'about':
        return <AboutSection />;
      case 'career':
        return <CareerSection />;
      case 'publications':
        return <PublicationsSection />;
      case 'research':
        return <ResearchSection />;
      case 'studies':
        return <StudiesSection />;
      case 'communication':
        return <CommunicationSection />;
      default:
        return <AboutSection />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Sidebar />
      <Header />
      
      {renderActiveSection()}
      
      <AnimatePresence>
        {scrollY > 300 && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 bg-teal-500 text-white p-3 rounded-full shadow-lg hover:bg-teal-600 transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;