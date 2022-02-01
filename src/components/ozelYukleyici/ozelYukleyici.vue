<template>
  <div class="con-upload">
    <view-upload v-if="viewActive" :src="viewSrc" />
    <view-doc v-if="docView" :src="viewSrc" />

    <div class="con-img-upload">
      <!-- <transition-group v-for="(img,index) in getFilesFilter" :key="index" name="upload"> -->
      <div
        v-for="(img, index) in getFilesFilter"
        :class="{
          fileError: img.error,
          removeItem: itemRemove.includes(index),
        }"
        :key="index"
        class="img-upload"
      >
        <button class="btn-x-file" type="button" @click="removeFile(index)">
          <i translate="no" class="material-icons notranslate"> clear </i>
        </button>
        <button
          v-if="showUploadButton"
          :class="{
            'on-progress': img.percent,
            'ready-progress': img.percent >= 100,
          }"
          :style="{
            height: `${img.percent}%`,
          }"
          class="btn-upload-file"
          @click="upload(index)"
        >
          <i translate="no" class="material-icons notranslate">
            {{
              img.percent >= 100
                ? img.error
                  ? "report_problem"
                  : "cloud_done"
                : "cloud_upload"
            }}
          </i>
          <span>{{ img.percent }} %</span>
        </button>
        <div v-if="img.type.includes('image')">
          <img
            v-if="img.src"
            :style="{
              maxWidth: img.orientation == 'h' ? '100%' : 'none',
              maxHeight: img.orientation == 'w' ? '100%' : 'none',
            }"
            :key="index"
            :src="img.src"
            @touchend="viewImage(img.src, $event)"
            @click="viewImage(img.src, $event)"
          />
        </div>
        <div v-else>
          <a :href="img.src" target="_blank">
            <img
              v-if="img.src"
              :style="{
                maxWidth: img.orientation == 'h' ? '90%' : 'none',
                maxHeight: img.orientation == 'w' ? '90%' : 'none',
              }"
              :key="index"
              src="data:image/png;base64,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"
            />
          </a>
        </div>
      </div>
      <!-- </transition-group > -->

      <div
        :class="{
          'on-progress-all-upload': percent != 0,
          'is-ready-all-upload': percent >= 100,
          'disabled-upload':
            $attrs.hasOwnProperty('disabled') || limit
              ? srcs.length - itemRemove.length >= Number(limit)
              : false,
        }"
        class="con-input-upload"
      >
        <input
          ref="fileInput"
          v-bind="$attrs"
          :disabled="
            $attrs.disabled || limit
              ? srcs.length - itemRemove.length >= Number(limit)
              : false
          "
          type="file"
          @change="getFiles"
        />
        <span class="text-input">
          {{ text }}
        </span>
        <span
          :style="{
            width: `${percent}%`,
          }"
          class="input-progress"
        >
        </span>
        <button
          v-if="showUploadButton"
          :disabled="filesx.length == 0"
          type="button"
          title="Upload"
          class="btn-upload-all vs-upload--button-upload"
          @click="upload('all')"
        >
          <i translate="no" class="material-icons notranslate">
            cloud_upload
          </i>
        </button>
      </div>
    </div>
  </div>
