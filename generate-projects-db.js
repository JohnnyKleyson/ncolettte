#!/usr/bin/env node

/**
 * Script para gerar automaticamente o banco de dados de projetos
 * Escaneia /public/projects e cria/atualiza o dynamicProjects.ts
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROJECTS_DIR = path.join(__dirname, 'public/projects');
const OUTPUT_FILE = path.join(__dirname, 'src/utils/dynamicProjects.ts');

// Recursive function to get all files in a directory
function getFilesRecursively(dir) {
  const files = [];

  const items = fs.readdirSync(dir, { withFileTypes: true });

  for (const item of items) {
    const fullPath = path.join(dir, item.name);

    if (item.isDirectory()) {
      const subFiles = getFilesRecursively(fullPath);
      files.push(...subFiles);
    } else if (item.isFile() && /\.(jpg|jpeg|png|JPG|JPEG|PNG)$/i.test(item.name)) {
      files.push(item.name);
    }
  }

  return files;
}

// Scan projects directory
function scanProjects() {
  const projectsDB = {};

  if (!fs.existsSync(PROJECTS_DIR)) {
    console.error('❌ Projects directory not found:', PROJECTS_DIR);
    return projectsDB;
  }

  const categories = fs.readdirSync(PROJECTS_DIR, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  for (const category of categories) {
    const categoryPath = path.join(PROJECTS_DIR, category);

    const projects = fs.readdirSync(categoryPath, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);

    for (const project of projects) {
      const projectPath = path.join(categoryPath, project);
      const images = getFilesRecursively(projectPath);

      // Determine cover image (prefer 'main' or 'cover', otherwise first image)
      const coverImage = images.find(img =>
        img.toLowerCase().startsWith('main') ||
        img.toLowerCase().startsWith('cover')
      ) || images[0];

      const key = `${category}/${project}`;
      projectsDB[key] = {
        images: images.sort(),
        cover: coverImage
      };
    }
  }

  return projectsDB;
}

// Generate TypeScript file
function generateTypeScriptFile(projectsDB) {
  const dbString = JSON.stringify(projectsDB, null, 2);

  return `/**
 * Dynamic Projects System
 * Automatically generated - DO NOT EDIT MANUALLY
 * Run: npm run generate-projects
 */

export interface ProjectImage {
  filename: string
  extension: string
  url: string
}

export interface Project {
  id: string
  name: string
  slug: string
  category: string
  coverImage: ProjectImage
  images: ProjectImage[]
  date?: string
}

export interface Category {
  id: string
  name: string
  slug: string
  projectCount: number
  folderName: string
}

/**
 * Project structure with their known images
 * Auto-generated from /public/projects structure
 */
const PROJECTS_DB: Record<string, { images: string[]; cover?: string }> = ${dbString}

/**
 * Get all available categories
 */
export function getCategories(): Category[] {
  // Extract unique categories from PROJECTS_DB
  const categoriesMap = new Map<string, string[]>()

  Object.keys(PROJECTS_DB).forEach(key => {
    const [category, project] = key.split('/')
    if (!categoriesMap.has(category)) {
      categoriesMap.set(category, [])
    }
    categoriesMap.get(category)!.push(project)
  })

  return [
    {
      id: 'editoriais',
      name: 'Editoriais',
      slug: 'editoriais',
      folderName: 'editoriais',
      projectCount: categoriesMap.get('editoriais')?.length || 0
    },
    {
      id: 'creative',
      name: 'Creative Direction',
      slug: 'criativos',
      folderName: 'creative',
      projectCount: categoriesMap.get('creative')?.length || 0
    },
    {
      id: 'branding',
      name: 'Branding',
      slug: 'branding',
      folderName: 'branding',
      projectCount: categoriesMap.get('branding')?.length || 0
    }
  ]
}

/**
 * Discover images for a specific project from the database
 */
