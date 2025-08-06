import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User, Project, Comment } from '../src/models';
import { hashPassword } from '../src/utils';

dotenv.config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pacta');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Project.deleteMany({});
    await Comment.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const hashedPassword = await hashPassword('password123');
    
    const users = await User.create([
      {
        username: 'johndoe',
        email: 'john@example.com',
        password: hashedPassword,
        fullName: 'John Doe',
        bio: 'Full-stack developer passionate about creating innovative web applications',
        location: 'San Francisco, CA',
        website: 'https://johndoe.dev',
        skills: ['React', 'Node.js', 'TypeScript', 'Python']
      },
      {
        username: 'sarahsmith',
        email: 'sarah@example.com',
        password: hashedPassword,
        fullName: 'Sarah Smith',
        bio: 'UI/UX Designer and Frontend Developer with a love for clean, intuitive designs',
        location: 'New York, NY',
        website: 'https://sarahdesigns.com',
        skills: ['React', 'Vue.js', 'Figma', 'CSS']
      },
      {
        username: 'mikejohnson',
        email: 'mike@example.com',
        password: hashedPassword,
        fullName: 'Mike Johnson',
        bio: 'Backend engineer specializing in scalable systems and microservices',
        location: 'Austin, TX',
        website: 'https://miketech.io',
        skills: ['Java', 'Spring', 'Docker', 'AWS']
      },
      {
        username: 'emilychen',
        email: 'emily@example.com',
        password: hashedPassword,
        fullName: 'Emily Chen',
        bio: 'Data scientist and machine learning enthusiast building AI-powered applications',
        location: 'Seattle, WA',
        website: 'https://emilychen.ai',
        skills: ['Python', 'TensorFlow', 'React', 'SQL']
      }
    ]);

    console.log('Created users');

    // Create projects
    const projects = await Project.create([
      {
        title: 'Task Management App',
        description: 'A collaborative task management application built with React and Node.js. Features include real-time updates, team collaboration, drag-and-drop functionality, and project analytics.',
        githubUrl: 'https://github.com/johndoe/task-manager',
        liveUrl: 'https://taskapp.johndoe.dev',
        technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
        authorId: users[0]._id
      },
      {
        title: 'E-commerce Dashboard',
        description: 'Modern admin dashboard for e-commerce platforms with advanced analytics, inventory management, and customer insights. Built with Vue.js and features beautiful data visualizations.',
        githubUrl: 'https://github.com/sarahsmith/ecommerce-dashboard',
        liveUrl: 'https://dashboard.sarahdesigns.com',
        technologies: ['Vue.js', 'Chart.js', 'Express', 'PostgreSQL'],
        authorId: users[1]._id
      },
      {
        title: 'Microservices API Gateway',
        description: 'Scalable API gateway built with Spring Boot for managing microservices architecture. Includes authentication, rate limiting, load balancing, and comprehensive monitoring.',
        githubUrl: 'https://github.com/mikejohnson/api-gateway',
        technologies: ['Java', 'Spring Boot', 'Docker', 'Kubernetes', 'Redis'],
        authorId: users[2]._id
      },
      {
        title: 'AI-Powered Recipe Recommender',
        description: 'Machine learning application that recommends recipes based on available ingredients, dietary preferences, and past user behavior. Features a beautiful React frontend and Python ML backend.',
        githubUrl: 'https://github.com/emilychen/recipe-ai',
        liveUrl: 'https://recipes.emilychen.ai',
        technologies: ['Python', 'TensorFlow', 'React', 'FastAPI', 'Docker'],
        authorId: users[3]._id
      },
      {
        title: 'Social Media Analytics Tool',
        description: 'Comprehensive analytics platform for social media managers to track engagement, analyze trends, and schedule content across multiple platforms.',
        githubUrl: 'https://github.com/johndoe/social-analytics',
        liveUrl: 'https://analytics.johndoe.dev',
        technologies: ['React', 'D3.js', 'Node.js', 'Redis', 'PostgreSQL'],
        authorId: users[0]._id
      }
    ]);

    console.log('Created projects');

    // Create comments
    await Comment.create([
      {
        content: 'This is fantastic! The real-time collaboration feature works seamlessly. Great job on the UI design too.',
        authorId: users[1]._id,
        projectId: projects[0]._id
      },
      {
        content: 'Love the clean architecture and the use of Socket.io for real-time updates. Have you considered adding file attachments to tasks?',
        authorId: users[2]._id,
        projectId: projects[0]._id
      },
      {
        content: 'The data visualizations are stunning! The performance is also impressive even with large datasets.',
        authorId: users[3]._id,
        projectId: projects[1]._id
      },
      {
        content: 'Excellent work on the microservices architecture. The documentation is also very comprehensive.',
        authorId: users[0]._id,
        projectId: projects[2]._id
      },
      {
        content: 'The ML model recommendations are surprisingly accurate! How did you handle the cold start problem?',
        authorId: users[1]._id,
        projectId: projects[3]._id
      }
    ]);

    console.log('Created comments');
    console.log('✅ Database seeded successfully');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
};

seedData();
