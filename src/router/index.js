import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginPatientVue from '@/views/patients/LoginPatientVue.vue'
import SignUpPatientVue from '@/views/patients/SignUpPatientVue.vue'
import HomePatientVue from '@/views/patients/HomePatientVue.vue'
import UrgentPatientVue from '@/views/patients/UrgentPatientVue.vue'
import ReplyPatientVue from '@/views/patients/ReplyPatientVue.vue'
import SeeHospitalVue from '@/views/patients/SeeHospitalVue.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    }, {
      path: '/patients',
      name: 'patients',
      component: LoginPatientVue,
    },
    {
      path: '/patients-inscription',
      name: 'patientsInscription',
      component: SignUpPatientVue,
    },
    {
      path: '/patients-home',
      name: 'patientsHome',
      component: HomePatientVue,
    },
    {
      path: '/patients-urgent',
      name: 'patientsUrgent',
      component: UrgentPatientVue,
    },
    {
      path: '/patients-reply',
      name: 'patientsReply',
      component: ReplyPatientVue,
    },
    {
      path: '/patients-see-hospital',
      name: 'patientsSeeHospital',
      component: SeeHospitalVue,
    }
  ],
})

export default router
