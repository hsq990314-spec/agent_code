<template>
  <header class="hero">
    <div class="circuit-bg"></div>
    <div class="particles">
      <span v-for="n in 20" :key="n" class="particle" :style="particleStyle(n)"></span>
    </div>
    <div class="hero-content">
      <div class="avatar-wrapper" v-if="data.avatar">
        <img :src="data.avatar" :alt="data.name" class="avatar" />
      </div>
      <div class="avatar-wrapper chip-avatar" v-else>
        <div class="chip-icon">
          <div class="chip-body">
            <div class="chip-core"></div>
            <div class="chip-pin top" v-for="i in 5" :key="'t'+i"></div>
            <div class="chip-pin bottom" v-for="i in 5" :key="'b'+i"></div>
            <div class="chip-pin left" v-for="i in 4" :key="'l'+i"></div>
            <div class="chip-pin right" v-for="i in 4" :key="'r'+i"></div>
          </div>
        </div>
      </div>
      <h1 class="name">{{ data.name }}</h1>
      <div class="title-wrapper">
        <span class="bracket"><</span>
        <span class="title">{{ data.title }}</span>
        <span class="bracket">/></span>
      </div>
      <p class="subtitle">{{ data.subtitle }}</p>
      <p class="motto">"{{ data.motto }}"</p>
      <div class="contact-bar">
        <a v-if="contact.email" :href="'mailto:'+contact.email" class="contact-item">
          <span class="contact-icon">✉</span>
          <span>{{ contact.email }}</span>
        </a>
        <span v-if="contact.phone" class="contact-item">
          <span class="contact-icon">📱</span>
          <span>{{ contact.phone }}</span>
        </span>
        <span v-if="contact.location" class="contact-item">
          <span class="contact-icon">📍</span>
          <span>{{ contact.location }}</span>
        </span>
        <a v-if="contact.linkedin" :href="contact.linkedin" target="_blank" class="contact-item">
          <span class="contact-icon">💼</span>
          <span>LinkedIn</span>
        </a>
        <a v-if="contact.github" :href="contact.github" target="_blank" class="contact-item">
          <span class="contact-icon">🐙</span>
          <span>GitHub</span>
        </a>
        <a v-if="contact.website" :href="contact.website" target="_blank" class="contact-item">
          <span class="contact-icon">🌐</span>
          <span>Website</span>
        </a>
      </div>
    </div>
    <div class="scroll-hint">
      <span>SCROLL</span>
      <div class="scroll-arrow"></div>
    </div>
  </header>
</template>

<script setup>
const props = defineProps({
  data: { type: Object, required: true },
  contact: { type: Object, required: true },
})

function particleStyle(n) {
  const left = Math.random() * 100
  const delay = Math.random() * 6
  const duration = 4 + Math.random() * 4
  const size = 2 + Math.random() * 3
  return {
    left: left + '%',
    animationDelay: delay + 's',
    animationDuration: duration + 's',
    width: size + 'px',
    height: size + 'px',
  }
}
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 40px 20px;
}

.circuit-bg {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  animation: gridMove 20s linear infinite;
}

@keyframes gridMove {
  0% { transform: translate(0, 0); }
  100% { transform: translate(40px, 40px); }
}

.particles {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.particle {
  position: absolute;
  bottom: -10px;
  background: var(--accent);
  border-radius: 50%;
  opacity: 0;
  animation: floatUp linear infinite;
  box-shadow: 0 0 6px var(--accent);
}

@keyframes floatUp {
  0% { opacity: 0; transform: translateY(0); }
  10% { opacity: 0.8; }
  90% { opacity: 0.3; }
  100% { opacity: 0; transform: translateY(-100vh); }
}

.hero-content {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 700px;
}

/* Chip Avatar */
.avatar-wrapper {
  margin: 0 auto 24px;
}

.avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 3px solid var(--accent);
  box-shadow: 0 0 30px rgba(0, 212, 255, 0.3);
  object-fit: cover;
}

.chip-avatar {
  width: 120px;
  height: 120px;
}

.chip-icon {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chip-body {
  position: relative;
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, #1a2a3a, #0d1925);
  border: 2px solid var(--accent);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.3), inset 0 0 15px rgba(0, 212, 255, 0.1);
}

