export interface Skill {
    name: string;
    level: number; // 0-100
    icon?: string;
}

export interface SkillCategory {
    title: string;
    skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
    {
        title: 'AR / VR & Unity Development',
        skills: [
            { name: 'Unity Engine', level: 88 },
            { name: 'AR Foundation', level: 85 },
            { name: 'VR / XR Interaction', level: 80 },
            { name: 'Android APK Deployment', level: 82 },
        ],
    },
    {
        title: '3D Modeling & Technical Art',
        skills: [
            { name: 'Blender', level: 88 },
            { name: '3D Modeling & Assets', level: 85 },
            { name: 'Stylized / NPR Shading', level: 80 },
            { name: 'Particle Systems & Lighting', level: 78 },
        ],
    },
    {
        title: 'Programming & Databases',
        skills: [
            { name: 'C#', level: 85 },
            { name: 'Python', level: 80 },
            { name: 'SQL / PL/SQL', level: 78 },
            { name: 'C++', level: 75 },
        ],
    },
    {
        title: 'Web & UI/UX Design',
        skills: [
            { name: 'HTML5 & CSS3', level: 85 },
            { name: 'JavaScript', level: 78 },
            { name: 'Figma (UI/UX Prototyping)', level: 80 },
            { name: 'Responsive Web Design', level: 82 },
        ],
    },
    {
        title: 'Cloud, Data & Tools',
        skills: [
            { name: 'Git & GitHub Pages', level: 85 },
            { name: 'Render.com Deployment', level: 75 },
            { name: 'Power BI & Tableau', level: 75 },
            { name: 'VS Code', level: 85 },
        ],
    },
];