</template>
<script>
import viewUpload from "./ozelYuklemeGoruntuleyici.vue";
import viewDoc from "./docYuklemeGoruntuleyici.vue";
var lastTap = 0;
export default {
  name: "OzelYukleyici",
  components: {
    viewUpload,
    viewDoc,
  },
  inheritAttrs: false,
  props: {
    fileName: {
      default: null,
      type: String,
    },
    text: {
      default: "Upload File",
      type: String,
    },
    textMax: {
      default: "Maximum of files reached",
      type: String,
    },
    limit: {
      default: null,
      type: [Number, String],
    },
    action: {
      default: null,
      type: String,
    },
    headers: {
      default: null,
      type: Object,
    },
    data: {
      default: null,
      type: Object,
    },
    automatic: {
      default: false,
      type: Boolean,
    },
    showUploadButton: {
      default: true,
      type: Boolean,
    },
    singleUpload: {
      default: false,
      type: Boolean,
    },
  },
  data: () => ({
    inputValue: null,
    type: null,
    srcs: [],
    filesx: [],
    itemRemove: [],
    yukluMedyalar: [],
    percent: 0,
    viewActive: false,
    docView: false,
    viewSrc: null,
  }),
  computed: {
    getFilesFilter() {
      let files = this.srcs.filter((s) => !s.remove);
      this.yukluMedyalar = files.filter((s) => s.src.includes("https"));
      return files;
    },
    postFiles() {
      let postFiles = Array.prototype.slice.call(this.filesx);
      postFiles = postFiles.filter((item) => {
        return !item.hasOwnProperty("remove");
      });
      return postFiles.length;
    },
  },
  watch: {
    percent() {
      if (this.percent >= 100) {
        this.srcs.forEach((file) => {
          file.percent = 100;
        });
        setTimeout(() => {
          this.percent = 0;
        }, 1000);
      }
    },
  },
  methods: {
    viewImage(src, evt) {
      var timeout;

      var eventx =
        "ontouchstart" in window ||
        (window.DocumentTouch && document instanceof window.DocumentTouch)
          ? "touchstart"
          : "click";

      console.log(src.split(".").pop());
      if (eventx == "click") {
        if (
          src.split(".").pop() == "txt" ||
          src.split(".").pop() == "doc" ||
          src.split(".").pop() == "docx"
        ) {
          this.docView = true;
        } else {
          this.viewActive = true;
        }
        this.viewSrc = src;
      } else {
        if (evt.type == "touchend") {
          var currentTime = new Date().getTime();
          var tapLength = currentTime - lastTap;
          clearTimeout(timeout);
          if (tapLength < 500 && tapLength > 0) {
            if (
              src.split(".").pop() == "doc" ||
              src.split(".").pop() == "docx"
            ) {
              this.docView = true;
            } else {
              this.viewActive = true;
            }
            this.viewSrc = src;
            event.preventDefault();
          }
          lastTap = currentTime;
        }
      }
    },
    removeFile(index) {
      console.log("removeFile");
      this.itemRemove.push(index);
      if (this.yukluMedyalar.length == 1) {
        console.log("tekli");
        this.yukluMedyalar = [];
      }
      if (this.yukluMedyalar.length > 1) {
        console.log("çoklu");
        this.yukluMedyalar.splice(index, 1);
      }

      if (this.filesx.length > 0) {
        this.$emit("on-delete", this.filesx[index]);

        try {
          setTimeout(() => {
            this.filesx[index].remove = true;
          }, 250);
        } catch {}
      }
      console.log(this.yukluMedyalar.length);
      // const medyalar = JSON.parse(JSON.stringify(this.getFilesFilter));
      // medyalar.splice(index, 1);
      // this.yukluMedyalar = medyalar.filter((s) => s.src.includes("https"));
    },
    getFiles(e) {
      console.log("getFiles");
      this.$emit("update:vsFile", e.target.value);
      let _this = this;
      function uploadImage(e) {
        let orientation = "h";
        var image = new Image();
        image.src = e.target.result;
        image.onload = function () {
          if (this.width > this.height) {
            orientation = "w";
          }
          switchImage(this, orientation);
        };
      }
      function switchImage(image, orientation) {
        _this.srcs.push({
          src: image.src,
          orientation: orientation,
          type: _this.typex,
          percent: null,
          error: false,
          remove: null,
        });
      }

      var files = e.target.files;
      let count = this.srcs.length - this.itemRemove.length;
      for (const file in files) {
        if (files.hasOwnProperty(file)) {
          if (this.limit) {
            count++;
            if (count > Number(this.limit)) {
              break;
            }
          }

          var reader = new FileReader();
          const filex = files[file];
          if (/image.*/.test(filex.type)) {
            this.typex = "image";
            this.filesx.push(filex);
            reader.onload = uploadImage;
            reader.readAsDataURL(filex);
          } else if (/video.*/.test(filex.type)) {
            this.typex = "video";
            this.filesx.push(filex);
            _this.srcs.push({
              src: null,
              name: filex.name,
              type: "video",
              percent: null,
              error: false,
              remove: null,
            });
          } else {
            this.filesx.push(filex);
            _this.srcs.push({
              src: "bilinmiyor",
              name: filex.name,
              type: "other",
              percent: null,
              error: false,
              remove: null,
            });
          }
          this.$emit("change", e.target.value, this.filesx);
        }
      }
      const input = this.$refs.fileInput;
      input.type = "text";
      input.type = "file";

      if (this.automatic) {
        this.upload("all");
      }
    },
    upload(index) {
      console.log("upload");
      const formData = new FormData();
      let postFiles = Array.prototype.slice.call(this.filesx);
      if (typeof index == "number") {
        postFiles = [postFiles[index]];
      } else if (index == "all") {
        postFiles = postFiles.filter((item) => {
          return !item.hasOwnProperty("remove");
        });
      }

      const data = this.data || {};
      for (var key in data) {
        formData.append(key, data[key]);
      }

      if (this.singleUpload) {
        postFiles.forEach((filex) => {
          const formData = new FormData();
          for (var key in data) {
            formData.append(key, data[key]);
          }
          formData.append(this.fileName, filex, filex.name);

          this.uploadx(index, formData);
        });
      } else {
        postFiles.forEach((filex) => {
          formData.append(this.fileName, filex, filex.name);
        });
        this.uploadx(index, formData);
      }
    },
    uploadx(index, formData) {
      console.log("uploadx");
      let self = this;
      const xhr = new XMLHttpRequest();

      xhr.onerror = function error(e) {
        self.$emit("on-error", e);
        if (typeof index == "number") {
          self.srcs[index].error = true;
        }
      };

      xhr.onload = function onload(e) {
        if (xhr.status < 200 || xhr.status >= 300) {
          self.$emit("on-error", e);
          if (typeof index == "number") {
            self.srcs[index].error = true;
          }
        } else {
          self.$emit("on-success", e);
        }
      };

      if (xhr.upload) {
        xhr.upload.onprogress = function progress(e) {
          if (e.total > 0) {
            let percent = (e.loaded / e.total) * 100;
            if (typeof index == "number") {
              self.srcs[index].percent = Math.trunc(percent);
            } else {
              self.percent = Math.trunc(percent);
            }
          }
        };
      }

      xhr.withCredentials = true;

      xhr.open("POST", this.action, true);

      const headers = this.headers || {};

      for (let head in headers) {
        if (headers.hasOwnProperty(head) && headers[head] !== null) {
          xhr.setRequestHeader(head, headers[head]);
        }
      }

      xhr.send(formData);
    },
  },
};
</script>
