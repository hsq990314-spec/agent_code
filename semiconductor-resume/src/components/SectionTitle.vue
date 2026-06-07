<template>
  <div class="section-title">
    <div class="title-decoration left">
      <span class="line"></span>
      <span class="dot"></span>
    </div>
    <h2>
      <span class="icon">{{ icon }}</span>
      <span class="text">{{ title }}</span>
    </h2>
    <div class="title-decoration right">
      <span class="dot"></span>
      <span class="line"></span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  icon: { type: String, default: '' },
})
</script>

<style scoped>
.section-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-bottom: 48px;
}

.title-decoration {
  display: flex;
  align-items: center;
  gap: 8px;
}

.title-decoration.left .line {
  width: 60px;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent));
}

.title-decoration.right .line {
  width: 60px;
  height: 2px;
  background: linear-gradient(90deg, var(--accent), transparent);
}

.dot {
  width: 8px;
  height: 8px;
  background: var(--accent);
  border-radius: 50%;
  box-shadow: 0 0 10px var(--accent);
}

h2 {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 10px;
  text-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
  letter-spacing: 2px;
}

.icon {
  font-size: 1.5rem;
}

.text {
  background: linear-gradient(135deg, var(--text-primary), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>