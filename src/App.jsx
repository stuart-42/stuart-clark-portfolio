import React, { useState, useEffect, createContext, useContext } from 'react';
import { Mail, Linkedin, Download, ExternalLink, ChevronDown, FileText, Video, BarChart3, Code2, Award, Menu, X } from 'lucide-react';

const SKILL_ICONS = {
  Python: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
  PyTorch: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg',
  TensorFlow: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg',
  'Scikit-learn': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg',
  Pandas: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg',
  NumPy: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg',
  Matplotlib: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg',
  SQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg',
  Java: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
  FastAPI: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg',
  Streamlit: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg',
  'Streamlit Cloud': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg',
  'AWS ECS Fargate': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
  'AWS S3': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
};

const HF_SKILLS = new Set(['BERT', 'DistilBERT', 'ModernBERT', 'Transformers', 'HuggingFace', 'Sentence Transformers']);

const HuggingFaceIcon = () => (
  <svg width="13" height="13" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#FFD21E"/>
    <ellipse cx="11.5" cy="15" rx="3" ry="3.5" fill="white"/>
    <ellipse cx="20.5" cy="15" rx="3" ry="3.5" fill="white"/>
    <circle cx="11.5" cy="15.5" r="1.5" fill="#1A1A1A"/>
    <circle cx="20.5" cy="15.5" r="1.5" fill="#1A1A1A"/>
    <path d="M10 22.5C11.5 24 13.5 25 16 25s4.5-1 6-2.5C20.3 23 18.3 23.5 16 23.5S11.7 23 10 22.5z" fill="#1A1A1A"/>
  </svg>
);

const VercelIcon = () => (
  <svg width="11" height="10" viewBox="0 0 76 65" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M37.5274 0L75.0548 65H0L37.5274 0Z"/>
  </svg>
);

const SkillTag = ({ label }) => {
  const src = SKILL_ICONS[label];
  const isHF = HF_SKILLS.has(label);
  const isVercel = label === 'Vercel';
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 border border-slate-200 text-slate-700 font-mono text-xs tracking-wide">
      {isHF && <HuggingFaceIcon />}
      {isVercel && <VercelIcon />}
      {!isHF && !isVercel && src && <img src={src} alt="" width="12" height="12" className="flex-shrink-0 opacity-60" />}
      {label}
    </span>
  );
};

const DetailsContext = createContext(false);

const CollapsibleDetails = ({ children }) => {                    
  const [open, setOpen] = useState(false);
  return (
    <DetailsContext.Provider value={open}>
      <div className={`transition-[margin] duration-300 ${open ? '' : '-mb-3'}`}>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className={`flex items-center gap-2 text-sm font-mono text-slate-700 hover:text-blue-600 transition-[color,margin] duration-300 ${open ? 'mb-4' : 'mb-0'}`}
        >
          {open ? 'Hide technical details' : 'Show technical details'}
          <ChevronDown size={16} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
        {children}
      </div>
    </DetailsContext.Provider>
  );
};

const CollapsePanel = ({ children }) => {
  const open = useContext(DetailsContext);
  return (
    <div className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
      <div className="overflow-hidden" aria-hidden={!open} inert={open ? undefined : ''}>{children}</div>
    </div>
  );
};

