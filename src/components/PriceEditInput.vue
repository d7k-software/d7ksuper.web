<template>
  <input
    type="text"
    inputmode="decimal"
    class="price-edit-input"
    :class="inputClass"
    :value="displayValue"
    :placeholder="placeholder"
    :disabled="disabled"
    @focus="onFocus"
    @input="onInput"
    @blur="onBlur"
  />
</template>

<script>
import {
  formatPriceEditDisplay,
  parsePriceEditValue,
  priceEditDraftFromNumber,
  sanitizePriceEditDraft,
} from "@/utils/priceEditFormat.js";

export default {
  name: "PriceEditInput",
  props: {
    value: {
      type: [Number, String],
      default: 0,
    },
    maxDecimals: {
      type: Number,
      default: 2,
    },
    placeholder: {
      type: String,
      default: "0",
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    inputClass: {
      type: String,
      default: "w-full",
    },
  },
  data() {
    return {
      focused: false,
      draft: "",
    };
  },
  computed: {
    displayValue() {
      if (this.focused) return this.draft;
      return formatPriceEditDisplay(this.value, {
        maxDecimals: this.maxDecimals,
      });
    },
  },
  methods: {
    onFocus(event) {
      this.focused = true;
      this.draft = priceEditDraftFromNumber(this.value, this.maxDecimals);
      this.$nextTick(() => {
        if (event && event.target && typeof event.target.select === "function") {
          event.target.select();
        }
      });
    },
    onInput(event) {
      const sanitized = sanitizePriceEditDraft(
        event.target.value,
        this.maxDecimals
      );
      this.draft = sanitized;
      event.target.value = sanitized;
      this.$emit("input", parsePriceEditValue(sanitized));
    },
    onBlur() {
      this.commit();
    },
    commit() {
      if (!this.focused) return parsePriceEditValue(this.value);

      const parsed = parsePriceEditValue(this.draft);
      this.$emit("input", parsed);
      this.focused = false;
      this.draft = "";
      return parsed;
    },
    reset() {
      this.focused = false;
      this.draft = "";
      this.$emit("input", 0);
    },
  },
};
</script>

<style scoped>
.price-edit-input {
  width: 100%;
  height: 37px;
  padding: 0 12px;
  border: 1px solid rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  text-align: right;
  font-size: 14px;
  color: inherit;
  background: #fff;
  box-sizing: border-box;
  line-height: 1.2;
}

.price-edit-input:focus {
  border-color: rgba(var(--vs-primary), 1);
  outline: none;
}

.price-edit-input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
