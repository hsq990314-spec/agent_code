<template>
  <section class="projects-section" id="projects">
    <SectionTitle title="项目经历" icon="🔬" />
    <div class="projects-grid">
      <div
        v-for="(project, index) in projects"
        :key="index"
        class="project-card"
      >
        <div class="card-corner tl"></div>
        <div class="card-corner tr"></div>
        <div class="card-corner bl"></div>
        <div class="card-corner br"></div>
        <div class="project-header">
          <span class="project-index">PROJECT_{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="project-role">{{ project.role }}</span>
        </div>
        <h3 class="project-name">{{ project.name }}</h3>
        <span class="project-period">{{ project.period }}</span>
        <p class="project-desc">{{ project.description }}</p>
        <div class="tags" v-if="project.tags && project.tags.length">
          <span v-for="tag in project.tags" :key="tag" class="tag">
            {{ tag }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionTitle from './SectionTitle.vue'

defineProps({
  projects: { type: Array, required: true },
})
</script>

<style scoped>
.projects-section {
  padding: 80px 20px;
}

.projects-grid {
  max-width: 1000px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.project-card {
  position: relative;
  background: rgba(13, 25, 42, 0.7);
  border: 1px solid rgba(0, 212, 255, 0.1);
  border-radius: 12px;
  padding: 28px;
  transition: all 0.3s ease;
  overflow: hidden;
}

.project-card:hover {
  border-color: rgba(0, 212, 255, 0.35);
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 212, 255, 0.1);
}

/* Corner decorations */
.card-corner {
  position: absolute;
  width: 12px;
  height: 12px;
  border-color: var(--accent);
  border-style: solid;
  opacity: 0.3;
  transition: opacity 0.3s ease;
}

.project-card:hover .card-corner {
  opacity: 0.8;
}

.card-corner.tl { top: 8px; left: 8px; border-width: 2px 0 0 2px; }
.card-corner.tr { top: 8px; right: 8px; border-width: 2px 2px 0 0; }
.card-corner.bl { bottom: 8px; left: 8px; border-width: 0 0 2px 2px; }
.card-corner.br { bottom: 8px; right: 8px; border-width: 0 2px 2px 0; }

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.project-index {
  font-family: 'Courier New', monospace;
  font-size: 0.75rem;
  color: var(--accent);
  opacity: 0.6;
  letter-spacing: 1px;
}

.project-role {
  font-size: 0.8rem;
  color: var(--accent);
  background: rgba(0, 212, 255, 0.08);
  padding: 2px 10px;
  border-radius: 10px;
  border: 1px solid rgba(0, 212, 255, 0.15);
}

.project-name {
  font-size: 1.15rem;
  color: var(--text-primary);
  font-weight: 700;
  margin-bottom: 6px;
}

.project-period {
  display: inline-block;
  font-family: 'Courier New', monospace;
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-bottom: 12px;
}

.project-desc {
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 16px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  font-size: 0.78rem;
  color: var(--accent);
  background: rgba(0, 212, 255, 0.06);
  border: 1px solid rgba(0, 212, 255, 0.15);
  padding: 3px 10px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  transition: all 0.2s ease;
}

.tag:hover {
  background: rgba(0, 212, 255, 0.12);
  border-color: var(--accent);
  box-shadow: 0 0 8px rgba(0, 212, 255, 0.15);
}

@media (max-width: 768px) {
  .projects-section { padding: 60px 16px; }
  .projects-grid { grid-template-columns: 1fr; gap: 16px; }
  .project-card { padding: 20px; }
}
</style>