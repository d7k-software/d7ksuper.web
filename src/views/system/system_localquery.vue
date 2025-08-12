<template>
  <div class="vx-row">
    <!-- Sol: Sorgu + Dinamik Inputlar -->
    <div class="vx-col w-full lg:w-1/3">
      <vs-card class="mb-6">
        <div class="flex items-center justify-between mb-4">
          <h4 class="m-0">Lokal Sorgu Çalıştır</h4>
          <span class="text-gray-600 text-sm">{{ inputs.length }}/20</span>
        </div>

        <!-- Sorgu seçimi -->
        <div class="mb-4">
          <label class="block mb-1 text-gray-600">Sorgu</label>
          <vs-select
            v-model="selectedQueryKey"
            placeholder="Sorgu seçiniz"
            autocomplete
            class="w-full"
          >
            <vs-select-item
              v-for="q in queryOptions"
              :key="q.queryKey"
              :text="q.queryKey"
              :value="q.queryKey"
            />
          </vs-select>
        </div>

        <!-- Dinamik inputlar -->
        <div class="mb-3 flex items-center gap-3">
          <vs-button
            :disabled="inputs.length >= 20"
            icon-pack="feather"
            icon="icon-plus"
            @click="addInput"
          >
            Input Ekle
          </vs-button>
          <vs-button
            type="border"
            icon-pack="feather"
            icon="icon-trash"
            @click="clearAll"
            :disabled="inputs.length === 0"
          >
            Hepsini Temizle
          </vs-button>
          <vs-button
            type="border"
            icon-pack="feather"
            icon="icon-refresh-ccw"
            @click="reindexPreview"
            :disabled="inputs.length === 0"
          >
            Yeniden Numarala
          </vs-button>
        </div>

        <div class="vx-row">
          <div class="vx-col w-full" v-for="(inp, idx) in inputs" :key="inp.id">
            <div class="flex items-center gap-2 mb-3">
              <vs-input
                class="flex-1"
                :label="'Parametre #' + (idx + 1) + ' (metin' + (idx + 1) + ')'"
                :placeholder="inp.placeholder"
                v-model="inp.value"
              />
              <vs-button
                size="small"
                type="flat"
                color="danger"
                icon-pack="feather"
                icon="icon-x"
                @click="removeInput(idx)"
                :aria-label="'metin' + (idx + 1) + ' sil'"
              />
            </div>
          </div>
        </div>

        <div class="mt-2 flex items-center gap-3">
          <vs-button
            :disabled="!selectedQueryKey"
            color="primary"
            icon-pack="feather"
            icon="icon-play"
            @click="send"
          >
            Çalıştır
          </vs-button>
        </div>
      </vs-card>

      <vs-alert color="primary" class="mb-6">
        Sadece dolu olan <code>metinX</code> alanları gönderilir. Boşlar
        payload’a eklenmez.
      </vs-alert>
    </div>

    <!-- Sağ: Sonuç -->
    <div class="vx-col w-full lg:w-2/3">
      <vs-card>
        <!-- Sabit yükseklik + içeride scroll (inline style) -->
        <vs-alert :color="isSelect ? 'success' : 'warning'" class="mb-4">
          <template v-if="isSelect"> {{ rowCount }} satır döndü. </template>
          <template v-else> Etkilenen satır: {{ affectedCount }} </template>
        </vs-alert>
        <div style="height: 70vh; overflow: auto; padding-right: 8px">
          <div v-if="hasResult">
            <!-- SELECT sonucu tablo -->
            <div v-if="isSelect && rowCount > 0">
              <vs-table :data="result.rows" stripe pagination :max-items="10">
                <template slot="thead">
                  <vs-th v-for="col in resultColumns" :key="col">{{
                    col
                  }}</vs-th>
                </template>

                <template slot-scope="{ data }">
                  <vs-tr v-for="(tr, i) in data" :key="i">
                    <vs-td
                      v-for="col in resultColumns"
                      :key="col"
                      :data="tr[col]"
                    >
                      {{ tr[col] }}
                    </vs-td>
                  </vs-tr>
                </template>
              </vs-table>
            </div>

            <!-- Raw JSON toggle -->
            <div class="mt-4">
              <vs-button
                type="border"
                icon-pack="feather"
                icon="icon-code"
                @click="showRaw = !showRaw"
              >
                Raw JSON {{ showRaw ? "Gizle" : "Göster" }}
              </vs-button>

              <pre
                v-if="showRaw"
                style="
                  font-size: 12px;
                  background: #f3f4f6;
                  padding: 12px;
                  border-radius: 6px;
                  max-height: 40vh;
                  overflow: auto;
                  white-space: pre-wrap;
                  word-break: break-word;
                  margin-top: 8px;
                "
                >{{ resultRaw }} </pre
              >
            </div>
          </div>

          <div v-else class="text-gray-600">
            Henüz sonuç yok. Bir sorgu seçip “Çalıştır”a bas.
          </div>
        </div>
      </vs-card>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import services from "../../adminServices";
