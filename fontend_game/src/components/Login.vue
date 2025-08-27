<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="bg-white p-12 rounded-3xl shadow-sm w-full max-w-sm border border-gray-100">
      <!-- Logo/Icon -->
      <div class="text-center mb-10">
        <div class="w-14 h-14 bg-black rounded-2xl mx-auto mb-6 flex items-center justify-center">
          <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h2 class="text-2xl font-medium text-gray-900 mb-2">Sign In</h2>
        <p class="text-gray-500 text-sm">Enter your credentials to continue</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-5">
        <div>
          <input 
            v-model="email" 
            id="email" 
            type="email" 
            required 
            class="w-full px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-gray-300 focus:border-gray-300 transition-all duration-200 text-gray-900 placeholder-gray-400 bg-white"
            placeholder="Email"
          />
        </div>

        <div>
          <input 
            v-model="password" 
            id="password" 
            type="password" 
            required 
            class="w-full px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-gray-300 focus:border-gray-300 transition-all duration-200 text-gray-900 placeholder-gray-400 bg-white"
            placeholder="Password"
          />
        </div>

        <button 
          type="submit" 
          class="w-full bg-black text-white py-4 px-4 rounded-xl font-medium hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 transition-all duration-200 mt-8"
        >
          Continue
        </button>
      </form>

      <div v-if="error" class="mt-5 p-4 bg-red-50 border border-red-100 rounded-xl">
        <p class="text-red-600 text-sm text-center">{{ error }}</p>
      </div>

      <div class="mt-8 text-center">
        <a href="#" class="text-gray-500 hover:text-gray-700 text-sm transition-colors duration-200">Forgot your password?</a>
      </div>

      <div class="mt-6 text-center">
        <p class="text-gray-500 text-xs">
          Don't have an account? 
          <a href="#" class="text-black hover:text-gray-700 font-medium transition-colors duration-200">Create one</a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')
const error = ref('')

// function handleLogin() {
//   error.value = ''
//   if (email.value === 'admin@example.com' && password.value === 'password') {
//     alert('Login successful!')
//   } else {
//     error.value = 'Invalid email or password.'
//   }
// }

function handleLogin() {
  error.value = ''
  const user = { email: email.value, password: password.value }
  // Call the login API
  fetch('http://localhost:9000/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(user)
  })
  .then(response => {
    if (!response.ok) {
      throw new Error('Login failed')
    }
    return response.json()
  })
  .then(data => {
    alert('Login successful!')
  })
  .catch(err => {
    error.value = err.message
  })
}
</script>
