import { FaCode, FaServer, FaTools } from 'react-icons/fa';
import './About.css';
import resumeData from '../data/resume.json';

const About = () => {
    const { personalInfo, education } = resumeData;
    const summaryParagraphs = personalInfo.summary.split('\n\n').filter(Boolean);

    const focusAreas = [
        {
            title: 'Full Stack Development',
            icon: <FaCode />,
            description: 'Building end-to-end web applications with modern frameworks and best practices'
        },
        {
            title: 'Cloud & DevOps',
            icon: <FaServer />,
            description: 'Designing scalable microservices and automating deployment pipelines'
        },
        {
            title: 'Problem Solving',
            icon: <FaTools />,
            description: 'Optimizing performance, ensuring security, and delivering reliable solutions'
        }
    ];

    return (
        <section id="about" className="about container">
            <div className="about-content">
                <div className="about-text">
                    <h2>
                        About <span className="gradient-text">Me</span>
                    </h2>
                    {summaryParagraphs.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>
                <div className="about-skills">
                    {focusAreas.map((area, index) => (
                        <div key={index} className="skill-category glass-panel glass-panel-hover">
                            <h3>
                                {area.icon}
                                {area.title}
                            </h3>
                            <p className="focus-description">
                                {area.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="about-education">
                <h3 className="subsection-title">Education</h3>
                <div className="education-list">
                    {education.map((item, index) => (
                        <div key={index} className="education-item glass-panel">
                            <h4>{item.degree}</h4>
                            <p className="education-school">{item.school}</p>
                            <span className="education-year">{item.year}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
