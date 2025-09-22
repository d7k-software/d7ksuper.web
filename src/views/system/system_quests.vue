<template>
  <div id="profile-page">
    <vs-card>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-10/12"></div>
        <div class="vx-col w-full lg:w-1/12">
          <vs-button class="w-full" color="success" @click="getRecord()"
            >Listele</vs-button
          >
        </div>
        <div class="vx-col w-full lg:w-1/12">
          <vs-button class="w-full" color="danger" @click="newJob()"
            >Yeni Görev</vs-button
          >
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <DxDataGrid
            :show-borders="true"
            :data-source="dataSource"
            :remote-operations="true"
            key-expr="id"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
          >
            <DxPaging :page-size="50" />
            <DxPager
              :visible="true"
              :allowed-page-sizes="pageSizes"
              display-mode="full"
              :show-page-size-selector="true"
              :show-info="true"
              :show-navigation-buttons="true"
            />
            <DxColumn
              data-field="id"
              caption="ID"
              width="60"
              sort-order="desc"
              :allow-editing="false"
            />
            <DxColumn data-field="name" caption="Görev Adı" />

            <DxColumn data-field="workType" caption="Zaman Tipi">
              <DxLookup
                :data-source="workTypes"
                value-expr="id"
                display-expr="text"
              />
            </DxColumn>
            <DxColumn data-field="dutyType" caption="İşlem Tipi">
              <DxLookup
                :data-source="dutyTypes"
                value-expr="id"
                display-expr="text"
              />
            </DxColumn>
            <DxColumn data-field="specialType" caption="Özel İşlem/Zaman Tipi">
              <DxLookup
                :data-source="specialTypes"
                value-expr="id"
                display-expr="text"
              />
            </DxColumn>

            <DxColumn data-field="sorguKey" caption="Sorgu Anahtarı" />
            <DxColumn data-field="hedefMailGrup" caption="Mail Grup Adı" />
            <DxColumn data-field="raporKey" caption="Rapor Anahtarı" />

            <DxColumn data-field="customerId" caption="Müşteri">
              <DxLookup
                :data-source="customers"
                value-expr="id"
                display-expr="caption"
              />
            </DxColumn>

            <DxColumn data-field="companyId" caption="Firma">
              <DxLookup
                :data-source="companies"
                value-expr="id"
                display-expr="caption"
              />
            </DxColumn>

            <DxColumn data-field="userId" caption="Kullanıcı">
              <DxLookup
                :data-source="users"
                value-expr="id"
                display-expr="email"
              />
            </DxColumn>

            <DxColumn
              data-field="specialTypeWork"
              caption="Özel İşlem/Zaman Parametresi"
            >
              <DxFormItem
                :col-span="1"
                :editor-options="{ height: 100 }"
                editor-type="dxTextArea"
              />
            </DxColumn>

            <DxColumn
              data-field="emailParams"
              caption="Email Ayarları"
              :visible="false"
            >
              <DxFormItem
                :col-span="1"
                :editor-options="{ height: 100 }"
                editor-type="dxTextArea"
              />
            </DxColumn>

            <DxColumn
              data-field="sorguParams"
              caption="Sorgu Ayarları"
              :visible="false"
            >
              <DxFormItem
                :col-span="1"
                :editor-options="{ height: 100 }"
                editor-type="dxTextArea"
              />
            </DxColumn>

            <DxColumn data-field="description" caption="Açıklama">
              <DxFormItem
                :col-span="1"
                :editor-options="{ height: 100 }"
                editor-type="dxTextArea"
              />
            </DxColumn>
            <DxFilterRow :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxEditing
              :allow-adding="false"
              :allow-updating="false"
              :allow-deleting="false"
              mode="popup"
            />

            <DxColumn
              :width="180"
              :fixed="true"
              caption="İşlemler"
              fixedPosition="right"
              cellTemplate="KartTemplate"
            ></DxColumn>
            <template #KartTemplate="{ data }">
              <div class="vx-row">
                <div class="vx-col w-full sm:w-1/4">
                  <vx-tooltip text="Çalıştır">
                    <vs-button
                      color="success"
                      size="small"
                      icon="icon-play"
                      icon-pack="feather"
                      @click="runJob(data)"
                    ></vs-button>
                  </vx-tooltip>
                </div>
                <div class="vx-col w-full sm:w-1/4">
                  <vx-tooltip text="Düzenle">
                    <vs-button
                      color="success"
                      icon="icon-edit"
                      size="small"
                      icon-pack="feather"
                      @click="editJob(data)"
                    ></vs-button>
                  </vx-tooltip>
                </div>
                <div class="vx-col w-full sm:w-1/4">
                  <vx-tooltip text="Kopyala">
                    <vs-button
                      color="warning"
                      icon="icon-copy"
                      size="small"
                      icon-pack="feather"
                      @click="copyRecord(data)"
                    ></vs-button>
                  </vx-tooltip>
                </div>
                <div class="vx-col w-full sm:w-1/4">
                  <vx-tooltip text="Sil">
                    <vs-button
                      color="danger"
                      icon="icon-trash"
                      size="small"
                      icon-pack="feather"
                      @click="deleteJob(data)"
                    ></vs-button>
                  </vx-tooltip>
                </div>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </vs-card>
    <vs-popup fullscreen title="Yeni Görev Ekle" :active.sync="addJobPopup">
      <div class="vx-row w-full">
        <div class="vx-col lg:w-6/12">
          <label style="color: red">Görev Adı *Zorunlu Alan</label>
          <vs-input v-model="insertRequest.name" class="w-full" />
        </div>
        <div class="vx-col lg:w-6/12">
          <label style="color: red">Zaman Tipi *Zorunlu Alan</label>
          <vs-select
            autocomplete
            class="selectExample w-full"
            v-model="insertRequest.workType"
          >
            <vs-select-item
              :key="index"
              :value="item.id"
              :text="item.text"
              v-for="(item, index) in workTypes"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top: 15px">
        <div class="vx-col lg:w-6/12">
          <label style="color: red">İşlem Tipi *Zorunlu Alan</label>
          <vs-select
            autocomplete
            class="selectExample w-full"
            v-model="insertRequest.dutyType"
          >
            <vs-select-item
              :key="index"
              :value="item.id"
              :text="item.text"
              v-for="(item, index) in dutyTypes"
            />
          </vs-select>
        </div>
        <div class="vx-col lg:w-6/12">
          <label style="color: red">Özel İşlem Zaman Tipi *Zorunlu Alan</label>
          <vs-select
            autocomplete
            class="selectExample w-full"
            v-model="insertRequest.specialType"
          >
            <vs-select-item
              :key="index"
              :value="item.id"
              :text="item.text"
              v-for="(item, index) in specialTypes"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top: 15px">
        <div class="vx-col lg:w-4/12">
          <vs-input
            label="Sorgu Anahtarı"
            placeholder="Sorgu Anahtarı"
            v-model="insertRequest.sorguKey"
            class="w-full"
          />
        </div>
        <div class="vx-col lg:w-4/12">
          <vs-input
            label="Rapor Anahtarı"
            placeholder="Rapor Anahtarı"
            v-model="insertRequest.raporKey"
            class="w-full"
          />
        </div>
        <div class="vx-col lg:w-4/12">
          <vs-input
            label="Mail Grubu Adı"
            placeholder="Mail Grubu Adı"
            v-model="insertRequest.hedefMailGrup"
            class="w-full"
          />
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top: 15px">
        <div class="vx-col lg:w-4/12">
          <label style="color: red">Müşteriler *Zorunlu Alan</label>
          <vs-select
            autocomplete
            class="selectExample w-full"
            v-model="insertRequest.customerId"
          >
            <vs-select-item
              :key="index"
              :value="item.id"
              :text="item.caption"
              v-for="(item, index) in customers"
            />
          </vs-select>
        </div>
        <div class="vx-col lg:w-4/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Firmalar"
            v-model="insertRequest.companyId"
          >
            <vs-select-item
              :key="index"
              :value="item.id"
              :text="item.caption"
              v-for="(item, index) in companies"
            />
          </vs-select>
        </div>
        <div class="vx-col lg:w-4/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Kullanıcılar"
            v-model="insertRequest.userId"
          >
            <vs-select-item
              :key="index"
              :value="item.id"
              :text="item.email"
              v-for="(item, index) in users"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top: 15px">
        <div class="vx-col lg:w-6/12">
          <label style="color: red"
            >Özel işlem ve Zaman Parametreleri *Zorunlu Alan</label
          >
          <vs-textarea v-model="insertRequest.specialTypeWork" height="100px" />
        </div>
        <div class="vx-col lg:w-6/12">
          <label>Email Parametreleri</label>
          <vs-textarea v-model="insertRequest.emailParams" height="100px" />
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top: 15px">
        <div class="vx-col lg:w-6/12">
          <label>Sorgu Parametreleri</label>
          <vs-textarea v-model="insertRequest.sorguParams" height="100px" />
        </div>
        <div class="vx-col lg:w-6/12">
          <label>Açıklama</label>
          <vs-textarea v-model="insertRequest.description" height="100px" />
        </div>
      </div>

      <div class="vx-row" style="margin-top: 100px">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="success" @click="newRecord()"
            >Ekle</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup fullscreen title="Görev Güncelle" :active.sync="updateJobPopup">
      <div class="vx-row w-full">
        <div class="vx-col lg:w-6/12">
          <label style="color: red">Görev Adı *Zorunlu Alan</label>
          <vs-input v-model="updateRequest.name" class="w-full" />
        </div>
        <div class="vx-col lg:w-6/12">
          <label style="color: red">Zaman Tipi *Zorunlu Alan</label>
          <vs-select
            autocomplete
            class="selectExample w-full"
            v-model="updateRequest.workType"
          >
            <vs-select-item
              :key="index"
              :value="item.id"
              :text="item.text"
              v-for="(item, index) in workTypes"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top: 15px">
        <div class="vx-col lg:w-6/12">
          <label style="color: red">İşlem Tipi *Zorunlu Alan</label>
          <vs-select
            autocomplete
            class="selectExample w-full"
            v-model="updateRequest.dutyType"
          >
            <vs-select-item
              :key="index"
              :value="item.id"
              :text="item.text"
              v-for="(item, index) in dutyTypes"
            />
          </vs-select>
        </div>
        <div class="vx-col lg:w-6/12">
          <label style="color: red">Özel İşlem Zaman Tipi *Zorunlu Alan</label>
          <vs-select
            autocomplete
            class="selectExample w-full"
            v-model="updateRequest.specialType"
          >
            <vs-select-item
              :key="index"
              :value="item.id"
              :text="item.text"
              v-for="(item, index) in specialTypes"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top: 15px">
        <div class="vx-col lg:w-4/12">
          <vs-input
            label="Sorgu Anahtarı"
            placeholder="Sorgu Anahtarı"
            v-model="updateRequest.sorguKey"
            class="w-full"
          />
        </div>
        <div class="vx-col lg:w-4/12">
          <vs-input
            label="Rapor Anahtarı"
            placeholder="Rapor Anahtarı"
            v-model="updateRequest.raporKey"
            class="w-full"
          />
        </div>
        <div class="vx-col lg:w-4/12">
          <vs-input
            label="Mail Grubu Adı"
            placeholder="Mail Grubu Adı"
            v-model="updateRequest.hedefMailGrup"
            class="w-full"
          />
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top: 15px">
        <div class="vx-col lg:w-4/12">
          <label style="color: red">Müşteriler *Zorunlu Alan</label>
          <vs-select
            autocomplete
            class="selectExample w-full"
            v-model="updateRequest.customerId"
          >
            <vs-select-item
              :key="index"
              :value="item.id"
              :text="item.caption"
              v-for="(item, index) in customers"
            />
          </vs-select>
        </div>
        <div class="vx-col lg:w-4/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Firmalar"
            v-model="updateRequest.companyId"
          >
            <vs-select-item
              :key="index"
              :value="item.id"
              :text="item.caption"
              v-for="(item, index) in companies"
            />
          </vs-select>
        </div>
        <div class="vx-col lg:w-4/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Kullanıcılar"
            v-model="updateRequest.userId"
          >
            <vs-select-item
              :key="index"
              :value="item.id"
              :text="item.email"
              v-for="(item, index) in users"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top: 15px">
        <div class="vx-col lg:w-6/12">
          <label style="color: red"
            >Özel işlem ve Zaman Parametreleri *Zorunlu Alan</label
          >
          <vs-textarea v-model="updateRequest.specialTypeWork" height="100px" />
        </div>
        <div class="vx-col lg:w-6/12">
          <label>Email Parametreleri</label>
          <vs-textarea v-model="updateRequest.emailParams" height="100px" />
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top: 15px">
        <div class="vx-col lg:w-6/12">
          <label>Sorgu Parametreleri</label>
          <vs-textarea v-model="updateRequest.sorguParams" height="100px" />
        </div>
        <div class="vx-col lg:w-6/12">
          <label>Açıklama</label>
          <vs-textarea v-model="updateRequest.description" height="100px" />
        </div>
      </div>

      <div class="vx-row" style="margin-top: 100px">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="success" @click="editRecord()"
            >Güncelle</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="deleteJobPopup"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Zamanlanmış Görevi Silmek İstediğinize Emin misiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="removeRecord()"
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxPager,
  DxFormItem,
  DxEditing,
  DxFilterRow,
  DxHeaderFilter,
  DxLookup,
} from "devextreme-vue/data-grid";

