<template>
  <section class="cert-section" id="certifications" v-if="certifications.length || languages.length">
    <SectionTitle title="证书荣誉与语言" icon="🏆" />
    <div class="cert-container">
      <div class="cert-block" v-if="certifications.length">
        <h3 class="block-title">
          <span class="block-icon">📜</span> 证书与荣誉
        </h3>
        <div class="cert-list">
          <div
            v-for="(cert, index) in certifications"
            :key="index"
            class="cert-item"
          >
            <span class="cert-marker">0x{{ index.toString(16).toUpperCase().padStart(2, '0') }}</span>
            <span class="cert-text">{{ cert }}</span>
          </div>
        </div>
      </div>
      <div class="cert-block" v-if="languages.length">
        <h3 class="block-title">
          <span class="block-icon">🌍</span> 语言能力
        </h3>
        <div class="lang-list">
          <div
            v-for="(lang, index) in languages"
            :key="index"
            class="lang-item"
          >
            <span class="lang-name">{{ lang.name }}</span>
            <span class="lang-level">{{ lang.level }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionTitle from './SectionTitle.vue'

defineProps({
  certifications: { type: Array, default: () => [] },
  languages: { type: Array, default: () => [] },
})
</script>

<style scoped>
.cert-section {
  padding: 80px 20px;
}

.cert-container {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.cert-block {
  background: rgba(13, 25, 42, 0.6);
  border: 1px solid rgba(0, 212, 255, 0.1);
  border-radius: 12px;
  padding: 24px;
}

.block-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.1rem;
  color: var(--accent);
  font-weight: 600;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(0, 212, 255, 0.1);
}

.block-icon {
  font-size: 1.2rem;
}

.cert-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cert-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 8px 12px;
  border-radius: 6px;
  transition: background 0.2s ease;
}

.cert-item:hover {
  background: rgba(0, 212, 255, 0.04);
}

.cert-marker {
  font-family: 'Courier New', monospace;
  font-size: 0.75rem;
  color: var(--accent);
  opacity: 0.5;
  flex-shrink: 0;
  min-width: 36px;
}

.cert-text {
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.5;
}

.lang-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.lang-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: rgba(0, 212, 255, 0.04);
  border: 1px solid rgba(0, 212, 255, 0.1);
  border-radius: 8px;
  transition: all 0.2s ease;
}

.lang-item:hover {
  border-color: rgba(0, 212, 255, 0.25);
  background: rgba(0, 212, 255, 0.08);
}

.lang-name {
  color: var(--text-primary);
  font-weight: 600;
  font-size: 0.9rem;
}

.lang-level {
  color: var(--accent);
  font-size: 0.8rem;
}

@media (max-width: 768px) {
  .cert-section { padding: 60px 16px; }
  .cert-block { padding: 16px; }
}
</style>