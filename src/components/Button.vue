<template>
  <button :type="buttonType" class="btn btn-sm" :class="customClass"
  @click="click">
    <slot> Default Value </slot>
    <span v-if="label">{{ label }}</span>
  </button>
</template>
<script setup>
const emit = defineEmits(['on-click']);

defineProps({
  customClass: String,
  label: String,
  buttonType: {
    type: String,
    default: "button",
  },
});
const click = () => {
  emit('on-click');
}
</script>
<style>
</style>