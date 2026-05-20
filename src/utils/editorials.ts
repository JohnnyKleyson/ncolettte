/**
 * Editorial Projects Utility
 * Dynamic loading of editorial projects from public/projects
 */

export interface EditorialImage {
  filename: string
  extension: string
  url: string
}

export interface EditorialProject {
  id: string
  title: string
  slug: string
  coverImage: EditorialImage
  images: EditorialImage[]
  date: string
}

/**
 * Get all editorial projects
 * Projects are loaded from public/projects/{project-name}/
 */
export async function getEditorialProjects(): Promise<EditorialProject[]> {
  return [
    {
      id: 'arsed',
      title: 'ARSED',
      slug: 'arsed',
      date: '2024',
      coverImage: {
        filename: 'main',
        extension: 'jpg',
        url: '/projects/arsed/main.jpg'
      },
      images: [
        {
          filename: 'main',
          extension: 'jpg',
          url: '/projects/arsed/main.jpg'
        }
      ]
    },
    {
      id: 'humanite',
      title: 'Humanité',
      slug: 'humanite',
      date: '2024',
      coverImage: {
        filename: 'main',
        extension: 'jpg',
        url: '/projects/humanite/main.jpg'
      },
      images: [
        {
          filename: 'main',
          extension: 'jpg',
          url: '/projects/humanite/main.jpg'
        },
        {
          filename: 'IMG_9117',
          extension: 'jpg',
          url: '/projects/humanite/IMG_9117.jpg'
        }
      ]
    },
    {
      id: 'spiritual-gangstar',
      title: 'Spiritual Gangstar',
      slug: 'spiritual-gangstar',
      date: '2024',
      coverImage: {
        filename: 'main',
        extension: 'jpg',
        url: '/projects/spiritual_gangstar/main.jpg'
      },
      images: [
        {
          filename: 'main',
          extension: 'jpg',
          url: '/projects/spiritual_gangstar/main.jpg'
        },
        {
          filename: 'IMG_6677',
          extension: 'jpg',
          url: '/projects/spiritual_gangstar/IMG_6677.jpg'
        }
      ]
    }
  ]
}

/**
 * Get a single editorial project by slug
 */
export async function getEditorialProject(slug: string): Promise<EditorialProject | null> {
  const projects = await getEditorialProjects()
  return projects.find(p => p.slug === slug) || null
}

/**
 * Get image URL with proper extension
 */
export function getImageUrl(projectSlug: string, filename: string, extension: string): string {
  // Handle underscore in folder name
  const folderName = projectSlug === 'spiritual-gangstar' ? 'spiritual_gangstar' : projectSlug
  return `/projects/${folderName}/${filename}.${extension}`
}
