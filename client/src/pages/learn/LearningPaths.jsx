import { Link } from 'react-router-dom'
import { ArrowRight, Target, Clock, BookOpen } from 'lucide-react'
import './LearningPaths.css'

const LearningPaths = () => {
    const paths = [
        {
            id: 1,
            title: 'Full Stack Web Developer',
            description: 'Master front-end and back-end technologies to become a complete web developer',
            courses: 12,
            duration: '6 months',
            level: 'Beginner to Advanced',
            icon: '🌐',
            color: 'primary',
            skills: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'Git']
        },
        {
            id: 2,
            title: 'Data Science Professional',
            description: 'Learn data analysis, machine learning, and visualization to make data-driven decisions',
            courses: 10,
            duration: '5 months',
            level: 'Intermediate',
            icon: '📊',
            color: 'secondary',
            skills: ['Python', 'Pandas', 'Machine Learning', 'SQL', 'Tableau', 'Statistics']
        },
        {
            id: 3,
            title: 'Digital Marketing Expert',
            description: 'Master SEO, social media, content marketing, and paid advertising',
            courses: 8,
            duration: '4 months',
            level: 'Beginner',
            icon: '📣',
            color: 'accent',
            skills: ['SEO', 'Google Ads', 'Social Media', 'Analytics', 'Content Strategy', 'Email Marketing']
        },
        {
            id: 4,
            title: 'UI/UX Design Master',
            description: 'Design beautiful and user-friendly interfaces that delight users',
            courses: 9,
            duration: '4 months',
            level: 'All Levels',
            icon: '🎨',
            color: 'success',
            skills: ['Figma', 'Design Systems', 'Prototyping', 'User Research', 'Wireframing', 'Accessibility']
        },
        {
            id: 5,
            title: 'Financial Analyst Path',
            description: 'Develop skills in financial modeling, valuation, and investment analysis',
            courses: 7,
            duration: '3 months',
            level: 'Intermediate',
            icon: '💰',
            color: 'primary',
            skills: ['Excel', 'Financial Modeling', 'Valuation', 'Accounting', 'Investment Analysis', 'Reporting']
        },
        {
            id: 6,
            title: 'AI & Machine Learning Engineer',
            description: 'Build intelligent systems with deep learning and neural networks',
            courses: 11,
            duration: '6 months',
            level: 'Advanced',
            icon: '🤖',
            color: 'secondary',
            skills: ['Python', 'TensorFlow', 'Deep Learning', 'NLP', 'Computer Vision', 'MLOps']
        },
    ]

    return (
        <div className="learning-paths-page">
            <div className="page-header">
                <h1>Career Learning Paths</h1>
                <p>Structured roadmaps to guide you from beginner to professional</p>
            </div>

            <div className="paths-grid">
                {paths.map((path) => (
                    <div key={path.id} className={`path-card ${path.color}`}>
                        <div className="path-header">
                            <span className="path-icon">{path.icon}</span>
                            <div className="path-meta">
                                <span><BookOpen size={14} /> {path.courses} Courses</span>
                                <span><Clock size={14} /> {path.duration}</span>
                            </div>
                        </div>
                        <h3>{path.title}</h3>
                        <p>{path.description}</p>
                        <div className="path-level">
                            <Target size={14} />
                            <span>{path.level}</span>
                        </div>
                        <div className="path-skills">
                            {path.skills.map((skill, idx) => (
                                <span key={idx} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                        <Link to={`/learn/paths/${path.id}`} className="start-path-btn">
                            Start Learning Path
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default LearningPaths
