<template>
    <section class="container py-15">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10 relative">
            <div class="absolute right-0 bg-fuchsia-400 size-[180px] rounded-full -z-1 filter blur-[200px]"></div>
            <!-- Contact Info -->
            <div class="space-y-6" data-aos="fade-right">
                <SectionHeading title="Contact Us"
                    description="We’d love to hear from you. Let’s build something amazing together."
                    textAlign="text-left" />
                <div class="flex items-start space-x-4 mt-8">
                    <div class="w-12 h-12 flex items-center justify-center bg-primary/20 text-primary rounded-lg">
                        <i class="fas fa-map-marker-alt text-xl"></i>
                    </div>
                    <div>
                        <h3 class="text-lg font-semibold">Our Office</h3>
                        <p class="">123 Sakura Street, Dhaka, Bangladesh</p>
                    </div>
                </div>

                <div class="flex items-start space-x-4">
                    <div class="w-12 h-12 flex items-center justify-center bg-primary/20 text-primary rounded-lg">
                        <i class="fas fa-phone-alt text-xl"></i>
                    </div>
                    <div>
                        <h3 class="text-lg font-semibold">Call Us</h3>
                        <p class="">+880 1234 567 890</p>
                    </div>
                </div>

                <div class="flex items-start space-x-4">
                    <div class="w-12 h-12 flex items-center justify-center bg-primary/20 text-primary rounded-lg">
                        <i class="fas fa-envelope text-xl"></i>
                    </div>
                    <div>
                        <h3 class="text-lg font-semibold">Email Us</h3>
                        <p class="">info@sakurait.com</p>
                    </div>
                </div>

                <!-- <div class="flex gap-4 mt-6">
          <a href="#" class=""><i class="fab fa-facebook-f"></i></a>
          <a href="#" class=""><i class="fab fa-twitter"></i></a>
          <a href="#" class=""><i class="fab fa-linkedin-in"></i></a>
          <a href="#" class=""><i class="fab fa-github"></i></a>
        </div> -->
            </div>

            <!-- Contact Form -->
            <form action="#" method="POST"
                class="bg-black/5 dark:bg-gray-800 backdrop-blur-sm rounded-lg p-3 md:p-6 lg:p-8 space-y-6 relative z-10"
                data-aos="fade-left">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" placeholder="Your Name"
                        class="bg-white/40 dark:bg-transparent w-full border border-gray-300 dark:border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 ease-in-out" />
                    <input type="email" placeholder="Your Email"
                        class="bg-white/40 dark:bg-transparent w-full border border-gray-300 dark:border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 ease-in-out" />
                </div>

                <input type="text" placeholder="Subject"
                    class="bg-white/40 dark:bg-transparent w-full border border-gray-300 dark:border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 ease-in-out" />

                <textarea rows="5" placeholder="Your Message"
                    class="bg-white/40 dark:bg-transparent w-full border border-gray-300 dark:border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 ease-in-out"></textarea>

                <button type="submit" class="btn-primary rounded-md w-full py-3">
                    Send Message
                </button>
            </form>
        </div>
    </section>
</template>
