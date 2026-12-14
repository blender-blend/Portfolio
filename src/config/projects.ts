export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  category: 'unity' | 'ar' | 'blender' | 'webgl' | 'other';
  thumbnail: string;
  demoUrl?: string;
  repoUrl?: string;
  downloadUrl?: string;
  platform: string;
}

export const projects: Project[] = [
  {
    id: 'qr-phishing-scanner',
    title: 'QR Phishing Scanner (Unity + ML)',
    description:
      'Mobile security scanner built in Unity with a Figma-designed HUD and C# camera controllers, connected to a machine learning classification backend deployed on Render.com to detect malicious QR codes in real time.',
    tech: ['Unity', 'C#', 'Python (ML)', 'Figma', 'Render.com'],
    category: 'unity',
    thumbnail: '/projects/qr-scanner.jpg',
    platform: 'Android APK',
  },
  {
    id: 'blend-bridge',
    title: 'BlendBridge — 3D E-Learning Platform',
    description:
      'Interactive web learning platform bridging 3D design workflows in Blender with structured web modules, responsive layouts, and clean UI navigation.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Blender', 'GitHub Pages'],
    category: 'webgl',
    thumbnail: '/projects/blendbridge.jpg',
    demoUrl: 'https://blender-blend.github.io/blender-blend/',
    repoUrl: 'https://github.com/blender-blend/blender-blend',
    platform: 'Web',
  },
  {
    id: 'vr-cloth-simulation',
    title: 'VR Cloth Pickup & Physics Simulation',
    description:
      'Interactive Virtual Reality simulation in Unity modeling realistic cloth pickup and object manipulation from ground surfaces using custom-modeled Blender assets.',
    tech: ['Unity', 'VR / XR', 'C#', 'Blender'],
    category: 'unity',
    thumbnail: '/projects/vr-cloth.jpg',
    platform: 'VR Headset / Desktop',
  },
  {
    id: 'stylized-ghibli-shader',
    title: 'Stylized 2D / Ghibli-Inspired 3D Scene',
    description:
      'Non-photorealistic (NPR) 3D environment created in Blender featuring custom cel-shaded shader node trees, stylized shadow falloff, and atmospheric particle systems.',
    tech: ['Blender', 'Shader Nodes', 'Particle Systems', 'NPR Lighting'],
    category: 'blender',
    thumbnail: '/projects/ghibli-scene.jpg',
    platform: 'Desktop',
  },
  {
    id: 'ar-shopping',
    title: 'AR Shopping Assistance',
    description:
      'Augmented reality shopping assistant built with Unity and AR Foundation allowing users to place and visualize 3D products in their real-world space before purchasing.',
    tech: ['Unity', 'AR Foundation', 'C#', 'Blender'],
    category: 'ar',
    thumbnail: '/projects/ar-shopping.jpg',
    platform: 'Android / iOS',
  },
];

export const categories = [
  { key: 'all', label: 'All' },
  { key: 'unity', label: 'Unity & VR' },
  { key: 'ar', label: 'AR' },
  { key: 'blender', label: 'Blender' },
  { key: 'webgl', label: 'Web' },
] as const;
