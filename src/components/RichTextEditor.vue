<template>
  <div class="rich-text-editor">
    <div class="toolbar">
      <button 
        type="button" 
        @click="execCommand('bold')" 
        :class="{ active: isActive('bold') }"
        title="Kalın"
      >
        <i class="feather icon-bold"></i>
      </button>
      <button 
        type="button" 
        @click="execCommand('italic')" 
        :class="{ active: isActive('italic') }"
        title="İtalik"
      >
        <i class="feather icon-italic"></i>
      </button>
      <button 
        type="button" 
        @click="execCommand('underline')" 
        :class="{ active: isActive('underline') }"
        title="Altı Çizili"
      >
        <i class="feather icon-underline"></i>
      </button>
      <div class="separator"></div>
      <button 
        type="button" 
        @click="execCommand('insertUnorderedList')" 
        :class="{ active: isActive('insertUnorderedList') }"
        title="Madde İşareti"
      >
        <i class="feather icon-list"></i>
      </button>
      <button 
        type="button" 
        @click="execCommand('insertOrderedList')" 
        :class="{ active: isActive('insertOrderedList') }"
        title="Numaralı Liste"
      >
        <i class="feather icon-hash"></i>
      </button>
      <div class="separator"></div>
      <button 
        type="button" 
        @click="execCommand('justifyLeft')" 
        :class="{ active: isActive('justifyLeft') }"
        title="Sola Hizala"
      >
        <i class="feather icon-align-left"></i>
      </button>
      <button 
        type="button" 
        @click="execCommand('justifyCenter')" 
        :class="{ active: isActive('justifyCenter') }"
        title="Ortala"
      >
        <i class="feather icon-align-center"></i>
      </button>
      <button 
        type="button" 
        @click="execCommand('justifyRight')" 
        :class="{ active: isActive('justifyRight') }"
        title="Sağa Hizala"
      >
        <i class="feather icon-align-right"></i>
      </button>
    </div>
    <div 
      ref="editor" 
      class="editor-content"
      contenteditable="true"
      @input="onInput"
      @keydown="onKeydown"
      :placeholder="placeholder"
    ></div>
  </div>
</template>

<script>
export default {
  name: 'RichTextEditor',
  props: {
    value: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: 'Metin girin...'
    }
  },
  mounted() {
    this.$refs.editor.innerHTML = this.value;
  },
  watch: {
    value(newVal) {
      if (this.$refs.editor.innerHTML !== newVal) {
        this.$refs.editor.innerHTML = newVal;
      }
    }
  },
  methods: {
    execCommand(command, value = null) {
      document.execCommand(command, false, value);
      this.$refs.editor.focus();
      this.emitChange();
    },
    isActive(command) {
      return document.queryCommandState(command);
    },
    onInput() {
      this.emitChange();
    },
    onKeydown(event) {
      // Ctrl+B, Ctrl+I, Ctrl+U kısayolları
      if (event.ctrlKey) {
        switch (event.key) {
          case 'b':
            event.preventDefault();
            this.execCommand('bold');
            break;
          case 'i':
            event.preventDefault();
            this.execCommand('italic');
            break;
          case 'u':
            event.preventDefault();
            this.execCommand('underline');
            break;
        }
      }
    },
    emitChange() {
      const content = this.$refs.editor.innerHTML;
      this.$emit('input', content);
    }
  }
}
</script>

<style scoped>
.rich-text-editor {
  border: 1px solid #d0d7de;
  border-radius: 6px;
  background: white;
  overflow: hidden;
}

.toolbar {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  background: #f6f8fa;
  border-bottom: 1px solid #d0d7de;
  gap: 4px;
}

.toolbar button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  border-radius: 4px;
  cursor: pointer;
  color: #656d76;
  transition: all 0.2s;
}

.toolbar button:hover {
  background: #e1e4e8;
  color: #24292f;
}

.toolbar button.active {
  background: #0969da;
  color: white;
}

.toolbar button.active:hover {
  background: #0860ca;
}

.separator {
  width: 1px;
  height: 20px;
  background: #d0d7de;
  margin: 0 4px;
}

.editor-content {
  min-height: 120px;
  padding: 12px;
  outline: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
  font-size: 14px;
  line-height: 1.5;
  color: #24292f;
}

.editor-content:empty:before {
  content: attr(placeholder);
  color: #656d76;
  font-style: italic;
}

.editor-content:focus {
  outline: none;
}

/* Rich text content styles */
.editor-content strong {
  font-weight: bold;
}

.editor-content em {
  font-style: italic;
}

.editor-content u {
  text-decoration: underline;
}

.editor-content ul {
  margin: 8px 0;
  padding-left: 20px;
}

.editor-content ol {
  margin: 8px 0;
  padding-left: 20px;
}

.editor-content li {
  margin: 4px 0;
}

.editor-content p {
  margin: 8px 0;
}

.editor-content p:first-child {
  margin-top: 0;
}

.editor-content p:last-child {
  margin-bottom: 0;
}
</style>
