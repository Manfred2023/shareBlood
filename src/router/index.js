import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginPatientVue from '@/views/patients/LoginPatientVue.vue'
import SignUpPatientVue from '@/views/patients/SignUpPatientVue.vue'
import HomePatientVue from '@/views/patients/HomePatientVue.vue'
import UrgentPatientVue from '@/views/patients/UrgentPatientVue.vue'
import ReplyPatientVue from '@/views/patients/ReplyPatientVue.vue'
import SeeHospitalVue from '@/views/patients/SeeHospitalVue.vue'
import HospitalLoginView from '@/views/hospital/HospitalLoginView.vue'
import HospitalDashboardView from '@/views/hospital/HospitalDashboardView.vue'
import NewRequestView from '@/views/hospital/NewRequestView.vue'
import DonorsView from '@/views/hospital/DonorsView.vue'
import RequestsView from '@/views/hospital/RequestsView.vue'
import CntsDashboard from '@/views/cnts/CntsDashboard.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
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
    },
    {
      path: '/hospital-login',
      name: 'hospital-login',
      component: HospitalLoginView,
    },
    {
      path: '/hospital-dashboard',
      name: 'hospital-dashboard',
      component: HospitalDashboardView,
    },
    {
      path: '/hospital-request',
      name: 'hospital-request',
      component: NewRequestView,
    },
    {
      path: '/hospital-donor',
      name: 'hospital-donor',
      component: DonorsView,
    },
    {
      path: '/hospital-all-request',
      name: 'hospital-all-request',
      component: RequestsView,
    },
    {
      path: '/cnts-dashboard',
      name: 'cnts-dashboard',
      component: CntsDashboard,
    },
  ],
})

export default router
