<script setup lang="ts">
import { ArrowLeft, Upload, X, Calendar, Save } from 'lucide-vue-next'
import Input from '~/components/ui/Input.vue'
import TextArea from '~/components/ui/TextArea.vue';
import Select from '~/components/ui/Select.vue';

definePageMeta({
    layout: "dashboard",
    middleware: "auth",
});

const router = useRouter()

const form = ref({
    name: '',
    client: '',
    description: '',
    startDate: '',
    deadline: '',
    status: 'Active'
})

const files = ref<File[]>([])
const isDragging = ref(false)

const statuses = ['Active', 'On Hold', 'Completed']

const handleDrop = (e: DragEvent) => {
    isDragging.value = false
    const droppedFiles = e.dataTransfer?.files
    if (droppedFiles) {
        addFiles(droppedFiles)
    }
}

const handleFileSelect = (e: Event) => {
    const input = e.target as HTMLInputElement
    if (input.files) {
        addFiles(input.files)
    }
}

const addFiles = (newFiles: FileList) => {
    files.value = [...files.value, ...Array.from(newFiles)]
}

const removeFile = (index: number) => {
    files.value.splice(index, 1)
}

const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const handleSubmit = () => {
    // Handle form submission
    console.log('Form submitted:', form.value, files.value)
    router.push('/projects')
}

const handleCancel = () => {
    router.push('/projects')
}
</script>

<template>
    <div class="p-4 lg:p-6 space-y-6">
        <!-- Page Header -->
        <div class="flex items-center justify-between gap-4">
           
            <div>
                <h1 class="text-xl font-bold text-gray-900">Create New Project</h1>               
            </div>
             <button @click="handleCancel" class="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                <ArrowLeft class="w-5 h-5 text-gray-600 inline-block" /> Back
            </button>
        </div>

        <!-- Form Card -->
        <div class="bg-white rounded-2xl border border-gray-200 shadow-sm">
            <form @submit.prevent="handleSubmit" class="p-6 space-y-6">
                <!-- Project Name -->
                <div class="space-y-2">
                    <label class="block text-sm font-medium text-gray-700">
                        Project Name <span class="text-red-500">*</span>
                    </label>
                    <Input v-model="form.name" placeholder="Enter project name" />
                </div>

                <!-- Client Name -->
                <div class="space-y-2">
                    <label class="block text-sm font-medium text-gray-700">
                        Client Name <span class="text-red-500">*</span>
                    </label>
                    <Input v-model="form.client" placeholder="Enter client name" />
                </div>

                <!-- Description -->
                <div class="space-y-2">
                    <label class="block text-sm font-medium text-gray-700">
                        Description
                    </label>
                    <TextArea v-model="form.description" rows="4" placeholder="Enter project description" />
                </div>

                <!-- Date Fields -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="space-y-2">
                        <label class="block text-sm font-medium text-gray-700">
                            Start Date <span class="text-red-500">*</span>
                        </label>
                        <div class="relative">
                            <input v-model="form.startDate" type="date" required
                                class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                            <Calendar
                                class="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    <div class="space-y-2">
                        <label class="block text-sm font-medium text-gray-700">
                            Deadline <span class="text-red-500">*</span>
                        </label>
                        <div class="relative">
                            <input v-model="form.deadline" type="date" required
                                class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                            <Calendar
                                class="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                </div>

                <!-- Status -->
                <div class="space-y-2">
                    <label class="block text-sm font-medium text-gray-700">
                        Status
                    </label>
                    <Select v-model="form.status" :options="statuses.map(status => ({ label: status, value: status }))" />
                </div>

                <!-- File Upload -->
                <div class="space-y-2">
                    <label class="block text-sm font-medium text-gray-700">
                        File Attachments
                    </label>
                    <div @dragover.prevent="isDragging = true" @dragleave.prevent="isDragging = false"
                        @drop.prevent="handleDrop" :class="[
                            'border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer',
                            isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                        ]">
                        <input type="file" multiple @change="handleFileSelect" class="hidden" id="file-upload" />
                        <label for="file-upload" class="cursor-pointer">
                            <Upload class="w-10 h-10 text-gray-400 mx-auto mb-3" />
                            <p class="text-gray-600 font-medium">
                                Drop files here or <span class="text-blue-600">browse</span>
                            </p>
                            <p class="text-sm text-gray-400 mt-1">
                                Supports: PDF, DOC, DOCX, XLS, XLSX, PNG, JPG
                            </p>
                        </label>
                    </div>

                    <!-- File List -->
                    <div v-if="files.length > 0" class="space-y-2 mt-4">
                        <div v-for="(file, index) in files" :key="index"
                            class="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <Upload class="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    <p class="text-sm font-medium text-gray-700">{{ file.name }}</p>
                                    <p class="text-xs text-gray-400">{{ formatFileSize(file.size) }}</p>
                                </div>
                            </div>
                            <button type="button" @click="removeFile(index)"
                                class="p-1.5 hover:bg-gray-200 rounded-lg transition-colors">
                                <X class="w-4 h-4 text-gray-500" />
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Form Actions -->
                <div class="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100">
                    <button type="submit"
                        class="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-sm">
                        <Save class="w-5 h-5" />
                        Save Project
                    </button>
                    <button type="button" @click="handleCancel"
                        class="inline-flex items-center justify-center px-6 py-3 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>
