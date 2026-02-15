<template>
  <div data-aos="zoom-in-up">
    <div class="max-w-[756px] mx-auto" :class="textAlign" v-if="hasContent">
      <!-- Badge -->
      <button
        v-if="badgeText"
        class="text-md font-medium border rounded-full flex items-center justify-center mx-auto gap-2 px-2.5 py-1 font-korosu"
      >
        <span class="size-1.5 rounded-full bg-primary"></span>
        {{ badgeText }}
      </button>

      <!-- Title & Description -->
      <div class="space-y-2 mt-3">
        <h2 v-if="title" class="heading-2">
          <template v-for="(part, index) in titleParts" :key="index">
            <span v-if="part.highlight">{{ part.text }}</span>
            <template v-else>{{ part.text }}</template>
          </template>
        </h2>

        <p v-if="description" class="text-md md:text-lg">{{ description }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "SectionHeading",

  props: {
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    badgeText: { type: String, default: "" },
    textAlign: { type: String, default: "text-center" },
  },

  computed: {
    hasContent() {
      // show container only if any content exists
      return this.title || this.description || this.badgeText;
    },

    titleParts() {
      // split title into parts with single quotes as highlights
      // supports multiple quotes
      if (!this.title) return [];

      const regex = /'([^']+)'/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = regex.exec(this.title)) !== null) {
        if (match.index > lastIndex) {
          parts.push({
            text: this.title.slice(lastIndex, match.index),
            highlight: false,
          });
        }
        parts.push({ text: match[1], highlight: true });
        lastIndex = regex.lastIndex;
      }

      if (lastIndex < this.title.length) {
        parts.push({ text: this.title.slice(lastIndex), highlight: false });
      }

      return parts;
    },
  },
};
</script>
