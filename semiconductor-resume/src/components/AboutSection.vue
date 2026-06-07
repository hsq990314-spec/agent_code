<template>
  <section class="about-section" id="about">
    <SectionTitle title="个人简介" icon="👤" />
    <div class="about-card">
      <div class="card-border"></div>
      <div class="about-content">
        <div class="terminal-header">
          <span class="terminal-dot red"></span>
          <span class="terminal-dot yellow"></span>
          <span class="terminal-dot green"></span>
          <span class="terminal-title">about_me.sh</span>
        </div>
        <div class="terminal-body">
          <p v-for="(line, index) in aboutLines" :key="index" class="about-line">
            <span class="prompt" v-if="index === 0">$ </span>
            <span class="prompt" v-else>> </span>
            <span class="line-text">{{ line }}</span>
            <span class="cursor" v-if="index === aboutLines.length - 1">_</span>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import SectionTitle from './SectionTitle.vue'

const props = defineProps({
  about: { type: String, required: true },
})

const aboutLines = computed(() => {
  return props.about.split('\n').filter(line => line.trim() !== '')
})
</script>

<style scoped>
.about-section {
  padding: 80px 20px;
}

.about-card {
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  background: rgba(13, 25, 42, 0.8);
  border-radius: 12px;
  overflow: hidden;
}

.card-border {
  position: absolute;
  inset: 0;
  border-radius: 12px;
  padding: 1px;
  background: linear-gradient(135deg, var(--accent), transparent 40%, transparent 60%, var(--accent));
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

.about-content {
  position: relative;
  z-index: 1;
}

.terminal-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.3);
  border-bottom: 1px solid rgba(0, 212, 255, 0.1);
}

.terminal-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.terminal-dot.red { background: #ff5f57; }
.terminal-dot.yellow { background: #febc2e; }
.terminal-dot.green { background: #28c840; }

.terminal-title {
  margin-left: 12px;
  color: var(--text-muted);
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
}

.terminal-body {
  padding: 24px;
  font-family: 'Courier New', monospace;
  line-height: 1.8;
}

.about-line {
  margin-bottom: 4px;
  display: flex;
  align-items: flex-start;
}

.prompt {
  color: var(--accent);
  margin-right: 8px;
  flex-shrink: 0;
  font-weight: 700;
}

.line-text {
  color: var(--text-secondary);
}

.cursor {
  color: var(--accent);
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

@media (max-width: 768px) {
  .about-section { padding: 60px 16px; }
  .terminal-body { padding: 16px; font-size: 0.9rem; }
}
</style>