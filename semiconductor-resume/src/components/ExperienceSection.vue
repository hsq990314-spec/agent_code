<template>
  <section class="experience-section" id="experience">
    <SectionTitle title="工作经历" icon="💼" />
    <div class="timeline">
      <div
        v-for="(exp, index) in experience"
        :key="index"
        class="timeline-item"
        :class="{ 'right': index % 2 === 1 }"
      >
        <div class="timeline-dot">
          <div class="dot-inner"></div>
        </div>
        <div class="timeline-card">
          <div class="card-glow"></div>
          <div class="card-header">
            <span class="period">{{ exp.period }}</span>
            <h3 class="company">{{ exp.company }}</h3>
            <p class="role">{{ exp.role }}</p>
          </div>
          <p class="description">{{ exp.description }}</p>
          <ul class="highlights" v-if="exp.highlights && exp.highlights.length">
            <li v-for="(h, hi) in exp.highlights" :key="hi">
              <span class="bullet">▸</span>
              {{ h }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionTitle from './SectionTitle.vue'

defineProps({
  experience: { type: Array, required: true },
})
</script>

<style scoped>
.experience-section {
  padding: 80px 20px;
}

.timeline {
  max-width: 900px;
  margin: 0 auto;
  position: relative;
  padding: 20px 0;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, transparent, var(--accent), var(--accent), transparent);
  transform: translateX(-50%);
}

.timeline-item {
  position: relative;
  width: 50%;
  padding: 0 40px 40px 0;
  margin-left: 0;
}

.timeline-item.right {
  margin-left: 50%;
  padding: 0 0 40px 40px;
}

.timeline-dot {
  position: absolute;
  right: -8px;
  top: 6px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--bg-primary);
  border: 2px solid var(--accent);
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
}

.timeline-item.right .timeline-dot {
  left: -8px;
  right: auto;
}

.dot-inner {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
  animation: dotPulse 2s ease-in-out infinite;
}

@keyframes dotPulse {
  0%, 100% { box-shadow: 0 0 4px var(--accent); }
  50% { box-shadow: 0 0 12px var(--accent); }
}

.timeline-card {
  position: relative;
  background: rgba(13, 25, 42, 0.7);
  border: 1px solid rgba(0, 212, 255, 0.12);
  border-radius: 12px;
  padding: 24px;
  transition: all 0.3s ease;
  overflow: hidden;
}

.timeline-card:hover {
  border-color: rgba(0, 212, 255, 0.3);
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0, 212, 255, 0.1);
}

.card-glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.timeline-card:hover .card-glow {
  opacity: 1;
}

.period {
  display: inline-block;
  font-family: 'Courier New', monospace;
  font-size: 0.8rem;
  color: var(--accent);
  background: rgba(0, 212, 255, 0.08);
  padding: 3px 10px;
  border-radius: 4px;
  border: 1px solid rgba(0, 212, 255, 0.15);
  margin-bottom: 10px;
}

.company {
  font-size: 1.2rem;
  color: var(--text-primary);
  font-weight: 700;
  margin-bottom: 4px;
}

.role {
  font-size: 0.95rem;
  color: var(--accent);
  margin-bottom: 12px;
  font-weight: 500;
}

.description {
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 12px;
}

.highlights {
  list-style: none;
  padding: 0;
  margin: 0;
}

.highlights li {
  color: var(--text-secondary);
  font-size: 0.88rem;
  line-height: 1.6;
  padding: 3px 0;
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.bullet {
  color: var(--accent);
  flex-shrink: 0;
  font-weight: 700;
}

@media (max-width: 768px) {
  .experience-section { padding: 60px 16px; }

  .timeline::before {
    left: 16px;
  }

  .timeline-item,
  .timeline-item.right {
    width: 100%;
    margin-left: 0;
    padding: 0 0 30px 40px;
  }

  .timeline-dot,
  .timeline-item.right .timeline-dot {
    left: 8px;
    right: auto;
  }

  .timeline-card { padding: 16px; }
}
</style>