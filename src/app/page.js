export default function SEOPortfolioWebsite() {
  const projects = [
    {
      title: 'SR Sports Corp',
      category: 'Sports Infrastructure & Turf Construction',
      website: 'https://srsportscorp.com/',
      challenge:
        'Low search visibility for high-intent sports infrastructure keywords, weak technical SEO foundation, and poor Core Web Vitals performance.',
      strategy: [
        'Performed keyword research for multi-city sports turf keywords',
        'Optimized service pages with SEO-friendly meta tags and headings',
        'Improved Core Web Vitals and page speed performance',
        'Resolved crawlability and indexing issues using Screaming Frog',
        'Built local SEO and backlink authority for niche keywords',
      ],
      results: [
        '35% increase in organic traffic',
        '10+ keywords ranked in Top 10',
        'Improved search visibility across multiple cities',
      ],
    },
    {
      title: 'Goodwill Waterproofing & Flooring Solutions',
      category: 'Industrial Waterproofing & Protective Coatings',
      website: 'https://goodwillwfsllp.com/',
      challenge:
        'The business struggled to rank for competitive local waterproofing and epoxy flooring keywords in Coimbatore.',
      strategy: [
        'Performed competitor keyword gap analysis',
        'Created optimized service pages for each waterproofing service',
        'Improved internal linking and crawlability',
        'Implemented local SEO optimization and citation building',
        'Enhanced indexing and sitemap structure',
      ],
      results: [
        'Top 10 rankings for local keywords',
        '30+ keyword opportunities identified',
        'Improved crawlability and indexing health',
      ],
    },
    {
      title: 'Sana Building Solutions',
      category: 'Local SEO & Waterproofing Services',
      website: 'https://sanabuildingsolution.com/',
      challenge:
        'Poor local SEO visibility, weak Google Maps presence, and inconsistent citations across business directories.',
      strategy: [
        'Optimized Google Business Profile',
        'Created city-based local SEO content',
        'Built NAP-consistent citations across local directories',
        'Added local schema and location signals',
        'Improved trust signals and service authority',
      ],
      results: [
        'Improved Google Map visibility',
        'Higher local search impressions and CTR',
        'Stronger local SEO presence in Coimbatore',
      ],
    },
    {
      title: 'Adventure Shoppe',
      category: 'E-Commerce SEO',
      website: 'https://adventureshoppe.com/',
      challenge:
        'Duplicate content issues, weak product SEO, poor category optimization, and indexing issues affecting product visibility.',
      strategy: [
        'Optimized product and category pages for transactional keywords',
        'Resolved canonical and duplicate URL issues',
        'Improved product schema and structured data',
        'Enhanced internal linking architecture',
        'Fixed indexing and crawl issues through GSC',
      ],
      results: [
        'Improved product page visibility',
        'Resolved indexing and canonical issues',
        'Enhanced crawlability across product categories',
      ],
    },
  ];

  const skills = [
    'Technical SEO',
    'On-Page SEO',
    'Off-Page SEO',
    'Local SEO',
    'E-Commerce SEO',
    'Keyword Research',
    'SEO Audit',
    'Google Search Console',
    'Google Analytics 4',
    'Ahrefs',
    'SEMrush',
    'Screaming Frog',
    'Google Business Profile',
    'WordPress SEO',
    'Content Optimization',
    'Core Web Vitals Optimization',
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      <section className="px-6 md:px-20 py-24 border-b border-gray-800">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[5px] text-green-400 text-sm mb-5">
              SEO Analyst Portfolio
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
              Balaji S
            </h1>

            <p className="text-xl text-gray-300 leading-9 mb-10">
              SEO Analyst specializing in Technical SEO, Local SEO, and
              E-Commerce SEO with hands-on experience improving search
              visibility, rankings, indexing, and organic traffic for real
              business websites.
            </p>

            <div className="flex flex-wrap gap-5">
              <a
                href="mailto:Balagselvaraj@gmail.com"
                className="bg-green-500 text-black px-7 py-4 rounded-2xl font-semibold hover:scale-105 transition"
              >
                Hire Me
              </a>

              <a
                href="https://www.linkedin.com/in/balajiselvaraju07/"
                target="_blank"
                className="border border-gray-700 px-7 py-4 rounded-2xl hover:bg-gray-900 transition"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-3xl p-10 shadow-2xl">
            <h2 className="text-3xl font-bold mb-8">Why Choose Me?</h2>

            <div className="space-y-7 text-gray-300 leading-8">
              <div>
                <h3 className="text-white text-xl font-semibold mb-2">
                  Technical SEO Expertise
                </h3>
                <p>
                  Experienced in technical audits, indexing fixes, crawlability,
                  Core Web Vitals optimization, and schema implementation.
                </p>
              </div>

              <div>
                <h3 className="text-white text-xl font-semibold mb-2">
                  Real SEO Project Experience
                </h3>
                <p>
                  Worked on live SEO projects across sports infrastructure,
                  industrial services, waterproofing, and e-commerce sectors.
                </p>
              </div>

              <div>
                <h3 className="text-white text-xl font-semibold mb-2">
                  SEO + Development Skills
                </h3>
                <p>
                  Knowledge of HTML, CSS, JavaScript, and Python helps implement
                  technical SEO improvements efficiently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-20 py-24 bg-gray-950 border-b border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <p className="uppercase tracking-[5px] text-green-400 text-sm mb-3">
              SEO Skills
            </p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Core SEO Expertise
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-black border border-gray-800 rounded-2xl p-5 text-center hover:border-green-400 hover:-translate-y-1 transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-20 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="uppercase tracking-[5px] text-green-400 text-sm mb-3">
              SEO Case Studies
            </p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Featured SEO Projects
            </h2>
          </div>

          <div className="space-y-14">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8 md:p-12 hover:border-green-400 transition"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
                  <div>
                    <h3 className="text-4xl font-bold mb-3">
                      {project.title}
                    </h3>
                    <p className="text-green-400 text-lg">
                      {project.category}
                    </p>
                  </div>

                  <a
                    href={project.website}
                    target="_blank"
                    className="border border-gray-600 px-6 py-4 rounded-2xl hover:bg-white hover:text-black transition w-fit"
                  >
                    Visit Website
                  </a>
                </div>

                <div className="grid md:grid-cols-2 gap-10 mb-10">
                  <div>
                    <h4 className="text-2xl font-bold mb-5 text-white">
                      Challenge
                    </h4>
                    <p className="text-gray-300 leading-8 text-lg">
                      {project.challenge}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-2xl font-bold mb-5 text-white">
                      SEO Strategy
                    </h4>

                    <ul className="space-y-3 text-gray-300">
                      {project.strategy.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 leading-8"
                        >
                          <span className="text-green-400 mt-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="text-2xl font-bold mb-6">Results Achieved</h4>

                  <div className="grid md:grid-cols-3 gap-5">
                    {project.results.map((result, idx) => (
                      <div
                        key={idx}
                        className="bg-black border border-gray-800 rounded-2xl p-6"
                      >
                        <p className="text-green-400 uppercase text-sm tracking-[3px] mb-3">
                          SEO Result
                        </p>
                        <h5 className="text-2xl font-bold leading-10">
                          {result}
                        </h5>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-20 py-24 bg-gray-950 border-t border-gray-800">
        <div className="max-w-5xl mx-auto text-center">
          <p className="uppercase tracking-[5px] text-green-400 text-sm mb-4">
            Contact
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Let’s Work Together
          </h2>

          <p className="text-gray-300 text-xl leading-9 mb-12">
            I help businesses improve rankings, visibility, indexing,
            crawlability, local SEO presence, and organic growth using proven
            SEO strategies and technical optimization.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <a
              href="mailto:Balagselvaraj@gmail.com"
              className="bg-green-500 text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition"
            >
              Contact Me
            </a>

            <a
              href="https://www.linkedin.com/in/balajiselvaraju07/"
              target="_blank"
              className="border border-gray-700 px-8 py-4 rounded-2xl hover:bg-gray-900 transition"
            >
              LinkedIn Profile
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