export default {
  name: "SystemLocalQuery",
  data() {
    return {
      // Sorgu seçenekleri: (dummy; istersen API’den doldur)
      queryOptions: [],
      selectedQueryKey: null,

      // Dinamik input listesi
      inputs: [], // [{id, value, placeholder}]
      nextId: 1,

      // Sonuç state
      result: null, // { isSelect, affected, rows }
      resultRaw: "",
      showRaw: false,
    };
  },
  computed: {
    hasResult() {
      return !!this.result;
    },
    isSelect() {
      return this.result && this.result.isSelect === true;
    },
    rowCount() {
      if (!this.result || !this.result.rows) return 0;
      return Array.isArray(this.result.rows) ? this.result.rows.length : 0;
    },
    affectedCount() {
      if (!this.result) return 0;
      if (typeof this.result.affected === "number") return this.result.affected;
      return 0;
    },
    resultColumns() {
      if (
        !this.result ||
        !this.result.isSelect ||
        !this.result.rows ||
        !this.result.rows.length
      )
        return [];
      return Object.keys(this.result.rows[0]);
    },
  },
  mounted() {
    const uData = JSON.parse(localStorage.getItem("UserData"));
    switch (uData.email) {
      case "becoca_25@hotmail.com":
        break;
      case "d7ksuper@shaesk.com":
        break;
      default:
        window.location.href = "/";
        this.$vs.loading.close();
        return;
    }
    this.getQueries();
  },
  methods: {
    addInput() {
      if (this.inputs.length >= 20) return;
      var n = this.inputs.length + 1;
      this.inputs.push({
        id: this.nextId++,
        value: "",
        placeholder: "metin" + n + " değeri",
      });
    },
    removeInput(idx) {
      this.inputs.splice(idx, 1);
      this.reindexPreview();
    },
    clearAll() {
      this.inputs = [];
      this.result = null;
      this.resultRaw = "";
      this.showRaw = false;
    },
    reindexPreview() {
      // Görsel placeholder/labelleri düzelt
      this.inputs = this.inputs.map(function (item, i) {
        return {
          id: item.id,
          value: item.value,
          placeholder: "metin" + (i + 1) + " değeri",
        };
      });
    },
    buildPayload() {
      // { queryKey, metin1..metinN } — sadece dolular
      var payload = { queryKey: this.selectedQueryKey };
      for (var i = 0; i < this.inputs.length; i++) {
        var v =
          this.inputs[i] && this.inputs[i].value
            ? String(this.inputs[i].value).trim()
            : "";
        if (v !== "") {
          var key = "metin" + (i + 1);
          payload[key] = v;
        }
      }
      return payload;
    },
    extractErrorMessage(err) {
      if (err && err.response && err.response.data) {
        return (
          err.response.data.message ||
          err.response.data.Message ||
          "İstek sırasında hata oluştu."
        );
      }
      return err && err.message ? err.message : "İstek sırasında hata oluştu.";
    },
    async send() {
      if (!this.selectedQueryKey) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Önce bir sorgu seç.",
          color: "warning",
          position: "top-right",
        });
        return;
      }

      var token = localStorage.getItem("UserToken");
      var url = "https://adminapi.d7ksuper.com/api/Dynamic/execute";
      var payload = this.buildPayload();

      try {
        this.$vs.loading();

        // İSTEK YAPISI BOZULMADI: data + { headers }
        var res = await axios.post(url, payload, {
          headers: {
            Authorization: "Bearer " + token,
            ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            "Content-Type": "application/json",
          },
          timeout: 60000,
        });

        var r = res && res.data ? res.data : null;
        this.result = r;
        this.resultRaw = JSON.stringify(r, null, 2);

        if (r && r.isSelect) {
          var count = r.rows && r.rows.length ? r.rows.length : 0;
          this.$vs.notify({
            title: "Başarılı",
            text: count + " satır döndü.",
            color: "success",
            position: "top-right",
          });
        } else {
          var affected = r && typeof r.affected === "number" ? r.affected : 0;
          this.$vs.notify({
            title: "Tamam",
            text: "Etkilenen satır: " + affected,
            color: "primary",
            position: "top-right",
          });
        }
      } catch (err) {
        var msg = this.extractErrorMessage(err);
        this.$vs.notify({
          title: "Hata",
          text: msg,
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async getQueries() {
      this.queryOptions = await services.get("Dynamic/GetQueries", this);
      console.log(querys);
      // ;
    },
  },
  metaInfo() {
    return { title: "Lokal Sorgu Çalıştır" };
  },
};
</script>

<style scoped>
pre {
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
