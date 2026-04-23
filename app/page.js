import SiteClientEffects from '../components/site-client-effects';
import { getSiteData } from '../lib/site-data';

const { site, experience, skills, otherProjects } = getSiteData();

const featuredProjects = [
  {
    className: 'project blistabloc',
    href: 'https://blistabloc.com/',
    name: 'blistabloc',
    caption:
      'Custom wordpress theme built with Timber and Woocommerce for blistabloc, the only reactive shoe insert that prevents blisters from forming.',
    image: '/img/featured/blistabloc/blistabloc.png',
    imageAlt: 'blistabloc',
  },
  {
    className: 'project screentime',
    href: 'https://play.google.com/store/apps/details?id=com.starry.management',
    name: 'ScreenTime 2.0',
    caption:
      'Starry Station feature that provided users with the ability to easily filter content, pause the internet, and even create custom rules for blocking apps like Facebook and Twitter right from their phones.',
    phones: [
      '/img/featured/screentime/screentime1.png',
      '/img/featured/screentime/screentime3.png',
      '/img/featured/screentime/screentime4.png',
    ],
  },
  {
    className: 'project interventions',
    href: 'https://interventions.design/',
    name: 'Interventions',
    caption: "Interactive marketing website for Northeastern's first annual student-led design conference, Interventions.",
    image: '/img/featured/interventions/interventions.png',
    imageAlt: 'Interventions',
  },
];

