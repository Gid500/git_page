import './Home.scss';
import { FaReact, FaDocker, FaLinux, FaSass, FaGitAlt, FaGithub } from 'react-icons/fa';
import { 
  SiVite, 
  SiSpringboot, 
  SiMysql, 
  SiOracle, 
  SiPodman, 
  SiAuth0, 
  SiRedis,
  SiAxios,
  SiJavascript
} from 'react-icons/si';

const Home = () => {
  const techStacks = [
    { name: 'React', icon: <FaReact /> },
    { name: 'React Vite', icon: <SiVite /> },
    { name: 'Spring Boot', icon: <SiSpringboot /> },
    { name: 'MySQL', icon: <SiMysql /> },
    { name: 'OracleDB', icon: <SiOracle /> },
    { name: 'OAuth2', icon: <SiAuth0 /> },
    { name: 'Redis', icon: <SiRedis /> },
    { name: 'Valkey' },
    { name: 'Docker', icon: <FaDocker /> },
    { name: 'Podman', icon: <SiPodman /> },
    { name: 'Linux', icon: <FaLinux /> },
    { name: 'Sass', icon: <FaSass /> },
    { name: 'Ajax', icon: <SiJavascript /> },
    { name: 'Axios', icon: <SiAxios /> },
  ];

  const collaborationTools = [
    { name: 'Git', icon: <FaGitAlt /> },
    { name: 'GitHub', icon: <FaGithub /> },
  ];

  return (
    <div className="home-container">
      <div className="top-section">
        <div className="profile-section">
          <div className="profile-image-wrapper">
            <img 
              src={`${import.meta.env.BASE_URL}t5i2po25_bj9b-w84lce_t5i1yx82slq6xpm9bht5i1ym37tnqzxpm9bhIMG9850.jpg`} 
              alt="Profile" 
              className="profile-image" 
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </div>

        <div className="content-wrapper">
          <h1>Welcome</h1>
          <p>I am a developer passionate about building robust and scalable applications.</p>
        </div>
      </div>

      <section className="tech-stack">
        <h2>Tech Stack</h2>
        <ul className="tech-list">
          {techStacks.map((tech) => (
            <li key={tech.name} className="tech-item">
              {tech.icon && <span className="tech-icon">{tech.icon}</span>}
              {tech.name}
            </li>
          ))}
        </ul>
      </section>

      <section className="tech-stack">
        <h2>Collaboration Tools</h2>
        <ul className="tech-list">
          {collaborationTools.map((tool) => (
            <li key={tool.name} className="tech-item">
              {tool.icon && <span className="tech-icon">{tool.icon}</span>}
              {tool.name}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default Home;
