<script setup lang="ts">
import { Eye, EyeOff, ShieldCheck } from 'lucide-vue-next'

definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});

const form = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const showPasswords = reactive({
  current: false,
  new: false,
  confirm: false
})

const isSaving = ref(false)

const passwordStrength = computed(() => {
  const password = form.newPassword
  if (!password) return { level: 0, label: '', color: '' }

  let score = 0
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++
  if (/\d/.test(password)) score++
  if (/[^a-zA-Z\d]/.test(password)) score++

  if (score <= 2) return { level: score, label: 'Weak', color: 'bg-red-500' }
  if (score <= 3) return { level: score, label: 'Fair', color: 'bg-yellow-500' }
  if (score <= 4) return { level: score, label: 'Good', color: 'bg-blue-500' }
  return { level: score, label: 'Strong', color: 'bg-green-500' }
})

const passwordsMatch = computed(() => {
  return form.newPassword && form.confirmPassword && form.newPassword === form.confirmPassword
})

const canSubmit = computed(() => {
  return form.currentPassword && form.newPassword && form.confirmPassword && passwordsMatch.value
})

const changePassword = async () => {
  if (!canSubmit.value) return
  isSaving.value = true
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000))
  isSaving.value = false
  // Reset form
  form.currentPassword = ''
  form.newPassword = ''
  form.confirmPassword = ''
}
</script>

<template>
  <div class="p-4 lg:p-6 space-y-6">
    <!-- Page Header -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900">Change Password</h1>
      <p class="text-gray-500 mt-1">Update your password to keep your account secure</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Password Form -->
      <div class="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6">
        <h3 class="font-semibold text-gray-900 mb-4">Update Password</h3>
        <form @submit.prevent="changePassword" class="space-y-4">
          <!-- Current Password -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5">Current Password</label>
            <div class="relative">
              <input
                v-model="form.currentPassword"
                :type="showPasswords.current ? 'text' : 'password'"
                class="w-full px-4 py-2.5 pr-10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="Enter current password"
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                @click="showPasswords.current = !showPasswords.current"
              >
                <EyeOff v-if="showPasswords.current" class="w-5 h-5" />
                <Eye v-else class="w-5 h-5" />
              </button>
            </div>
          </div>

          <!-- New Password -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5">New Password</label>
            <div class="relative">
              <input
                v-model="form.newPassword"
                :type="showPasswords.new ? 'text' : 'password'"
                class="w-full px-4 py-2.5 pr-10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="Enter new password"
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                @click="showPasswords.new = !showPasswords.new"
              >
                <EyeOff v-if="showPasswords.new" class="w-5 h-5" />
                <Eye v-else class="w-5 h-5" />
              </button>
            </div>
            <!-- Password Strength -->
            <div v-if="form.newPassword" class="mt-2">
              <div class="flex items-center gap-2">
                <div class="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    :class="['h-full transition-all', passwordStrength.color]"
                    :style="{ width: `${(passwordStrength.level / 5) * 100}%` }"
                  />
                </div>
                <span class="text-sm font-medium" :class="passwordStrength.color.replace('bg-', 'text-')">
                  {{ passwordStrength.label }}
                </span>
              </div>
            </div>
          </div>

          <!-- Confirm Password -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5">Confirm New Password</label>
            <div class="relative">
              <input
                v-model="form.confirmPassword"
                :type="showPasswords.confirm ? 'text' : 'password'"
                class="w-full px-4 py-2.5 pr-10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                :class="{ 'border-red-300': form.confirmPassword && !passwordsMatch, 'border-green-300': passwordsMatch }"
                placeholder="Confirm new password"
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                @click="showPasswords.confirm = !showPasswords.confirm"
              >
                <EyeOff v-if="showPasswords.confirm" class="w-5 h-5" />
                <Eye v-else class="w-5 h-5" />
              </button>
            </div>
            <p v-if="form.confirmPassword && !passwordsMatch" class="text-sm text-red-500 mt-1">
              Passwords do not match
            </p>
          </div>

          <div class="flex justify-end pt-4">
            <button
              type="submit"
              :disabled="!canSubmit || isSaving"
              class="px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              {{ isSaving ? 'Updating...' : 'Update Password' }}
            </button>
          </div>
        </form>
      </div>

      <!-- Security Tips -->
      <div class="bg-white rounded-xl border border-gray-200 p-6">
        <div class="flex items-center gap-3 mb-4">
          <div class="p-2.5 bg-blue-100 rounded-xl">
            <ShieldCheck class="w-6 h-6 text-blue-600" />
          </div>
          <h3 class="font-semibold text-gray-900">Security Tips</h3>
        </div>
        <ul class="space-y-3 text-sm text-gray-600">
          <li class="flex items-start gap-2">
            <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
            <span>Use at least 12 characters</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
            <span>Include uppercase and lowercase letters</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
            <span>Add numbers and special characters</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
            <span>Avoid using personal information</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
            <span>Don't reuse passwords from other sites</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