function ThemeSwitch() {
  return (
    <div className="switch-wrapper">
      <div className="sun"></div>
      <div className="toggle-wrapper">
        <input id="switch" type="checkbox" />
        <label htmlFor="switch" id="toggle">
          Toggle
        </label>
      </div>
      <div className="moon"></div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <SiteClientEffects />
      <div id="site">
        <ThemeSwitch />

        <header className="intro">
          <h1 className="intro__hello">
            Hello!
            <span className="emoji wave-hand animated"></span>
          </h1>

          <h2 className="intro__tagline">
            I&apos;m <span className="name">Brittany Chiang</span>, a design-minded front-end software engineer focused on
            building beautiful interfaces &amp; experiences
            <span className="emoji technologist"></span>
          </h2>

          <h3 className="intro__contact">
            <span>Get in touch </span>
            <span className="emoji pointer"></span>
            <span>
              <a href={site.email ? `mailto:${site.email}` : '#'} target="_blank" rel="noreferrer" className="highlight-link">
                {site.email}
              </a>
            </span>
          </h3>
        </header>

        <section className="section background waypoint">
          <div className="section__title">Background</div>
          <div className="section__content">
            <p>
              I&apos;m currently an Engineer at{' '}
              <a className="underline-link" href="https://www.upstatement.com/" target="_blank" rel="noreferrer">
                Upstatement
              </a>{' '}
              building things for the web with some awesome people. I recently graduated from{' '}
              <a className="underline-link" href="http://www.ccis.northeastern.edu/" target="_blank" rel="noreferrer">
                Northeastern University
              </a>{' '}
              after completing three awesome six-month co-ops at{' '}
              <a className="underline-link" href="https://us.mullenlowe.com/" target="_blank" rel="noreferrer">
                MullenLowe U.S.
              </a>
              ,{' '}
              <a className="underline-link" href="https://starry.com/" target="_blank" rel="noreferrer">
                Starry
              </a>
              , and{' '}
              <a className="underline-link" href="https://www.apple.com/music/" target="_blank" rel="noreferrer">
                Apple Music
              </a>
              .
            </p>

            <p>
              As a software engineer, I enjoy bridging the gap between engineering and design - combining my technical knowledge
              with my keen eye for design to create a beautiful product. My goal is to always build applications that are
              scalable and efficient under the hood while providing engaging, pixel-perfect user experiences.
            </p>

            <p>
              <strong>When I&apos;m not in front of a computer screen</strong>, I&apos;m probably snowboarding, cruising around on my
              penny board, or crossing off another item on my bucket list.
            </p>
          </div>
        </section>

        <section className="section skills waypoint">
          <div className="section__title">Skills</div>
          <div className="section__content">
            <div className="skillz">
              <div className="skillz__category">
                <div className="skillz__category__label">Languages</div>
                <ul>
                  {(skills.languages || []).map((language) => (
                    <li className="skillz__category__item" key={language.item}>
                      {language.item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="skillz__category">
                <div className="skillz__category__label">Frameworks</div>
                <ul>
                  {(skills.frameworks || []).map((framework) => (
                    <li className="skillz__category__item" key={framework.item}>
                      {framework.item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="skillz__category">
                <div className="skillz__category__label">Tools</div>
                <ul>
                  {(skills.tools || []).map((tool) => (
                    <li className="skillz__category__item" key={tool.item}>
                      {tool.item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="skillz__category">
                <div className="skillz__category__label">Design</div>
                <ul>
                  {(skills.design || []).map((item) => (
                    <li className="skillz__category__item" key={item.item}>
                      {item.item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section experience waypoint">
          <div className="section__title">Experience</div>
          <div className="section__content">
            <div className="jobs">
              {experience.map((job) => (
                <div className="job" key={`${job.company}-${job.time}`}>
                  <div className="time-place">
                    <div className="job__company">
                      <a href={job.url} target="_blank" rel="noreferrer">
                        {job.company}
                      </a>
                    </div>
                    <div className="job__time">{job.time}</div>
                  </div>
                  <div className="job__position">{job.position}</div>
                </div>
              ))}
            </div>

            <a href={site.resume} target="_blank" rel="noreferrer" className="arrow-link">
              View My Resume
            </a>
          </div>
        </section>

        <section className="section featured-projects waypoint">
          <div className="section__title">Featured Projects</div>
          <div className="section__content">
            {featuredProjects.map((project) => (
              <div className={project.className} key={project.name}>
                <figure className={`project__pic${project.phones ? ' phones' : ''}`}>
                  <a href={project.href} target="_blank" rel="noreferrer">
                    {project.phones
                      ? project.phones.map((phoneImage) => (
                          <div className="phone" key={phoneImage}>
                            <img src={phoneImage} alt={project.name} />
                          </div>
                        ))
                      : <img src={project.image} alt={project.imageAlt} />}
                  </a>
                </figure>
                <figcaption className="project__caption">
                  <div className="project__name">
                    <a href={project.href} target="_blank" rel="noreferrer">
                      {project.name}
                    </a>
                  </div>
                  <p>{project.caption}</p>
                </figcaption>
              </div>
            ))}
          </div>
        </section>

        <section className="section other-projects waypoint">
          <div className="section__title">Other Projects</div>
          <div className="section__content">
            {otherProjects.map((project) => (
              <div className="project" key={project.name}>
                <div className="project__name">
                  <a href={project.url} target="_blank" rel="noreferrer" className="arrow-link">
                    {project.name}
                  </a>
                </div>
                <p dangerouslySetInnerHTML={{ __html: project.description }}></p>
                <div className="project__used">
                  {(project.used || []).map((item) => (
                    <span className="project__used__item" key={`${project.name}-${item.thing}`}>
                      {item.thing}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer">
          <div className="footer__copyright">
            <div className="top">
              <span>Designed &amp; Developed by</span>
            </div>
            <div className="bottom">
              <span>Brittany Chiang</span>
              <img className="emoji" src="/img/emojis/rockon.png" alt="emoji" />
              <span>2018</span>
            </div>
          </div>
          <div className="footer__links">
            {(site.social || []).map((link) => (
              <a href={link.url} target="_blank" rel="noreferrer" title={link.title} key={link.title}>
                <span className="text">{link.title}</span>
                <img src={`/img/social/${link.title}.svg`} alt={link.title} />
              </a>
            ))}
          </div>
        </footer>

        <button id="top-button">
          <img src="/img/emojis/pointing-up.png" alt="back to top" />
        </button>
      </div>
    </>
  );
}
