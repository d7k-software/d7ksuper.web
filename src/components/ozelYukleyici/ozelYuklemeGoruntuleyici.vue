<template>
  <transition name="view-upload">
    <div ref="view" class="view-upload" @click="closeView">
      <img :src="src" alt="image" :v-if="tipi == 'image'" />
    </div>
  </transition>
</template>
<script>
// import VueDocPreview from "vue-doc-preview";

export default {
  components: {
    // VueDocPreview,
  },
  name: "OzelYuklemeGoruntuleyici",
  props: {
    active: {
      default: false,
      type: Boolean,
    },
    src: {
      default: null,
      type: String,
    },
    tipi: {
      default: "image",
      type: String,
    },
    docTip: {
      default: "office",
      type: String,
    },
  },
  mounted() {
    console.log(this.tipi);
    console.log(this.docTip);
    this.insertBody(this.$refs.view);
  },
  upload() {
    this.insertBody(this.$refs.view);
  },
  methods: {
    closeView(evt) {
      if (evt.target.tagName != "IMG") {
        this.$parent.viewActive = false;
      }
    },
    insertBody(elx, parent) {
      let bodyx = parent ? parent : document.body;
      bodyx.insertBefore(elx, bodyx.firstChild);
    },
    removeBody(element, parent) {
      let bodyx = parent ? parent : document.body;
      bodyx.removeChild(element);
    },
  },
};
</script>
