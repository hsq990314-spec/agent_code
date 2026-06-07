<template>
  <section class="education-section" id="education">
    <SectionTitle title="教育背景" icon="🎓" />
    <div class="education-list">
      <div
        v-for="(edu, index) in education"
        :key="index"
        class="education-card"
      >
        <div class="card-index">{{ String(index + 1).padStart(2, '0') }}</div>
        <div class="card-content">
          <div class="edu-header">
            <div>
              <h3 class="school">{{ edu.school }}</h3>
              <p class="degree-major">{{ edu.degree }} · {{ edu.major }}</p>
            </div>
            <span class="period">{{ edu.period }}</span>
          </div>
          <p class="description" v-if="edu.description">{{ edu.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionTitle from './SectionTitle.vue'

defineProps({
  education: { type: Array, required: true },
})
</script>

<style scoped>
.education-section {
  padding: 80px 20px;
}

.education-list {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.education-card {
  display: flex;
  gap: 20px;
  background: rgba(13, 25, 42, 0.6);
  border: 1px solid rgba(0, 212, 255, 0.1);
  border-radius: 12px;
  padding: 24px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.education-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, var(--accent), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.education-card:hover {
  border-color: rgba(0, 212, 255, 0.25);
  transform: translateX(4px);
  box-shadow: 0 4px 20px rgba(0, 212, 255, 0.08);
}

.education-card:hover::before {
  opacity: 1;
}

.card-index {
  font-family: 'Courier New', monospace;
  font-size: 2rem;
  font-weight: 800;
  color: rgba(0, 212, 255, 0.12);
  line-height: 1;
  flex-shrink: 0;
  min-width: 50px;
}

.education-card:hover .card-index {
  color: rgba(0, 212, 255, 0.25);
}

.card-content {
  flex: 1;
}

.edu-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 8px;
}

.school {
  font-size: 1.15rem;
  color: var(--text-primary);
  font-weight: 700;
  margin-bottom: 4px;
}

.degree-major {
  font-size: 0.95rem;
  color: var(--accent);
  font-weight: 500;
}

.period {
  font-family: 'Courier New', monospace;
  font-size: 0.8rem;
  color: var(--text-muted);
  background: rgba(0, 212, 255, 0.06);
  padding: 4px 10px;
  border-radius: 4px;
  border: 1px solid rgba(0, 212, 255, 0.1);
  white-space: nowrap;
  flex-shrink: 0;
}

.description {
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.6;
  margin-top: 8px;
}

@media (max-width: 768px) {
  .education-section { padding: 60px 16px; }
  .education-card { padding: 16px; gap: 12px; }
  .card-index { font-size: 1.5rem; min-width: 36px; }
  .edu-header { flex-direction: column; gap: 6px; }
}
</style>