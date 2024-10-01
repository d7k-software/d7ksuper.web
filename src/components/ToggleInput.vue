<template>
  <div>
    {{ isViewInput }}
  <div @click="inputView">
    <slot v-if="!isViewInput" name="text"></slot>
    <slot v-if="isViewInput" name="input"></slot>
  </div>
  </div>
</template>

<script>
export default {
  name: 'ToggleInput',
  data() {
    return {
      isViewInput: false
    };
  },
  methods: {
    inputView(){
      this.isViewInput = true
    },
    inputHide(){
      this.isViewInput = false;
      this.$emit('input-hidden');
    }
  },
};
</script>
