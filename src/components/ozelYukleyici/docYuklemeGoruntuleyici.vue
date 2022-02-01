<template>
  <transition name="view-upload">
    <div ref="view" class="view-upload" @click="closeView">
      <!-- <VueDocPreview
        :url="src"
        type="office"
        style="width: inherit; margin: 50px"
      /> -->
    </div>
  </transition>
</template>
<script>
// import VueDocPreview from "vue-doc-preview";

export default {
  components: {
    // VueDocPreview,
  },
  name: "DocYuklemeGoruntuleyici",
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
      default: "doc",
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
      this.$parent.viewActive = false;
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
