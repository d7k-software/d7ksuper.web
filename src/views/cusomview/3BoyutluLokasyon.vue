<template style="z-index:9">
  <div class="vx-row">
    <div class="vx-col w-full">
      <vs-card style="background-color: grey">
        <iframe
          src="https://lokasyon.shaesk.com/"
          width="100%"
          height="800"
          style="border: none"
          allowfullscreen="true"
          webkitallowfullscreen="true"
        >
        </iframe>
      </vs-card>
    </div>
  </div>
</template>

<script>
export default {
  props: ["url", "comp"],

  data() {
    return {};
  },

  methods: {},
};
</script>