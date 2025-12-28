import { useState } from 'react';
import Modal from '../components/modal/Modal';
import './Portfolio.scss';

interface Project {
  id: number;
  title: string;
  description: string;
  githubUrl: string;
  tags: string[];
}

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: '2nd AI Web Project',
      description: '파이썬으로 학습시킨 모델을 적용하여 만든 동물 감정 분석 커뮤니티 플랫폼입니다.',
      githubUrl: 'https://github.com/Gid500/2nd_ai_web_project',
      tags: ['AI', 'React', 'Python', 'Web'],
    },
    {
      id: 2,
      title: 'Local7',
      description: '7번국도 주변의 유용한 정보와 소식을 실시간으로 공유하고 소통할 수 있는 서비스를 지향합니다.',
      githubUrl: 'https://github.com/Team-2Gether/Local7',
      tags: ['Community', 'Location-based', 'Spring Boot', 'React'],
    },
  ];

  return (
    <div className="portfolio-container">
      <h1>Portfolio</h1>
      <p className="subtitle">진행했던 프로젝트들을 소개합니다.</p>

      <div className="project-grid">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="project-card"
            onClick={() => setSelectedProject(project)}
          >
            <h3>{project.title}</h3>
            <div className="tag-list">
              {project.tags.map(tag => <span key={tag} className="tag">#{tag}</span>)}
            </div>
            <p>{project.description.substring(0, 60)}...</p>
            <span className="view-more">View Details</span>
          </div>
        ))}
      </div>

      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || ''}
      >
        {selectedProject && (
          <div className="project-detail">
            <p>{selectedProject.description}</p>
            <div className="modal-tags">
              {selectedProject.tags.map(tag => <span key={tag} className="tag">#{tag}</span>)}
            </div>
            <a 
              href={selectedProject.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="project-link"
            >
              GitHub Repository 방문하기
            </a>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Portfolio;