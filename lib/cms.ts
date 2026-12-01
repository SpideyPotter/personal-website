export type BaseProject = {
  id: string;
  title: string;
  slug: string;
  description: string;
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
};

export type SoftwareProject = BaseProject & {
  type: "software";
  techStack?: string[];
  githubUrl?: string;
  liveUrl?: string;
  role?: string;
  highlight?: boolean;
};

export type HardwareProject = BaseProject & {
  type: "hardware";
  media?: string[];
  tools?: string[];
  components?: string[];
  status?: "idea" | "in-progress" | "prototype" | "finished";
  documentationUrl?: string;
};

export type Project = SoftwareProject | HardwareProject;

const CMS_BASE_URL = process.env.CMS_BASE_URL;
const CMS_API_KEY = process.env.CMS_API_KEY;

async function fetchFromCms<T>(path: string): Promise<T[]> {
  if (!CMS_BASE_URL || !CMS_API_KEY) {
    return [] as T[];
  }

  const url = `${CMS_BASE_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${CMS_API_KEY}`,
      "Content-Type": "application/json",
    },
    next: {
      revalidate: 60 * 60,
    },
  });

  if (!res.ok) {
    console.error(`CMS request failed for ${url}`, res.status, await res.text());
    return [] as T[];
  }

  const data = (await res.json()) as T[] | { items: T[] };

  if (Array.isArray(data)) {
    return data;
  }

  if ("items" in data && Array.isArray(data.items)) {
    return data.items;
  }

  return [] as T[];
}

export async function getSoftwareProjects(): Promise<SoftwareProject[]> {
  const fromCms = await fetchFromCms<SoftwareProject>("software-projects");

  if (fromCms.length > 0) {
    return fromCms.map((p) => ({ ...p, type: "software" }));
  }

  // Fallback example data so the site renders even without a CMS configured.
  return [
    {
      id: "example-software-1",
      type: "software",
      title: "Personal Site",
      slug: "personal-site",
      description:
        "This very site – built with Next.js and a simple CMS abstraction.",
      tags: ["Next.js", "TypeScript"],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com/your-username/personal-website",
      highlight: true,
    },
  ];
}

export async function getHardwareProjects(): Promise<HardwareProject[]> {
  const fromCms = await fetchFromCms<HardwareProject>("hardware-projects");

  if (fromCms.length > 0) {
    return fromCms.map((p) => ({ ...p, type: "hardware" }));
  }

  // Fallback example data for makers projects.
  return [
    {
      id: "example-hardware-1",
      type: "hardware",
      title: "Desk Clock with ESP32",
      slug: "desk-clock-esp32",
      description:
        "A minimal desk clock with custom PCB, 3D-printed enclosure, and Wi‑Fi time sync.",
      tags: ["ESP32", "3D printing"],
      tools: ["ESP32", "KiCad", "Fusion 360"],
      status: "prototype",
      media: ["/images/desk-clock.jpg"],
    },
  ];
}

