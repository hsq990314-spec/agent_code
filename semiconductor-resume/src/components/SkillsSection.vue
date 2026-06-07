<template>
  <section class="skills-section" id="skills">
    <SectionTitle title="专业技能" icon="⚡" />
    <div class="skills-grid">
      <div
        v-for="(group, gIndex) in skills"
        :key="gIndex"
        class="skill-group"
      >
        <div class="group-header">
          <span class="group-icon">{{ group.icon }}</span>
          <h3 class="group-name">{{ group.category }}</h3>
        </div>
        <div class="skill-list">
          <div
            v-for="(skill, sIndex) in group.skills"
            :key="sIndex"
            class="skill-item"
          >
            <div class="skill-info">
              <span class="skill-name">{{ skill.name }}</span>
              <span class="skill-level">{{ skill.level }}%</span>
            </div>
            <div class="skill-bar">
              <div class="skill-bar-bg"></div>
              <div
                class="skill-bar-fill"
                :style="{ '--target-width': skill.level + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionTitle from './SectionTitle.vue'

defineProps({
  skills: { type: Array, required: true },
})
</script>

<style scoped>
.skills-section {
  padding: 80px 20px;
}

.skills-grid {
  max-width: 1000px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.skill-group {
  background: rgba(13, 25, 42, 0.6);
  border: 1px solid rgba(0, 212, 255, 0.1);
  border-radius: 12px;
  padding: 24px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.skill-group::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.skill-group:hover {
  border-color: rgba(0, 212, 255, 0.3);
  box-shadow: 0 0 30px rgba(0, 212, 255, 0.08);
  transform: translateY(-2px);
}

.skill-group:hover::before {
  opacity: 1;
}

.group-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(0, 212, 255, 0.1);
}

.group-icon {
  font-size: 1.5rem;
}

.group-name {
  font-size: 1.1rem;
  color: var(--accent);
  font-weight: 600;
  letter-spacing: 1px;
}

.skill-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.skill-item {
  position: relative;
}

.skill-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.skill-name {
  color: var(--text-secondary);
  font-size: 0.9rem;
  font-weight: 500;
}

.skill-level {
  color: var(--accent);
  font-size: 0.8rem;
  font-family: 'Courier New', monospace;
  font-weight: 600;
}

.skill-bar {
  position: relative;
  height: 6px;
  border-radius: 3px;
  overflow: hidden;
}

.skill-bar-bg {
  position: absolute;
  inset: 0;
  background: rgba(0, 212, 255, 0.08);
  border-radius: 3px;
}

.skill-bar-fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: var(--target-width);
  border-radius: 3px;
  background: linear-gradient(90deg, #004466, var(--accent));
  box-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
  animation: fillBar 1.5s ease-out forwards;
  transform-origin: left;
}

@keyframes fillBar {
  from { width: 0; }
}

.skill-bar-fill::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 4px;
  height: 100%;
  background: var(--accent);
  border-radius: 0 3px 3px 0;
  box-shadow: 0 0 8px var(--accent);
}

@media (max-width: 768px) {
  .skills-section { padding: 60px 16px; }
  .skills-grid { grid-template-columns: 1fr; gap: 16px; }
  .skill-group { padding: 16px; }
}
</style>