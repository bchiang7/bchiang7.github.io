import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

let cache;

function readYaml(fileName) {
  const filePath = path.join(process.cwd(), fileName);
  const raw = fs.readFileSync(filePath, 'utf8');
  return yaml.load(raw);
}

export function getSiteData() {
  if (cache) {
    return cache;
  }

  const config = readYaml('_config.yml') || {};
  const experience = readYaml(path.join('_data', 'experience.yml')) || [];
  const skills = readYaml(path.join('_data', 'skills.yml')) || {};
  const otherProjects = readYaml(path.join('_data', 'other-projects.yml')) || [];

  cache = {
    site: config,
    experience,
    skills,
    otherProjects,
  };

  return cache;
}
