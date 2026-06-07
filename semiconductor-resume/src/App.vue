<template>
  <div id="resume-app">
    <nav class="side-nav">
      <a
        v-for="item in navItems"
        :key="item.id"
        :href="'#' + item.id"
        class="nav-link"
        :class="{ active: activeSection === item.id }"
        :title="item.label"
      >
        <span class="nav-dot"></span>
        <span class="nav-label">{{ item.label }}</span>
      </a>
    </nav>

    <HeroHeader :data="resumeData.basic" :contact="resumeData.contact" />
    <AboutSection :about="resumeData.about" />
    <SkillsSection :skills="resumeData.skills" />
    <ExperienceSection :experience="resumeData.experience" />
    <EducationSection :education="resumeData.education" />
    <ProjectsSection :projects="resumeData.projects" />
    <CertificationsSection
      :certifications="resumeData.certifications"
      :languages="resumeData.languages"
    />

    <footer class="footer">
      <div class="footer-content">
        <div class="footer-circuit"></div>
        <p class="footer-text">
          <span class="footer-bracket"><</span>
          Designed with 💙 & ⚡
          <span class="footer-bracket">/></span>
        </p>
        <p class="footer-sub">© {{ currentYear }} {{ resumeData.basic.name }} · Powered by Vue.js</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import resumeData from './data/resumeData.js'
import HeroHeader from './components/HeroHeader.vue'
import AboutSection from './components/AboutSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import EducationSection from './components/EducationSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import CertificationsSection from './components/CertificationsSection.vue'

const currentYear = computed(() => new Date().getFullYear())

const navItems = [
  { id: 'about', label: '简介' },
  { id: 'skills', label: '技能' },
  { id: 'experience', label: '经历' },
  { id: 'education', label: '教育' },
  { id: 'projects', label: '项目' },
  { id: 'certifications', label: '荣誉' },
]

const activeSection = ref('about')

function handleScroll() {
  const sections = navItems.map(item => ({
    id: item.id,
    el: document.getElementById(item.id),
  })).filter(s => s.el)

  const scrollPos = window.scrollY + window.innerHeight / 3

  for (let i = sections.length - 1; i >= 0; i--) {
    if (sections[i].el.offsetTop <= scrollPos) {
      activeSection.value = sections[i].id
      break
    }
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.side-nav {
  position: fixed;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 100;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.nav-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid rgba(0, 212, 255, 0.3);
  background: transparent;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.nav-link:hover .nav-dot {
  border-color: var(--accent);
  box-shadow: 0 0 8px rgba(0, 212, 255, 0.3);
}

.nav-link.active .nav-dot {
  background: var(--accent);
  border-color: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}

.nav-label {
  font-size: 0.75rem;
  color: var(--text-muted);
  opacity: 0;
  transform: translateX(-5px);
  transition: all 0.3s ease;
  white-space: nowrap;
}

.nav-link:hover .nav-label,
.nav-link.active .nav-label {
  opacity: 1;
  transform: translateX(0);
}

.nav-link.active .nav-label {
  color: var(--accent);
}

.footer {
  padding: 40px 20px;
  position: relative;
  overflow: hidden;
}

.footer-content {
  text-align: center;
  position: relative;
}

.footer-circuit {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(rgba(0, 212, 255, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 212, 255, 0.02) 1px, transparent 1px);
  background-size: 30px 30px;
}

.footer-text {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-bottom: 8px;
}

.footer-bracket {
  color: var(--accent);
  font-family: 'Courier New', monospace;
  opacity: 0.5;
}

.footer-sub {
  color: var(--text-muted);
  font-size: 0.75rem;
  opacity: 0.5;
}

@media (max-width: 768px) {
  .side-nav {
    display: none;
  }
}
</style>