function discoverProjectImages(categoryFolder: string, projectSlug: string): ProjectImage[] {
  const key = \`\${categoryFolder}/\${projectSlug}\`
  const projectData = PROJECTS_DB[key]

  if (!projectData || projectData.images.length === 0) {
    return []
  }

  // Convert filenames to ProjectImage objects
  const images: ProjectImage[] = projectData.images.map(filename => {
    const dotIndex = filename.lastIndexOf('.')
    if (dotIndex > 0) {
      const name = filename.substring(0, dotIndex)
      const ext = filename.substring(dotIndex + 1)
      return {
        filename: name,
        extension: ext,
        url: \`/projects/\${categoryFolder}/\${projectSlug}/\${filename}\`
      }
    }
    return {
      filename: filename,
      extension: 'jpg',
      url: \`/projects/\${categoryFolder}/\${projectSlug}/\${filename}\`
    }
  })

  // Sort images alphabetically by filename (numeric sort)
  images.sort((a, b) => a.filename.localeCompare(b.filename, undefined, { numeric: true }))

  return images
}

/**
 * Get all projects from a specific category
 */
export async function getProjectsByCategory(category: string): Promise<Project[]> {
  const projects: Project[] = []

  // Get category info
  const categories = getCategories()
  const categoryInfo = categories.find(c => c.id === category)

  if (!categoryInfo) {
    console.error(\`Category not found: \${category}\`)
    return projects
  }

  const folderName = categoryInfo.folderName

  // Find all projects in this category from PROJECTS_DB
  const projectKeys = Object.keys(PROJECTS_DB).filter(key => key.startsWith(\`\${folderName}/\`))

  // Load each project
  for (const key of projectKeys.sort()) {
    const projectSlug = key.split('/')[1]
    const images = discoverProjectImages(folderName, projectSlug)

    if (images.length > 0) {
      // Get cover image from DB or use first/main image
      const projectData = PROJECTS_DB[key]
      const coverImage =
        images.find(img =>
          projectData?.cover === \`\${img.filename}.\${img.extension}\` ||
          img.filename.toLowerCase() === 'main' ||
          img.filename.toLowerCase() === 'cover'
        ) || images[0]

      projects.push({
        id: \`\${category}-\${projectSlug}\`,
        name: formatProjectName(projectSlug),
        slug: projectSlug,
        category: category,
        coverImage: coverImage,
        images: images,
        date: '2024'
      })
    }
  }

  return projects
}

/**
 * Format project name (convert underscores/kebab to title case)
 */
function formatProjectName(name: string): string {
  return name
    .replace(/_/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\\b\\w/g, l => l.toUpperCase())
}

/**
 * Get a single project by category and slug
 */
export async function getProject(category: string, slug: string): Promise<Project | null> {
  const projects = await getProjectsByCategory(category)
  return projects.find(p => p.slug === slug) || null
}

/**
 * Get all projects from all categories
 */
export async function getAllProjects(): Promise<Project[]> {
  const categories = ['editoriais', 'creative', 'branding']
  const allProjects: Project[] = []

  for (const category of categories) {
    const projects = await getProjectsByCategory(category)
    allProjects.push(...projects)
  }

  return allProjects
}
`;
}

// Main execution
console.log('🔍 Scanning projects directory...');

const projectsDB = scanProjects();

const projectCount = Object.keys(projectsDB).length;
if (projectCount === 0) {
  console.log('⚠️  No projects found!');
} else {
  console.log(`✅ Found ${projectCount} projects:`);
  Object.entries(projectsDB).forEach(([key, data]) => {
    console.log(`   - ${key}: ${data.images.length} images`);
  });
}

console.log('\n📝 Generating TypeScript file...');

const tsContent = generateTypeScriptFile(projectsDB);

fs.writeFileSync(OUTPUT_FILE, tsContent);

console.log(`✅ File generated: ${OUTPUT_FILE}`);
console.log('\n✨ Done! Your projects are now up to date.');