export default function StuartClarkPortfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);

      const sections = ['home', 'about', 'project', 'skills', 'experience', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-slate-200 z-50">
        <div
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-slate-200 z-40 mt-0.5">
        <div className="max-w-6xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="font-semibold text-lg tracking-tight text-slate-900">Stuart Clark</div>
            <div className="hidden md:flex gap-8 text-sm font-mono tracking-wide">
              {['home', 'about', 'project', 'skills', 'experience', 'contact'].map(section => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors ${
                    activeSection === section ? 'text-blue-600 font-medium' : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {section === 'project' ? 'Projects' : section}
                </button>
              ))}
            </div>
            <button
              className="md:hidden p-2 text-slate-700 hover:text-slate-900 transition-colors"
              onClick={() => setMobileMenuOpen(o => !o)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-50 border-t border-slate-200 px-6 py-4 space-y-1">
            {['home', 'about', 'project', 'skills', 'experience', 'contact'].map(section => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`block w-full text-left py-3 capitalize text-sm font-mono transition-colors border-b border-slate-100 last:border-0 ${
                  activeSection === section ? 'text-blue-600 font-medium' : 'text-slate-700'
                }`}
              >
                {section === 'project' ? 'Projects' : section}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="flex items-center justify-center px-6 pt-16" style={{ minHeight: '74vh' }}>
        <div className="max-w-4xl mx-auto w-full">
          <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
            <div className="flex-1 min-w-0">
              <div className="inline-block px-3 py-1 bg-white border border-slate-200 text-slate-700 font-mono text-xs tracking-widest mb-6 animate-[fadeIn_0.6s_ease-out]">
                Open to Opportunities
              </div>

              <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-[fadeIn_0.8s_ease-out] leading-tight text-slate-900">
                AI Engineer for<br />
                regulated, high-stakes services
              </h1>

              <p className="text-xl md:text-2xl text-slate-700 mb-8 max-w-2xl animate-[fadeIn_1s_ease-out] leading-relaxed">
                Evaluation and reliability for language-model systems — where tested code carries the risk and a person approves the output. Backed by 18 years in health and safety and public health.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-start animate-[fadeIn_1.2s_ease-out]">
                <a
                  href="https://youtu.be/ixgaJu1ssU4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-sm hover:bg-blue-700 transition-colors"
                >
                  <Video size={20} />
                  Watch Demo Video
                </a>
                <a
                  href="https://drive.google.com/file/d/1KnqiMBgV2T_Ur_c415AcwxtDlS6pHMHw/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 border border-slate-200 text-slate-700 rounded-sm hover:border-blue-600 hover:text-blue-600 transition-colors"
                >
                  <FileText size={20} />
                  Read the Dissertation
                </a>
              </div>

              {/* Metric badges */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-6">
                <span className="inline-flex items-center px-2.5 py-0.5 border border-slate-300 rounded-sm text-xs font-mono tracking-wide text-slate-600">Macro-AUC 0.78</span>
                <span className="inline-flex items-center px-2.5 py-0.5 border border-slate-300 rounded-sm text-xs font-mono tracking-wide text-slate-600">180k+ OSHA records</span>
                <span className="inline-flex items-center px-2.5 py-0.5 border border-slate-300 rounded-sm text-xs font-mono tracking-wide text-slate-600">Deployed on AWS ECS (demo video)</span>
                <span className="inline-flex items-center px-2.5 py-0.5 border border-slate-300 rounded-sm text-xs font-mono tracking-wide text-slate-600">Open source</span>
              </div>
            </div>

            {/* Window-chrome product thumbnail */}
            <a
              href="https://youtu.be/ixgaJu1ssU4"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 block w-full md:w-[280px] border border-slate-200 rounded-md shadow-sm hover:shadow-md transition-shadow overflow-hidden bg-white"
            >
              <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 border-b border-slate-200">
                <span className="w-2 h-2 rounded-full bg-red-400" />
                <span className="w-2 h-2 rounded-full bg-yellow-400" />
                <span className="w-2 h-2 rounded-full bg-green-400" />
                <div className="flex-1 ml-2 px-2 py-0.5 bg-white border border-slate-200 rounded-sm text-xs text-slate-500 font-mono truncate">Recorded walkthrough</div>
              </div>
              <img
                src="/triage-ui.jpg"
                alt="RAG triage system — live deployment"
                className="w-full h-[180px] object-cover object-top"
              />
              <div className="px-3 py-2 bg-white border-t border-slate-100 text-xs font-mono text-slate-500 tracking-wide text-center">2-minute walkthrough · click to watch</div>
            </a>
          </div>
          <div className="flex justify-center mt-16">
            <button
              onClick={() => scrollToSection('about')}
              className="animate-bounce text-slate-500 hover:text-slate-700 transition-colors"
            >
              <ChevronDown size={32} />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="flex items-center px-6 py-24 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <img
              src="/headshot.png"
              alt="Stuart Clark"
              className="w-[3.25rem] h-[3.25rem] rounded-full object-cover border-2 border-white shadow-sm flex-shrink-0"
              onError={e => { e.currentTarget.style.display = 'none'; }}
            />
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">About Me</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                I hold an <strong>MSc in Computer Science with AI</strong> from Northumbria University,
                bringing a unique perspective to the field through my extensive background in health and safety consulting.
              </p>

              <p className="text-lg text-slate-700 leading-relaxed">
                After 18 years managing workplace safety across diverse industries, I recognised how AI could
                transform risk management. This led me to pursue advanced studies in machine learning and natural
                language processing.
              </p>

              <p className="text-lg text-slate-700 leading-relaxed">
                My dissertation focuses on using <strong>Transformer models and Explainable AI</strong> to predict
                incident severity from safety reports—combining my domain expertise with technical skills to solve
                problems I've experienced firsthand.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-50 p-6 rounded-sm border border-slate-200">
                <h3 className="font-semibold text-lg mb-3 text-slate-900">What I Bring</h3>
                <ul className="space-y-3 text-slate-700">
                  <li className="flex items-start gap-3">
                    <span className="text-slate-500 mt-1">•</span>
                    <span>Real-world understanding of occupational safety challenges</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-slate-500 mt-1">•</span>
                    <span>Hands-on experience with modern ML/NLP techniques</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-slate-500 mt-1">•</span>
                    <span>Risk assessment and data-driven decision making</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-slate-500 mt-1">•</span>
                    <span>Passionate about applying AI for social good</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-50 p-6 rounded-sm border border-slate-200">
                <h3 className="font-semibold text-lg mb-2 text-slate-900">Currently Seeking</h3>
                <p className="text-slate-700">
                  AI engineer roles focused on evaluation and reliability in regulated and public services — remote.
                  Years of investigating incidents and controlling risk in regulated settings is my differentiator.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project Section */}
      <section id="project" className="min-h-screen px-6 py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Projects</h2>
            <p className="text-xl text-slate-700 max-w-3xl mx-auto">
              Applied AI in regulated, public-facing settings
            </p>
          </div>

          {/* Apprenticeship Navigator */}
          <div className="bg-white rounded-sm overflow-hidden border border-slate-200 mb-8">
            <div className="p-6 space-y-6">
              <div className="bg-slate-50 p-6 border-l-4 border-blue-600">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600 text-white text-xs font-mono tracking-wide mb-3">
                  <Award size={14} />
                  Latest Project · November 2026
                </div>
                <h3 className="text-2xl font-bold mb-2 text-slate-900">Apprenticeship Navigator</h3>
                <p className="text-slate-700 leading-relaxed">
                  How to put a language model into a regulated, public-facing service <strong>without letting it carry the risk</strong>.
                  A careers adviser enters a young person's postcode; the service finds apprenticeships nearby, checks the journey
                  to each one, and drafts an explanation that the adviser must approve before anyone relies on it.
                </p>
              </div>

              <CollapsibleDetails>
              <CollapsePanel>
              <div className="grid md:grid-cols-2 gap-6 items-start">
                <div>
                  <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-slate-900">
                    <Code2 size={20} className="text-slate-700" />
                    Technical Approach
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2"><span className="text-slate-500 mt-1.5 text-xs">▸</span><span><strong>LangGraph</strong> workflow with conditional routing on journey feasibility</span></li>
                    <li className="flex items-start gap-2"><span className="text-slate-500 mt-1.5 text-xs">▸</span><span><strong>PostgreSQL</strong> checkpointer: a paused run survives a restart</span></li>
                    <li className="flex items-start gap-2"><span className="text-slate-500 mt-1.5 text-xs">▸</span><span><strong>FastAPI</strong> service and command line sharing the same run functions</span></li>
                    <li className="flex items-start gap-2"><span className="text-slate-500 mt-1.5 text-xs">▸</span><span>Public data services: Find an Apprenticeship, Office for National Statistics Postcode Directory, Transport for London</span></li>
                    <li className="flex items-start gap-2"><span className="text-slate-500 mt-1.5 text-xs">▸</span><span><strong>Gemini</strong> writes one paragraph; <strong>LangSmith</strong> traces the model call</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-slate-900">
                    <BarChart3 size={20} className="text-slate-700" />
                    Risk Controls
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2"><span className="text-slate-500 mt-1.5 text-xs">▸</span><span>Postcode removed before anything reaches the model, the database or the logs — verified by a byte-level search of the checkpoint tables</span></li>
                    <li className="flex items-start gap-2"><span className="text-slate-500 mt-1.5 text-xs">▸</span><span>Model receives six allow-listed facts and nothing personal</span></li>
                    <li className="flex items-start gap-2"><span className="text-slate-500 mt-1.5 text-xs">▸</span><span>Human approval pause: the adviser approves or rejects the model's text against the facts beside it</span></li>
                    <li className="flex items-start gap-2"><span className="text-slate-500 mt-1.5 text-xs">▸</span><span>Facts produced by tested code, not the model; model failure falls back to fixed wording</span></li>
                    <li className="flex items-start gap-2"><span className="text-slate-500 mt-1.5 text-xs">▸</span><span>73 unit tests, type checking and linting in continuous integration; written decision record</span></li>
                  </ul>
                </div>
              </div>
              </CollapsePanel>
              </CollapsibleDetails>

              <div className="border-t border-slate-200 pt-4">
                <h3 className="font-semibold text-lg mb-4 text-slate-900">Project Resources</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <a href="https://github.com/stuartclark-ml/apprentice-triage-app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200">
                    <ExternalLink size={20} className="text-slate-700 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-sm text-slate-900">GitHub Repository</div>
                      <div className="text-xs text-slate-500 font-mono">Source and decision record</div>
                    </div>
                  </a>
                  <a href="https://youtu.be/zuvmYRW1N7s" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-blue-600 text-white hover:bg-blue-700 transition-colors border border-blue-600">
                    <Video size={20} className="flex-shrink-0" />
                    <div>
                      <div className="font-medium text-sm">Demo Video</div>
                      <div className="text-xs text-blue-200 font-mono">Watch the walkthrough</div>
                    </div>
                  </a>
                  <a href="https://smith.langchain.com/public/49980904-fa5b-49c1-b9c6-d7a459e00968/r/01a20ca8-c196-7e43-b312-db413349762b" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200">
                    <FileText size={20} className="text-slate-700 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-sm text-slate-900">LangSmith Trace</div>
                      <div className="text-xs text-slate-500 font-mono">Model call: six facts, no postcode</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-sm overflow-hidden border border-slate-200">
            <div className="p-6 space-y-6">
              {/* Dissertation Title */}
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600 text-white text-xs font-mono tracking-wide mb-3">
                  <Award size={14} />
                  MSc Dissertation
                </div>
                <h3 className="text-2xl font-bold mb-2 text-slate-900">Predicting Incident Severity from Safety Reports Using Transformer Models and Explainable AI</h3>
                <p className="text-slate-700">Fine-tuned BERT-family models on 180,000+ OSHA incident records to classify severity, using SHAP to surface model reasoning and enable responsible deployment as a decision-support tool.</p>
              </div>

              {/* Key Finding */}
              <div className="bg-slate-50 p-6 border-l-4 border-blue-600">
                <h3 className="font-semibold text-lg mb-2 text-slate-900">Key Finding</h3>
                <p className="text-slate-700 leading-relaxed">
                  XAI (SHAP) unlocks AI as a powerful <strong>decision-support tool</strong> for occupational
                  safety — revealing hidden model biases and enabling responsible deployment where standalone
                  classifiers fall short.
                </p>
              </div>

              {/* Technical Overview + Infographic */}
              <CollapsibleDetails>
              <CollapsePanel>
              <div className="grid md:grid-cols-2 gap-6 items-start">
                <div className="flex flex-col gap-6">
                <div>
                  <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-slate-900">
                    <Code2 size={20} className="text-slate-700" />
                    Technical Approach
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2">
                      <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                      <span>Fine-tuned <strong>DistilBERT</strong> and <strong>ModernBERT</strong> transformers on 180,000+ OSHA records</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                      <span>Applied <strong>SHAP</strong> (Explainable AI) for model transparency</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                      <span>Strategic class weighting to handle data imbalance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                      <span>Hyperparameter optimisation with <strong>Optuna</strong></span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-slate-900">
                    <BarChart3 size={20} className="text-slate-700" />
                    Key Insights
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2">
                      <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                      <span>Macro-Avg AUC-ROC: 0.77–0.78 · Log Loss: 1.07</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                      <span>None class F1: 0.81 / AUC: 0.88 · Major recall: 0.60 / AUC: 0.80</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                      <span>Struggled with minor/moderate incident classification</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                      <span>Strong performance at safety-critical extremes — models show a precautionary bias, systematically misclassifying toward Major rather than None. SHAP confirmed this is learned from narrative richness: the correct failure mode for triage in regulated environments.</span>
                    </li>
                  </ul>
                </div>
                </div>

                {/* SHAP + Confusion Matrix figures */}
                <div className="flex flex-col gap-4">
                  <div>
                    <img
                      src="/shap-comparison.png"
                      alt="SHAP waterfall: best vs worst prediction"
                      className="w-full object-contain"
                    />
                    <p className="mt-2 font-mono text-xs text-slate-500">SHAP waterfall: best vs worst prediction · BERT tokenisation</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <img
                      src="/confusion-matrix.png"
                      alt="Normalised confusion matrix"
                      className="w-3/5 object-contain"
                    />
                    <p className="mt-2 font-mono text-xs text-slate-500 text-center">Normalised confusion matrix (DistilBERT) · row-normalised by true class</p>
                  </div>
                </div>
              </div>
              </CollapsePanel>
              </CollapsibleDetails>

              {/* Resources */}
              <div className="border-t border-slate-200 pt-4">
                <h3 className="font-semibold text-lg mb-4 text-slate-900">Project Resources</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <a
                    href="https://drive.google.com/file/d/1KnqiMBgV2T_Ur_c415AcwxtDlS6pHMHw/view?usp=sharing"
                    className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200"
                  >
                    <FileText size={20} className="text-slate-700 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-sm text-slate-900">Dissertation PDF</div>
                      <div className="text-xs text-slate-500 font-mono">Full paper</div>
                    </div>
                  </a>

                  <a
                    href="https://drive.google.com/file/d/1ll8vbcf9DV81KRcw7zyJ377UnJayBpHx/view?usp=sharing"
                    className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200"
                  >
                    <Video size={20} className="text-slate-700 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-sm text-slate-900">NotebookLM Video</div>
                      <div className="text-xs text-slate-500 font-mono">2-min summary</div>
                    </div>
                  </a>

                  <a
                    href="https://drive.google.com/file/d/1kHNKfcP-Y4zqyK3o6VJdwJrRIxR61Wjh/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200"
                  >
                    <ExternalLink size={20} className="text-slate-700 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-sm text-slate-900">Full Infographic</div>
                      <div className="text-xs text-slate-500 font-mono">Visual summary</div>
                    </div>
                  </a>

                  <a
                    href="https://ohs-risk-triage-pkvbxpihl7jbyksr8bqyu9.streamlit.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 bg-blue-600 text-white hover:bg-blue-700 transition-colors border border-blue-600"
                  >
                    <ExternalLink size={20} className="flex-shrink-0" />
                    <div>
                      <div className="font-medium text-sm">Live Demo</div>
                      <div className="text-xs text-blue-200 font-mono">Try the prototype</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RAG Triage API */}
          <div className="bg-white rounded-sm overflow-hidden border border-slate-200 mt-8">
            <div className="p-6 space-y-6">
              <div className="bg-slate-50 p-6 border-l-4 border-blue-600">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600 text-white text-xs font-mono tracking-wide mb-3">
                  <Award size={14} />
                  API Project
                </div>
                <h3 className="text-2xl font-bold mb-2 text-slate-900">Care Home Incident Triage API</h3>
                <p className="text-slate-700 leading-relaxed">
                  A health and social care incident classification system combining fine-tuned BERT severity prediction
                  with <strong>Retrieval-Augmented Generation</strong> to map incidents to RIDDOR 2013 regulations and
                  HSG220 mitigation guidance — deployed on AWS ECS Fargate (since taken offline; see demo video).
                  Now being evaluated against 50 labelled cases, with a written report due December 2026.
                </p>
              </div>

              <CollapsibleDetails>
              <CollapsePanel>
              <div className="grid md:grid-cols-2 gap-6 items-start">
                {/* Left: Triage UI screenshot */}
                <a
                  href="https://youtu.be/ixgaJu1ssU4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border border-slate-200 hover:shadow-md transition-shadow overflow-hidden"
                >
                  <img
                    src="/triage-ui.jpg"
                    alt="RAG Triage API walkthrough"
                    className="w-full object-contain"
                  />
                  <p className="p-3 font-mono text-xs text-slate-500 bg-slate-50">Recorded walkthrough · DistilBERT severity prediction → RIDDOR advisory → human-in-the-loop review</p>
                </a>

                {/* Right: Technical Approach + Key Features stacked */}
                <div className="flex flex-col gap-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-slate-900">
                      <Code2 size={20} className="text-slate-700" />
                      Technical Approach
                    </h3>
                    <ul className="space-y-2 text-slate-700">
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span><strong>FastAPI</strong> backend with Pydantic v2 validation</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span><strong>DistilBERT</strong> classifier across five severity classes</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span><strong>ChromaDB</strong> vector store with RIDDOR, HSG220 and OSHA knowledge bases</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span><strong>Gemini 2.5 Flash</strong> LLM for regulatory reasoning and causal analysis</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-slate-900">
                      <BarChart3 size={20} className="text-slate-700" />
                      Key Features
                    </h3>
                    <ul className="space-y-2 text-slate-700">
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span>Severity prediction with regulatory RIDDOR mapping</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span>Causal factor extraction with retrieved mitigation directions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span>Population-level pattern analysis from OSHA incident data</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span>Deployed on AWS ECS Fargate with Vercel frontend proxy (since taken offline to manage hosting cost)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              </CollapsePanel>
              </CollapsibleDetails>

              <div className="border-t border-slate-200 pt-4">
                <h3 className="font-semibold text-lg mb-4 text-slate-900">Project Resources</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <a
                    href="https://github.com/stuartclark-ml/rag-triage-api"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200"
                  >
                    <ExternalLink size={20} className="text-slate-700 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-sm text-slate-900">GitHub Repository</div>
                      <div className="text-xs text-slate-500 font-mono">View source code</div>
                    </div>
                  </a>

                  <a
                    href="https://youtu.be/ixgaJu1ssU4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 bg-blue-600 text-white hover:bg-blue-700 transition-colors border border-blue-600"
                  >
                    <Video size={20} className="flex-shrink-0" />
                    <div>
                      <div className="font-medium text-sm">Demo Video</div>
                      <div className="text-xs text-blue-200 font-mono">Watch the demo walkthrough</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* OHS Document Parser */}
          <div className="bg-white rounded-sm overflow-hidden border border-slate-200 mt-8">
            <div className="p-6 space-y-6">
              <div className="bg-slate-50 p-6 border-l-4 border-blue-600">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600 text-white text-xs font-mono tracking-wide mb-3">
                  <Award size={14} />
                  Document Intelligence
                </div>
                <h3 className="text-2xl font-bold mb-2 text-slate-900">OHS Document Intelligence Pipeline</h3>
                <p className="text-slate-700 leading-relaxed">
                  Automates extraction and structuring of compliance data from occupational health and safety
                  certificates (LOLER, pressure vessels) using <strong>multimodal AI</strong> — replacing
                  error-prone manual auditing with validated, machine-readable JSON output.
                </p>
              </div>

              <CollapsibleDetails>
              <CollapsePanel>
              <div className="grid md:grid-cols-2 gap-6 items-start">
                {/* Left: Technical Approach + Key Features stacked */}
                <div className="flex flex-col gap-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-slate-900">
                      <Code2 size={20} className="text-slate-700" />
                      Technical Approach
                    </h3>
                    <ul className="space-y-2 text-slate-700">
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span><strong>Gemini 2.5 Flash</strong> multimodal reasoning over PDFs and scanned images</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span><strong>PyMuPDF</strong> with OCR for document processing</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span><strong>Pydantic v2</strong> schema validation for regulatory compliance</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span><strong>FastAPI</strong> RESTful API with Streamlit demo interface</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-slate-900">
                      <BarChart3 size={20} className="text-slate-700" />
                      Key Features
                    </h3>
                    <ul className="space-y-2 text-slate-700">
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span>Handles both text-heavy PDFs and scanned image documents</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span>Extracts compliance dates, equipment IDs and failure conditions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span>Outputs validated JSON ready for risk management system integration</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-500 mt-1.5 text-xs">▸</span>
                        <span>Interactive Streamlit interface for stakeholder demonstrations</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Right: Document parser screenshot */}
                <a
                  href="https://comfortable-achievement-production.up.railway.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border border-slate-200 hover:shadow-md transition-shadow overflow-hidden"
                >
                  <img
                    src="/documentParsar.png"
                    alt="OHS Document Intelligence Pipeline"
                    className="w-full object-contain"
                  />
                  <p className="p-3 font-mono text-xs text-slate-500 bg-slate-50">Multimodal extraction · LOLER / pressure vessel certificates → validated JSON</p>
                </a>
              </div>
              </CollapsePanel>
              </CollapsibleDetails>

              <div className="border-t border-slate-200 pt-4">
                <h3 className="font-semibold text-lg mb-4 text-slate-900">Project Resources</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <a
                    href="https://github.com/stuartclark-ml/ohs-document-parser"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200"
                  >
                    <ExternalLink size={20} className="text-slate-700 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-sm text-slate-900">GitHub Repository</div>
                      <div className="text-xs text-slate-500 font-mono">View source code</div>
                    </div>
                  </a>

                  <a
                    href="https://comfortable-achievement-production.up.railway.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 bg-blue-600 text-white hover:bg-blue-700 transition-colors border border-blue-600"
                  >
                    <ExternalLink size={20} className="flex-shrink-0" />
                    <div>
                      <div className="font-medium text-sm">Live Demo</div>
                      <div className="text-xs text-blue-200 font-mono">Try the app</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="flex items-center px-6 py-24 bg-white">
        <div className="max-w-5xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-slate-900">Technical Skills</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Machine Learning & AI */}
            <div className="bg-slate-50 p-8 border border-slate-200">
              <h3 className="text-xl font-semibold mb-6 text-slate-900">Machine Learning & AI</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-slate-700 text-sm font-mono tracking-wide">Natural Language Processing</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <SkillTag label="BERT" />
                    <SkillTag label="DistilBERT" />
                    <SkillTag label="ModernBERT" />
                    <SkillTag label="Transformers" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-slate-700 text-sm font-mono tracking-wide">LLMs & Generative AI</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <SkillTag label="Gemini 2.5 Flash" />
                    <SkillTag label="RAG" />
                    <SkillTag label="Prompt Engineering" />
                    <SkillTag label="LangGraph" />
                    <SkillTag label="LangSmith" />
                    <SkillTag label="Human-in-the-loop review" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-slate-700 text-sm font-mono tracking-wide">Vector Search & Embeddings</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <SkillTag label="ChromaDB" />
                    <SkillTag label="Sentence Transformers" />
                    <SkillTag label="HuggingFace" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-slate-700 text-sm font-mono tracking-wide">ML Frameworks & Explainability</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <SkillTag label="PyTorch" />
                    <SkillTag label="Scikit-learn" />
                    <SkillTag label="SHAP" />
                    <SkillTag label="Optuna" />
                    <SkillTag label="TensorFlow" />
                  </div>
                </div>
              </div>
            </div>

            {/* Programming & Deployment */}
            <div className="bg-slate-50 p-8 border border-slate-200">
              <h3 className="text-xl font-semibold mb-6 text-slate-900">Programming & Deployment</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-slate-700 text-sm font-mono tracking-wide">Languages & Data Science</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <SkillTag label="Python" />
                    <SkillTag label="SQL" />
                    <SkillTag label="Java" />
                    <SkillTag label="Pandas" />
                    <SkillTag label="NumPy" />
                    <SkillTag label="Matplotlib" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-slate-700 text-sm font-mono tracking-wide">APIs & Backend</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <SkillTag label="FastAPI" />
                    <SkillTag label="Pydantic v2" />
                    <SkillTag label="Streamlit" />
                    <SkillTag label="REST APIs" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-slate-700 text-sm font-mono tracking-wide">Cloud & Deployment</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <SkillTag label="AWS ECS Fargate" />
                    <SkillTag label="AWS S3" />
                    <SkillTag label="Vercel" />
                    <SkillTag label="Railway" />
                    <SkillTag label="Streamlit Cloud" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-slate-700 text-sm font-mono tracking-wide">Document Processing</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <SkillTag label="PyMuPDF" />
                    <SkillTag label="OCR" />
                    <SkillTag label="Multimodal AI" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-slate-50 p-8 border border-slate-200">
            <h3 className="text-xl font-semibold mb-4 text-slate-900">Domain Expertise</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-0.5 border border-slate-200 text-slate-700 font-mono text-xs tracking-wide">Occupational Safety</span>
              <span className="px-2.5 py-0.5 border border-slate-200 text-slate-700 font-mono text-xs tracking-wide">Risk Management</span>
              <span className="px-2.5 py-0.5 border border-slate-200 text-slate-700 font-mono text-xs tracking-wide">Safety Auditing</span>
              <span className="px-2.5 py-0.5 border border-slate-200 text-slate-700 font-mono text-xs tracking-wide">Regulatory Compliance</span>
              <span className="px-2.5 py-0.5 border border-slate-200 text-slate-700 font-mono text-xs tracking-wide">Food Safety</span>
              <span className="px-2.5 py-0.5 border border-slate-200 text-slate-700 font-mono text-xs tracking-wide">MCIEH</span>
              <span className="px-2.5 py-0.5 border border-slate-200 text-slate-700 font-mono text-xs tracking-wide">NEBOSH</span>
              <span className="px-2.5 py-0.5 border border-slate-200 text-slate-700 font-mono text-xs tracking-wide">Health & Social Care</span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="px-6 py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-slate-900">Professional Journey</h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-200 hidden md:block" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {/* Current - MSc Student */}
              <div className="relative md:pl-20 pl-0">
                <div className="absolute left-5 top-2 w-6 h-6 bg-blue-600 rounded-full border-4 border-white hidden md:block" />
                <div className="bg-white p-6 border border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h3 className="text-xl font-semibold text-slate-900">MSc Computer Science with AI — First Class</h3>
                    <span className="text-sm text-slate-500 mt-1 sm:mt-0 font-mono">Sep 2022 – 2026</span>
                  </div>
                  <div className="text-blue-600 font-medium mb-2">Northumbria University (Distance Learning)</div>
                  <p className="text-slate-700">
                    Distance learning chosen deliberately to combine MSc study with parenting commitments. Specialising in Machine Learning and Natural Language Processing.
                     Dissertation applied Transformer models and Explainable AI to workplace safety incident prediction.
                  </p>
                </div>
              </div>

              {/* NEBOSH & Career Development */}
              <div className="relative md:pl-20 pl-0">
                <div className="absolute left-5 top-2 w-6 h-6 bg-slate-300 rounded-full border-4 border-white hidden md:block" />
                <div className="bg-white p-6 border border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h3 className="text-xl font-semibold text-slate-900">NEBOSH Diploma — Advanced Professional Development</h3>
                    <span className="text-sm text-slate-500 mt-1 sm:mt-0 font-mono">Mar 2019 – Mar 2022</span>
                  </div>
                  <div className="text-slate-700 font-medium mb-2">Remote / UK-based</div>
                  <p className="text-slate-700">
                    Primary carer for young family from Sep 2022-2026. Pursued the NEBOSH Diploma deepening professional expertise —
                    the highest practitioner-level qualification in occupational health and safety.
                  </p>
                </div>
              </div>

              {/* Senior Consultant - Main Career */}
              <div className="relative md:pl-20 pl-0">
                <div className="absolute left-5 top-2 w-6 h-6 bg-slate-300 rounded-full border-4 border-white hidden md:block" />
                <div className="bg-white p-6 border border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h3 className="text-xl font-semibold text-slate-900">Environmental Health Practitioner </h3>
                    <span className="text-sm text-slate-500 mt-1 sm:mt-0 font-mono">May 2001 – Mar 2019</span>
                  </div>
                  <div className="text-slate-700 font-medium mb-2">NAVITAS / Local Government</div>
                  <p className="text-slate-700 mb-3">
                    <strong>18 years</strong> of comprehensive experience in occupational health and safety Food Safety consulting,
                    risk management, and compliance auditing across diverse industries. Including local government public health enforcement.
                  </p>
                  <div className="text-sm text-slate-700">
                    Key responsibilities included site inspections, risk assessments, safety audits, policy development, enforcement action, grant administration,
                    and training delivery.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Qualifications */}
          <div className="mt-16 grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 border border-slate-200">
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-slate-900">
                <Award size={20} className="text-slate-700" />
                Education
              </h3>
              <ul className="space-y-2 text-slate-700">
                <li><strong>MSc Computer Science with AI — First Class</strong> - Northumbria University (2023–2026)</li>
                <li><strong>NEBOSH Diploma</strong> - DipNEBOSH</li>
              </ul>
            </div>

            <div className="bg-white p-6 border border-slate-200">
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-slate-900">
                <Award size={20} className="text-slate-700" />
                Professional Certifications
              </h3>
              <ul className="space-y-2 text-slate-700">
                <li><strong>MCIEH</strong> - Member Chartered Institute of Environmental Health</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="flex items-center px-6 py-24 bg-white">
        <div className="max-w-4xl mx-auto w-full">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Let's Connect</h2>
            <p className="text-xl text-slate-700">
              Interested in collaboration, internship opportunities, or just want to chat about AI in safety tech?
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-slate-50 p-8 border border-slate-200">
                <h3 className="font-semibold text-xl mb-6 text-slate-900">Get in Touch</h3>

                <div className="space-y-4">
                  <a
                    href="https://linkedin.com/in/stuart-clark-161340164"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-white hover:shadow-md transition-shadow border border-slate-200"
                  >
                    <div className="w-12 h-12 bg-slate-50 border border-slate-200 flex items-center justify-center">
                      <Linkedin size={24} className="text-slate-700" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">LinkedIn</div>
                      <div className="text-sm text-slate-500 font-mono">Professional profile</div>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-4 bg-white border border-slate-200">
                    <div className="w-12 h-12 bg-slate-50 border border-slate-200 flex items-center justify-center">
                      <Mail size={24} className="text-slate-700" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">Email</div>
                      <div className="text-sm text-slate-500 font-mono">stuartclarkfc@gmail.com</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200">
                  <div className="text-sm text-slate-700 font-mono">
                    <strong>Location:</strong> Remote (United Kingdom citizen; currently based abroad)<br />
                    <strong>Availability:</strong> Open to remote opportunities in the UK and internationally
                  </div>
                </div>
              </div>

              <a
                href="/Stuart_Clark_CV_v1.pdf"
                download="Stuart_Clark_CV_v1.pdf"
                className="flex items-center justify-center gap-2 w-full p-4 bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                <Download size={20} />
                Download CV/Resume
              </a>
            </div>

            {/* What I'm Looking For */}
            <div className="space-y-6">
              <div className="bg-slate-50 p-8 border border-slate-200">
                <h3 className="font-semibold text-xl mb-4 text-slate-900">Open to Opportunities</h3>
                <ul className="space-y-3 text-slate-700">
                  <li className="flex items-start gap-3">
                    <span className="text-slate-500 mt-1 font-bold">•</span>
                    <span><strong>AI Engineer (evaluation and reliability)</strong> — regulated and public services · remote</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-slate-500 mt-1 font-bold">•</span>
                    <span><strong>Software Engineer (Python/ML)</strong> — Building intelligent systems and data pipelines</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-50 p-8 border border-slate-200">
                <h3 className="font-semibold text-lg mb-3 text-slate-900">Ideal Projects</h3>
                <p className="text-slate-700 mb-3">
                  I'm particularly interested in roles where I can apply ML/NLP to:
                </p>
                <ul className="space-y-2 text-slate-700 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-slate-500 mt-1">▸</span>
                    <span>Safety and risk management applications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-500 mt-1">▸</span>
                    <span>Healthcare or social impact domains</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-500 mt-1">▸</span>
                    <span>Document analysis and text classification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-500 mt-1">▸</span>
                    <span>Explainable AI and responsible ML systems</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <div className="text-white font-semibold text-lg mb-2">Stuart Clark</div>
              <div className="text-sm font-mono tracking-wide">ML Engineer | Explainable AI | Risk & Compliance</div>
            </div>

            <div className="flex gap-4">
              <a
                href="https://linkedin.com/in/stuart-clark-161340164"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-sm text-slate-500 font-mono">
            <p>© 2026 Stuart Clark. Built with care to showcase the intersection of safety expertise and AI innovation.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            transform: translateY(12px);
          }
          to {
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