.chip-core {
  width: 30px;
  height: 30px;
  background: linear-gradient(135deg, var(--accent), #0066aa);
  border-radius: 3px;
  animation: chipPulse 2s ease-in-out infinite;
}

@keyframes chipPulse {
  0%, 100% { box-shadow: 0 0 10px rgba(0, 212, 255, 0.5); }
  50% { box-shadow: 0 0 25px rgba(0, 212, 255, 0.8); }
}

.chip-pin {
  position: absolute;
  background: var(--accent);
  box-shadow: 0 0 4px var(--accent);
}

.chip-pin.top, .chip-pin.bottom {
  width: 4px;
  height: 10px;
  left: 50%;
  transform: translateX(-50%);
}

.chip-pin.left, .chip-pin.right {
  width: 10px;
  height: 4px;
  top: 50%;
  transform: translateY(-50%);
}

.chip-pin.top { top: -12px; }
.chip-pin.bottom { bottom: -12px; }
.chip-pin.left { left: -12px; }
.chip-pin.right { right: -12px; }

.chip-pin.top:nth-child(2) { margin-left: -20px; }
.chip-pin.top:nth-child(3) { margin-left: -10px; }
.chip-pin.top:nth-child(4) { margin-left: 10px; }
.chip-pin.top:nth-child(5) { margin-left: 20px; }

.chip-pin.bottom:nth-child(6) { margin-left: -20px; }
.chip-pin.bottom:nth-child(7) { margin-left: -10px; }
.chip-pin.bottom:nth-child(8) { margin-left: 10px; }
.chip-pin.bottom:nth-child(9) { margin-left: 20px; }

.chip-pin.left:nth-child(10) { margin-top: -15px; }
.chip-pin.left:nth-child(11) { margin-top: -5px; }
.chip-pin.left:nth-child(12) { margin-top: 5px; }
.chip-pin.left:nth-child(13) { margin-top: 15px; }

.chip-pin.right:nth-child(14) { margin-top: -15px; }
.chip-pin.right:nth-child(15) { margin-top: -5px; }
.chip-pin.right:nth-child(16) { margin-top: 5px; }
.chip-pin.right:nth-child(17) { margin-top: 15px; }

.name {
  font-size: 3rem;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 12px;
  text-shadow: 0 0 40px rgba(0, 212, 255, 0.2);
  letter-spacing: 6px;
}

.title-wrapper {
  font-size: 1.4rem;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.bracket {
  color: var(--accent);
  font-family: 'Courier New', monospace;
  font-weight: 300;
  opacity: 0.7;
}

.title {
  color: var(--accent);
  font-weight: 600;
  letter-spacing: 3px;
}

.subtitle {
  font-size: 1.1rem;
  color: var(--text-secondary);
  margin-bottom: 16px;
  letter-spacing: 2px;
}

.motto {
  font-size: 1rem;
  color: var(--text-muted);
  font-style: italic;
  margin-bottom: 32px;
  opacity: 0.8;
}

.contact-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-secondary);
  font-size: 0.9rem;
  padding: 6px 14px;
  background: rgba(0, 212, 255, 0.05);
  border: 1px solid rgba(0, 212, 255, 0.15);
  border-radius: 20px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.contact-item:hover {
  background: rgba(0, 212, 255, 0.12);
  border-color: var(--accent);
  color: var(--accent);
  box-shadow: 0 0 15px rgba(0, 212, 255, 0.15);
}

.contact-icon {
  font-size: 1rem;
}

.scroll-hint {
  position: absolute;
  bottom: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: var(--text-muted);
  font-size: 0.75rem;
  letter-spacing: 3px;
  animation: fadeInUp 1s ease 2s both;
}

.scroll-arrow {
  width: 16px;
  height: 16px;
  border-right: 2px solid var(--accent);
  border-bottom: 2px solid var(--accent);
  transform: rotate(45deg);
  animation: bounceDown 1.5s ease infinite;
}

@keyframes bounceDown {
  0%, 100% { transform: rotate(45deg) translateY(0); opacity: 0.5; }
  50% { transform: rotate(45deg) translateY(6px); opacity: 1; }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 768px) {
  .name { font-size: 2rem; letter-spacing: 3px; }
  .title-wrapper { font-size: 1.1rem; }
  .subtitle { font-size: 0.95rem; }
  .contact-bar { gap: 8px; }
  .contact-item { font-size: 0.8rem; padding: 4px 10px; }
}
</style>