import "devextreme-vue/text-area";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import { createStore } from "devextreme-aspnet-data-nojquery";
import { baseURL } from "../../productionStatus";
import services from "../../adminServices";
import notify from "devextreme/ui/notify";
const apiUrl = baseURL + "ScheduledTask";
import axios from "axios";

export default {
  props: ["url", "comp"],
  components: {
    DxDataGrid,
    DxColumn,
    DxEditing,
    DxPaging,
    DxPager,
    DxFilterRow,
    DxFormItem,
    DxHeaderFilter,
    DxLookup,
    notify,
    DataSource,
    ArrayStore,
  },
  data() {
    return {
      apiUrl,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      workTypes: [
        { id: 0, text: "Saatlik" },
        { id: 1, text: "Günlük" },
        { id: 2, text: "Haftalık" },
        { id: 3, text: "Aylık" },
        { id: 4, text: "Özel" },
      ],
      dutyTypes: [
        { id: 0, text: "Sorgu Çek Kaydet" },
        { id: 1, text: "Sorgu Çek Gönder" },
        { id: 2, text: "Sorgu Varsa Mail Gönder" },
        { id: 3, text: "Rapor Çek Mail Gönder" },
        { id: 4, text: "Rapor Çek Kaydet" },
        { id: 5, text: "SuppNet Tedarikçi Entegrasyonu" },
        { id: 6, text: "SuppNet Sipariş Entegrasyonu" },
        { id: 7, text: "Api Çalıştırma" },
        { id: 10, text: "Makro Çalıştırma" },
        {
          id: 11,
          text: "Sorgu Calistir Data Varsa Mail Grubuna Bildirim Gönder",
        },
        { id: 12, text: "Sorgudan Sorgu Oluştur" },
        { id: 13, text: "Sorgu Json Özel Tabloya Kaydet" },
        { id: 14, text: "Yeni Yöntem Makro Çalıştır" },
        { id: 15, text: "Dosya Yolunu İndirme Linki Gönder" },
        {
          id: 16,
          text: "Sorgu Calistir Data Varsa Datadaki Maile Bildirim Gönder",
        },
        { id: 17, text: "Sorgu Calistir Makroya Gonder" },
        { id: 18, text: "İçerde Uygulama Çalıştır" },
        { id: 19, text: "Sorgu Çek Sonucunu Apiye Gonder" },
        { id: 20, text: "Sorgu Çalıştır" },
        { id: 21, text: "Logları Temizle Günlük" },
        { id: 22, text: "Sorgu Çalıştır Data Yoksa Uyarı Maili Gönder" },
        { id: 23, text: "Hareketler Log Temizle(Son 30 Hariç)" },
        { id: 24, text: "Lisans Süresi Bitiyor Maili Gönder" },
        { id: 25, text: "Lisans Süresi Uzat" }, 
      ],
      specialTypes: [
        { id: 0, text: "Tekrar Eden" },
        { id: 1, text: "Çalış Dur" },
        { id: 2, text: "Gecikmeli Çalış" },
      ],
      insertRequest: {
        name: "",
        workType: 0,
        dutyType: 0,
        specialType: 0,
        sorguKey: "",
        hedefMailGrup: "",
        raporKey: "",
        customerId: 0,
        companyId: 0,
        userId: 0,
        specialTypeWork: "",
        emailParams: "",
        sorguParams: "",
        description: "",
      },
      updateRequest: {
        id: 0,
        name: "",
        workType: 0,
        dutyType: 0,
        specialType: 0,
        sorguKey: "",
        hedefMailGrup: "",
        raporKey: "",
        customerId: 0,
        companyId: 0,
        userId: 0,
        specialTypeWork: "",
        emailParams: "",
        sorguParams: "",
        description: "",
      },
      selectedRow: "",
      addJobPopup: false,
      updateJobPopup: false,
      deleteJobPopup: false,
      customers: [],
      companies: [],
      users: [],
      pageSizes: [50, 100, 200, "all"],
    };
  },
  metaInfo() {
    return {
      title: "Zamanlanmış Görevler",
    };
  },
  methods: {
    async runJob(e) {
      this.selectedRow = e.data;

      let runRequest = {
        name: this.selectedRow.name,
        id: this.selectedRow.id,
      };
      var token = localStorage.getItem("UserToken");
      axios
        .post(
          "https://dev-api.d7ksuper.com/api/ScheduledTask/RunJobModel",
          runRequest,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        )
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "İşlem Başarılı",
              text: "Zamanlanmış Görev Çalıştırıldı..",
              color: "success",
              position: "top-center",
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hatalı İşlem",
            text: error.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async newJob() {
      this.addJobPopup = true;
      this.insertRequest.workType = null;
      this.insertRequest.dutyType = null;
      this.insertRequest.specialType = null;
      this.insertRequest.customerId = null;
      this.insertRequest.companyId = null;
      this.insertRequest.userId = null;
      this.insertRequest.name = "";
      this.insertRequest.sorguKey = "";
      this.insertRequest.hedefMailGrup = "";
      this.insertRequest.raporKey = "";
      this.insertRequest.specialTypeWork = "";
      this.insertRequest.emailParams = "";
      this.insertRequest.sorguParams = "";
      this.insertRequest.description = "";
    },
    async newRecord() {
      if (this.insertRequest.name == "") {
        this.$vs.notify({
          title: "Hata!",
          text: "Görev Adı Boş Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.insertRequest.workType == null) {
        this.$vs.notify({
          title: "Hata!",
          text: "Zaman Tipi Boş Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.insertRequest.dutyType == null) {
        this.$vs.notify({
          title: "Hata!",
          text: "İşlem Tipi Boş Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.insertRequest.specialType == null) {
        this.$vs.notify({
          title: "Hata!",
          text: "Özel İşlem Zaman Tipi Boş Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.insertRequest.customerId == 0 ||
        this.insertRequest.customerId == null
      ) {
        this.$vs.notify({
          title: "Hata!",
          text: "Müşteri Seçimi Boş Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.insertRequest.specialTypeWork == "") {
        this.$vs.notify({
          title: "Hata!",
          text: "Özel İşlem/Zaman Parametresi Boş Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      var satir = this.insertRequest;
      let newRecordRequest = {
        name: satir.name,
        workType: satir.workType,
        dutyType: satir.dutyType,
        specialType: satir.specialType,
        sorguKey: satir.sorguKey == "" ? " " : satir.sorguKey,
        hedefMailGrup: satir.hedefMailGrup == "" ? " " : satir.hedefMailGrup,
        raporKey: satir.raporKey == "" ? " " : satir.raporKey,
        customerId: satir.customerId,
        companyId: satir.companyId == null ? 0 : satir.companyId,
        userId: satir.userId == null ? 0 : satir.userId,
        specialTypeWork: satir.specialTypeWork,
        emailParams: satir.emailParams == "" ? " " : satir.emailParams,
        sorguParams: satir.sorguParams == "" ? " " : satir.sorguParams,
        description: satir.description == "" ? " " : satir.description,
      };
      this.$vs.loading();
      var token = localStorage.getItem("UserToken");
      axios
        .post(
          "https://dev-api.d7ksuper.com/api/ScheduledTask/InsertScheduledTaskModel",
          newRecordRequest,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        )
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "İşlem Başarılı",
              text: "Zamanlanmış Görev Tanımlandı",
              color: "success",
              position: "top-center",
            });
            this.addJobPopup = false;
            this.getRecord();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hatalı İşlem",
            text: error.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async editJob(e) {
      this.updateJobPopup = true;
      this.selectedRow = e.data;

      this.updateRequest.name = this.selectedRow.name;
      this.updateRequest.workType = this.selectedRow.workType;
      this.updateRequest.dutyType = this.selectedRow.dutyType;
      this.updateRequest.specialType = this.selectedRow.specialType;
      this.updateRequest.sorguKey = this.selectedRow.sorguKey;
      this.updateRequest.hedefMailGrup = this.selectedRow.hedefMailGrup;
      this.updateRequest.raporKey = this.selectedRow.raporKey;
      this.updateRequest.customerId = this.selectedRow.customerId;
      this.updateRequest.companyId = this.selectedRow.companyId;
      this.updateRequest.userId = this.selectedRow.userId;
      this.updateRequest.specialTypeWork = this.selectedRow.specialTypeWork;
      this.updateRequest.emailParams = this.selectedRow.emailParams;
      this.updateRequest.sorguParams = this.selectedRow.sorguParams;
      this.updateRequest.description = this.selectedRow.description;
    },
    async editRecord() {
      if (this.updateRequest.name == "") {
        this.$vs.notify({
          title: "Hata!",
          text: "Görev Adı Boş Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.updateRequest.workType == null) {
        this.$vs.notify({
          title: "Hata!",
          text: "Zaman Tipi Boş Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.updateRequest.dutyType == null) {
        this.$vs.notify({
          title: "Hata!",
          text: "İşlem Tipi Boş Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.updateRequest.specialType == null) {
        this.$vs.notify({
          title: "Hata!",
          text: "Özel İşlem Zaman Tipi Boş Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.updateRequest.customerId == 0 ||
        this.updateRequest.customerId == null
      ) {
        this.$vs.notify({
          title: "Hata!",
          text: "Müşteri Seçimi Boş Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.updateRequest.specialTypeWork == "") {
        this.$vs.notify({
          title: "Hata!",
          text: "Özel İşlem/Zaman Parametresi Boş Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      let updateRecordRequest = {
        id: this.selectedRow.id,
        name: this.updateRequest.name,
        workType: this.updateRequest.workType,
        dutyType: this.updateRequest.dutyType,
        specialType: this.updateRequest.specialType,
        sorguKey:
          this.updateRequest.sorguKey == "" ? " " : this.updateRequest.sorguKey,
        hedefMailGrup:
          this.updateRequest.hedefMailGrup == ""
            ? " "
            : this.updateRequest.hedefMailGrup,
        raporKey:
          this.updateRequest.raporKey == "" ? " " : this.updateRequest.raporKey,
        customerId: this.updateRequest.customerId,
        companyId:
          this.updateRequest.companyId == null
            ? 0
            : this.updateRequest.companyId,
        userId:
          this.updateRequest.userId == null ? 0 : this.updateRequest.userId,
        specialTypeWork: this.updateRequest.specialTypeWork,
        emailParams:
          this.updateRequest.emailParams == ""
            ? " "
            : this.updateRequest.emailParams,
        sorguParams:
          this.updateRequest.sorguParams == ""
            ? " "
            : this.updateRequest.sorguParams,
        description:
          this.updateRequest.description == ""
            ? " "
            : this.updateRequest.description,
      };
      this.$vs.loading();
      var token = localStorage.getItem("UserToken");
      axios
        .post(
          "https://dev-api.d7ksuper.com/api/ScheduledTask/UpdateScheduledTaskModel",
          updateRecordRequest,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        )
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "İşlem Başarılı",
              text: "Zamanlanmış Görev Tanımlandı",
              color: "success",
              position: "top-center",
            });
            this.updateJobPopup = false;
            this.getRecord();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hatalı İşlem",
            text: error.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async getRecord() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      var token = localStorage.getItem("UserToken");
      axios
        .get(
          "https://dev-api.d7ksuper.com/api/ScheduledTask/ScheduledTasks?skip=0&take=1000",

          {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        )
        .then((response) => {
          var satirlar = response.data.data;

          satirlar.forEach((or) => {
            this.dataSource
              .store()
              .insert(or)
              .then(() => this.dataSource.reload());
          });
          this.$vs.loading.close();
        })
        .catch((error) => {
          //  console.log(error);
          this.$vs.loading.close();
        });
    },
    async deleteJob(e) {
      this.deleteJobPopup = true;
      this.selectedRow = e.data;
    },
    async removeRecord() {
      this.$vs.loading();
      var token = localStorage.getItem("UserToken");
      axios
        .delete(
          "https://dev-api.d7ksuper.com/api/ScheduledTask/DeleteScheduledTaskModel?id=" +
            this.selectedRow.id,

          {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        )
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "İşlem Başarılı",
              text: "Zamanlanmış Görev Tanımlandı",
              color: "success",
              position: "top-center",
            });
            this.deleteJobPopup = false;
            this.getRecord();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hatalı İşlem",
            text: error.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async copyRecord(e) {
      var satir = e.data;
      this.insertRequest.workType = satir.workType;
      this.insertRequest.dutyType = satir.dutyType;
      this.insertRequest.specialType = satir.specialType;
      this.insertRequest.customerId = satir.customerId;
      this.insertRequest.companyId = satir.companyId;
      this.insertRequest.userId = satir.userId;
      this.insertRequest.name = "";
      this.insertRequest.sorguKey = satir.sorguKey;
      this.insertRequest.hedefMailGrup = satir.hedefMailGrup;
      this.insertRequest.raporKey = satir.raporKey;
      this.insertRequest.specialTypeWork = satir.specialTypeWork;
      this.insertRequest.emailParams = satir.emailParams;
      this.insertRequest.sorguParams = satir.sorguParams;
      this.insertRequest.description = satir.description;

      this.addJobPopup = true;
    },
    closePopup() {
      this.deleteJobPopup = false;
    },
  },
  async created() {
    this.customers = await services.get("Customer/GetCustomers", this);
    this.companies = await services.get("Company/GetCompany", this);
    this.users = await services.get("User/GetUsers", this);
    this.getRecord();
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
        $this.$vs.loading.close();
        return;
    }
    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
