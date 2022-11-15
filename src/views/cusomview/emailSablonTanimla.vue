<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-8/12">
        <vs-button
          style="margin-bottom: 5px"
          color="danger"
          type="filled"
          icon-pack="feather"
          icon="icon-plus"
          @click="templatePopup"
          >Yeni Template Ekle</vs-button
        >
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          style="margin-bottom: 5px; float: right; width: 220px"
          color="warning"
          type="filled"
          icon-pack="feather"
          icon="icon-plus"
          @click="yeniMetinliSablon"
          >Metinli Şablon Ekle</vs-button
        >
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          style="margin-bottom: 5px; float: right; width: 220px"
          color="success"
          type="filled"
          icon-pack="feather"
          icon="icon-plus"
          @click="yeniSablonPopup"
          >Yeni Şablon Ekle</vs-button
        >
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :remote-operations="false"
          :allow-column-resizing="true"
          :allow-column-reordering="true"
          column-resizing-mode="widget"
          :row-alternation-enabled="true"
          :column-min-width="50"
          :show-borders="true"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="popup"
          >
          </DxEditing>
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
          <DxHeaderFilter :visible="true" />

          <DxColumn data-field="baslik" caption="Başlık" />
          <DxColumn data-field="konu" caption="Konu" />
          <DxColumn
            data-field="createDate"
            caption="Oluşturma Tarihi"
            dataType="datetime"
          />

          <DxColumn
            data-field="htmltext"
            caption="Şablon HTML"
            align="center"
          />
          <DxColumn
            :width="120"
            cellTemplate="activite"
            caption="Aktivite Durumu"
          ></DxColumn>
          <template #activite="{ data }">
            <div class="flex flex-wrap">
              <vx-tooltip
                text="Aktivite Var"
                v-if="data.data.activite === true"
              >
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="success"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-activity"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="Aktivite Yok" v-else>
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="dark"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-activity"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
          <DxColumn data-field="reftexT01" caption="DAC" align="center" />
          <DxColumn data-field="reftexT02" caption="Türü" align="center" />

          <DxColumn
            data-field="desc"
            caption=" Aktivite Açıklaması"
            align="center"
          />

          <DxColumnFixing :enabled="true" />
          <DxColumn
            caption="İşlem"
            :fixed="true"
            fixedPosition="right"
            cell-template="settingTemplate"
            :width="120"
          />
          <DxColumnFixing :enabled="true" />

          <template #settingTemplate="{ data }">
            <div class="flex flex-wrap">
              <vx-tooltip text="Düzenle">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="warning"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-edit"
                  @click="editSablon(data.data)"
                ></vs-button>
              </vx-tooltip>

              <vx-tooltip text="Şablon Sil">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="danger"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                  @click="
                    () => {
                      popupDelete = true;
                      selectedSablon = data.data;
                    }
                  "
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>

          <DxGroupPanel :visible="true" />
          <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxPager
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
          />
          <DxPaging :page-size="100" />
        </DxDataGrid>
      </div>
    </div>
    <grup-popup
      style="z-index: 999 !important"
      class="holamundo"
      :title="aktifPopupBaslik"
      :tabloAdi="aktifPopupTablo"
      :kosul="aktifPopupEvrakNo"
      :veriler="aktifPopupVeriler"
      :active.sync="aktifPopupAc"
      @veridegisimiemit="veridegisimi"
    />
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupDelete"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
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
    <vs-popup
      fullscreen
      class="holamundo"
      title="Yeni Şablon Ekle"
      :active.sync="addSablonPopup"
      style="z-index: 99 !important"
    >
      <div class="vx-row w-full">
        <div class="vx-col lg:w-6/12">
          <vs-input
            label="Şablon Açıklaması"
            placeholder="Şablon Açıklaması"
            icon-no-border
            v-model="sablonRequest.baslik"
            class="w-full"
            icon="icon icon-mail"
            icon-pack="feather"
          />
        </div>
        <div class="vx-col lg:w-6/12">
          <vs-input
            label="Email Konusu"
            placeholder="Email Konusu"
            v-model="sablonRequest.konu"
            icon-no-border
            class="w-full"
            icon="icon icon-mail"
            icon-pack="feather"
          />
        </div>
      </div>
      <div
        class="vx-row options w-full"
        style="margin-left: 20px; padding: 20px; width: 95% !important"
      >
        <div class="vx-col w-full lg:w-2/12">
          <vs-checkbox
            label="Aktivite Olacak"
            v-model="sablonRequest.activite"
            style="width: 100% !important; margin-top: 10px"
            >Aktivite Olacak mı ?</vs-checkbox
          >
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <label v-if="sablonRequest.activite == true">DAC</label>
          <vx-input-group
            class="mb-base"
            prependClasses="border border-solid border-grey border-r-0"
            v-if="sablonRequest.activite == true"
          >
            <template slot="prepend">
              <div class="prepend-text">
                <a
                  href="#"
                  @click="popupAc('DAC', 'GECOUST', 'DAC', dacs)"
                  class="flex items-center text-sm"
                >
                  <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                </a>
              </div>
            </template>
            <vs-select
              autocomplete
              class="selectExample"
              v-model="sablonRequest.reftexT01"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + '-' + item.AD"
                v-for="(item, index) in dacs"
              />
            </vs-select>
          </vx-input-group>
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <label v-if="sablonRequest.activite == true">Türü</label>
          <vx-input-group
            class="mb-base"
            prependClasses="border border-solid border-grey border-r-0"
            v-if="sablonRequest.activite == true"
          >
            <template slot="prepend">
              <div class="prepend-text">
                <a
                  href="#"
                  @click="popupAc('Türü', 'GECOUST', 'AKTVTIPI', types)"
                  class="flex items-center text-sm"
                >
                  <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                </a>
              </div>
            </template>
            <vs-select
              autocomplete
              class="selectExample"
              v-model="sablonRequest.reftexT02"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD"
                v-for="(item, index) in types"
              />
            </vs-select>
          </vx-input-group>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-textarea
            v-model="sablonRequest.desc"
            label="Aktivite Açıklaması"
            height="100px"
          />
        </div>
      </div>
      <vs-divider />
      <div class="vx-row" margin-top="2%">
        <div class="vx-col w-full lg:w-6/12">
          <label>HTML Template</label>
          <AceEditor
            style="margin-left: 10px; margin-top: 1%; font-size: 15px"
            v-model="sablonRequest.htmltext"
            height="450px"
            width="98%"
            lang="html"
            :theme="themeSelect"
            :options="{
              tabSize: 4,
              showPrintMargin: false,
            }"
          />
        </div>
        <div
          class="vx-col w-full lg:w-6/12"
          style="
            background-color: #ebebeb;
            height: 450px !important;
            overflow: scroll;
            margin-top: 1%;
          "
        >
          <div v-html="sablonRequest.htmltext" style="margin-top: 1%"></div>
        </div>
      </div>

      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-button
            style="width: 100%; margin-top: 10px"
            color="success"
            type="border"
            @click="yeniSablonEkle()"
            >Ekle</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      fullscreen
      class="holamundo"
      title="Yeni Şablon Ekle"
      :active.sync="editSablonPopup"
      style="z-index: 99 !important"
    >
      <div class="vx-row w-full">
        <div class="vx-col lg:w-6/12">
          <vs-input
            label="Şablon Açıklaması"
            placeholder="Şablon Açıklaması"
            icon-no-border
            v-model="editRequest.baslik"
            class="w-full"
            icon="icon icon-mail"
            icon-pack="feather"
          />
        </div>
        <div class="vx-col lg:w-6/12">
          <vs-input
            label="Email Konusu"
            placeholder="Email Konusu"
            v-model="editRequest.konu"
            icon-no-border
            class="w-full"
            icon="icon icon-mail"
            icon-pack="feather"
          />
        </div>
      </div>
      <div
        class="vx-row options w-full"
        style="margin-left: 20px; padding: 20px; width: 95% !important"
      >
        <div class="vx-col w-full lg:w-2/12">
          <vs-checkbox
            label="Aktivite Olacak"
            v-model="editRequest.activite"
            style="width: 100% !important; margin-top: 10px"
            >Aktivite Olacak mı ?</vs-checkbox
          >
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <label v-if="editRequest.activite == true">DAC</label>
          <vx-input-group
            class="mb-base"
            prependClasses="border border-solid border-grey border-r-0"
            v-if="editRequest.activite == true"
          >
            <template slot="prepend">
              <div class="prepend-text">
                <a
                  href="#"
                  @click="popupAc('DAC', 'GECOUST', 'DAC', dacs)"
                  class="flex items-center text-sm"
                >
                  <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                </a>
              </div>
            </template>
            <vs-select
              autocomplete
              class="selectExample"
              v-model="editRequest.reftexT01"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + '-' + item.AD"
                v-for="(item, index) in dacs"
              />
            </vs-select>
          </vx-input-group>
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <label v-if="editRequest.activite == true">Türü</label>
          <vx-input-group
            class="mb-base"
            prependClasses="border border-solid border-grey border-r-0"
            v-if="editRequest.activite == true"
          >
            <template slot="prepend">
              <div class="prepend-text">
                <a
                  href="#"
                  @click="popupAc('Türü', 'GECOUST', 'AKTVTIPI', types)"
                  class="flex items-center text-sm"
                >
                  <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                </a>
              </div>
            </template>
            <vs-select
              autocomplete
              class="selectExample"
              v-model="editRequest.reftexT02"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD"
                v-for="(item, index) in types"
              />
            </vs-select>
          </vx-input-group>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-textarea
            v-model="editRequest.desc"
            label="Aktivite Açıklaması"
            height="100px"
          />
        </div>
      </div>
      <vs-divider />
      <div class="vx-row" margin-top="2%">
        <div class="vx-col w-full lg:w-6/12">
          <label>HTML Template</label>
          <AceEditor
            style="margin-left: 10px; margin-top: 1%; font-size: 15px"
            v-model="editRequest.htmltext"
            height="350px"
            width="98%"
            lang="html"
            :theme="themeSelect"
            :options="{
              tabSize: 4,
              showPrintMargin: false,
            }"
          />
        </div>
        <div
          class="vx-col w-full lg:w-6/12"
          style="
            background-color: #ebebeb;
            height: 450px !important;
            overflow: scroll;
            margin-top: 1%;
          "
        >
          <div v-html="editRequest.htmltext" style="margin-top: 1%"></div>
        </div>
      </div>

      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-button
            style="width: 100%; margin-top: 10px"
            color="success"
            type="border"
            @click="editSablonUpdate()"
            >Güncelle</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <!-- Mail Template Popup -->
    <vs-popup
      fullscreen
      class="holamundo"
      title="Yeni Template Ekle"
      :active.sync="yeniTemplatePopup"
      style="z-index: 99 !important"
    >
      <vs-tabs alignment="fixed">
        <vs-tab label="Template Ekleme" style="height: 700px">
          <div class="vx-row w-full">
            <div class="vx-col lg:w-6/12">
              <vs-input
                label="Template Adı"
                placeholder="Template Adı"
                icon-no-border
                v-model="templateRequest.baslik"
                class="w-full"
                icon="icon icon-mail"
                icon-pack="feather"
              />
            </div>
            <div class="vx-col lg:w-6/12">
              <img
                src="https://link.d7ksuper.com/logo/ornek.png"
                alt="Trulli"
              />
            </div>
          </div>
          <vs-divider />
          <div class="vx-row" margin-top="2%">
            <div class="vx-col w-full lg:w-6/12">
              <label>HTML Template</label>
              <AceEditor
                style="margin-left: 10px; margin-top: 1%; font-size: 15px"
                v-model="templateRequest.template"
                height="450px"
                width="98%"
                lang="html"
                :theme="themeSelect"
                :options="{
                  tabSize: 4,
                  showPrintMargin: false,
                }"
              />
            </div>
            <div
              class="vx-col w-full lg:w-6/12"
              style="
                background-color: #ebebeb;
                height: 450px !important;
                overflow: scroll;
                margin-top: 1%;
              "
            >
              <div
                v-html="templateRequest.template"
                style="margin-top: 1%"
              ></div>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <vs-button
                style="width: 100%; margin-top: 10px"
                color="success"
                type="border"
                @click="templateKaydet()"
                >KAYDET</vs-button
              >
            </div>
          </div>
        </vs-tab>
        <vs-tab label="Template Görüntüleme" style="height: 700px">
          <div class="vx-row w-full">
            <div class="vx-col w-full lg:w-6/12">
              <vs-select
                autocomplete
                class="selectExample"
                v-model="seciliTemplate"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item.reftexT03"
                  :text="item.reftexT02"
                  v-for="(item, index) in templates"
                />
              </vs-select>
            </div>
            <div
              class="vx-col w-full lg:w-6/12"
              style="
                background-color: #ebebeb;
                height: 450px !important;
                overflow: scroll;
                margin-top: 1%;
              "
            >
              <div v-html="seciliTemplate" style="margin-top: 1%"></div>
            </div>
          </div>
        </vs-tab>
      </vs-tabs>
    </vs-popup>
    <!-- Metinli Sablon Popup -->
    <vs-popup
      fullscreen
      class="holamundo"
      title="Metinli Şablon Ekle"
      :active.sync="addMetinliSablonPopup"
      style="z-index: 99 !important"
    >
      <div class="vx-row w-full">
        <div class="vx-col lg:w-6/12">
          <vs-input
            label="Şablon Açıklaması"
            placeholder="Şablon Açıklaması"
            icon-no-border
            v-model="metinsablonRequest.baslik"
            class="w-full"
            icon="icon icon-mail"
            icon-pack="feather"
          />
        </div>
        <div class="vx-col lg:w-6/12">
          <vs-input
            label="Email Konusu"
            placeholder="Email Konusu"
            v-model="metinsablonRequest.konu"
            icon-no-border
            class="w-full"
            icon="icon icon-mail"
            icon-pack="feather"
          />
        </div>
      </div>
      <div
        class="vx-row options w-full"
        style="margin-left: 20px; padding: 20px; width: 95% !important"
      >
        <div class="vx-col w-full lg:w-2/12">
          <vs-checkbox
            label="Aktivite Olacak"
            v-model="metinsablonRequest.activite"
            style="width: 100% !important; margin-top: 10px"
            >Aktivite Olacak mı ?</vs-checkbox
          >
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <label v-if="metinsablonRequest.activite == true">DAC</label>
          <vx-input-group
            class="mb-base"
            prependClasses="border border-solid border-grey border-r-0"
            v-if="metinsablonRequest.activite == true"
          >
            <template slot="prepend">
              <div class="prepend-text">
                <a
                  href="#"
                  @click="popupAc('DAC', 'GECOUST', 'DAC', dacs)"
                  class="flex items-center text-sm"
                >
                  <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                </a>
              </div>
            </template>
            <vs-select
              autocomplete
              class="selectExample"
              v-model="metinsablonRequest.reftexT01"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + '-' + item.AD"
                v-for="(item, index) in dacs"
              />
            </vs-select>
          </vx-input-group>
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <label v-if="metinsablonRequest.activite == true">Türü</label>
          <vx-input-group
            class="mb-base"
            prependClasses="border border-solid border-grey border-r-0"
            v-if="metinsablonRequest.activite == true"
          >
            <template slot="prepend">
              <div class="prepend-text">
                <a
                  href="#"
                  @click="popupAc('Türü', 'GECOUST', 'AKTVTIPI', types)"
                  class="flex items-center text-sm"
                >
                  <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                </a>
              </div>
            </template>
            <vs-select
              autocomplete
              class="selectExample"
              v-model="metinsablonRequest.reftexT02"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD"
                v-for="(item, index) in types"
              />
            </vs-select>
          </vx-input-group>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-textarea
            v-model="metinsablonRequest.desc"
            label="Aktivite Açıklaması"
            height="50px"
          />
        </div>
      </div>
      <vs-divider />
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-6/12">
              <label>Template Seçin</label>
              <vs-select
                autocomplete
                class="selectExample"
                v-model="templateDoldur.htmltext"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item.reftexT03"
                  :text="item.reftexT02"
                  v-for="(item, index) in templates"
                />
              </vs-select>
            </div>
          </div>
          <div
            class="vx-row"
            style="margin-top: 10px"
            v-if="templateDoldur.htmltext.length > 0"
          >
            <div class="vx-col w-full lg:w-10/12">
              <vs-input
                label="Mail Giriş Cümlesi"
                placeholder="Mail Giriş Cümlesi"
                icon-no-border
                v-model="templateDoldur.starttext"
                class="w-full"
                icon="icon icon-mail"
                icon-pack="feather"
              />
            </div>
          </div>
          <div
            class="vx-row"
            style="margin-top: 10px"
            v-if="templateDoldur.htmltext.length > 0"
          >
            <div class="vx-col w-full lg:w-10/12">
              <label>Mail Metni</label>
              <vs-textarea
                v-model="templateDoldur.textarea"
                label="Aktivite Açıklaması"
                height="75px"
              />
            </div>
          </div>
          <div class="vx-row" v-if="templateDoldur.htmltext.length > 0">
            <div class="vx-col w-full lg:w-10/12">
              <vs-input
                label="Resim Url"
                placeholder="Resim Url"
                icon-no-border
                v-model="templateDoldur.url"
                class="w-full"
                icon="icon icon-mail"
                icon-pack="feather"
              />
            </div>
          </div>
          <div class="vx-row" v-if="templateDoldur.htmltext.length > 0">
            <div class="vx-col w-full lg:w-5/12">
              <vs-input
                label="Ad ve Soyadınız"
                placeholder="Ad ve Soyadınız"
                icon-no-border
                v-model="templateDoldur.fullname"
                class="w-full"
                icon="icon icon-mail"
                icon-pack="feather"
              />
            </div>
            <div class="vx-col w-full lg:w-5/12">
              <vs-input
                label="Ünvanınız"
                placeholder="Ünvanınız"
                icon-no-border
                v-model="templateDoldur.title"
                class="w-full"
                icon="icon icon-mail"
                icon-pack="feather"
              />
            </div>
          </div>

          <div class="vx-row" v-if="templateDoldur.htmltext.length > 0">
            <div class="vx-col w-full lg:w-5/12">
              <vs-input
                label="Telefonunuz"
                placeholder="Telefonunuz"
                icon-no-border
                v-model="templateDoldur.phone"
                class="w-full"
                icon="icon icon-mail"
                icon-pack="feather"
              />
            </div>
            <div class="vx-col w-full lg:w-5/12">
              <vs-input
                label="Eposta Adresiniz"
                placeholder="Eposta Adresiniz"
                icon-no-border
                v-model="templateDoldur.email"
                class="w-full"
                icon="icon icon-mail"
                icon-pack="feather"
              />
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-row">
            <div
              class="vx-col w-full"
              style="
                background-color: #ebebeb;
                height: 450px !important;
                overflow: scroll;
                margin-top: 1%;
              "
            >
              <div
                v-html="templateDoldur.orjhtmltext"
                style="margin-top: 1%"
              ></div>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <vs-button
                style="width: 100%; margin-top: 10px"
                color="success"
                type="border"
                @click="yeniMetinliSablonEkle()"
                >Ekle</vs-button
              >
            </div>
          </div>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxSelection,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxLoadPanel,
  DxMasterDetail,
  DxColumnFixing,
  DxStateStoring,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxEditing,
  DxPopup,
  DxLookup,
  DxForm,
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxScrolling,
  DxRequiredRule,
  DxEmailRule,
  DxPatternRule,
  DxAsyncRule,
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import AceEditor from "vue2-ace-editor";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import "brace/mode/html";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import "brace/theme/xcode";
import "brace/theme/monokai";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.

export default {
  props: ["url", "comp"],
  components: {
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    DxCheckBox,
    DxScrollView,
    DxButton,
    DxDataGrid,
    VueContext,
    GrupPopup,
    DxColumn,
    DxExport,
    DxSelection,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxItem,
    DxScrolling,
    DxGroupPanel,
    DxEditing,
    DxPopup,
    DxLookup,
    DxForm,
    DxGrouping,
    DxFilterRow,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DataSource,
    ArrayStore,
    AceEditor,
    notify,
  },
  data() {
    return {
      selectedSablon: [],
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "keyId",
        }),
      }),

      popupDelete: false,
      addSablonPopup: false,
      editSablonPopup: false,
      themeSelect: "monokai",
      //Clear
      sablonRequest: {
        baslik: "",
        konu: "",
        htmltext: "",
        activite: false,
        desc: "",
        reftexT01: "",
        reftexT02: "",
      },
      editRequest: {
        id: "",
        baslik: "",
        konu: "",
        htmltext: "",
        activite: "",
        desc: "",
        reftexT01: "",
        reftexT02: "",
      },
      aktifPopupAc: false,
      dacs: null,
      types: null,
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false,
      // Metinli Sablon Ekle
      addMetinliSablonPopup: false,
      metinsablonRequest: {
        baslik: "",
        konu: "",
        htmltext: "",
        activite: false,
        desc: "",
        reftexT01: "",
        reftexT02: "",
      },
      templateDoldur: {
        starttext: "",
        textarea: "",
        url: "",
        fullname: "",
        title: "",
        phone: "",
        email: "",
        htmltext: "",
        orjhtmltext: "",
      },

      // Buradan sonra template ekleme
      role: "MAILTEMPLATELERI",
      templates: [],
      yeniTemplatePopup: false,
      seciliTemplate: "",
      templateRequest: {
        baslik: "",
        template: "",
      },
    };
  },

  async created() {
    await this.InitData();
    this.getDacs();
    this.getTypes();
    this.templateGetir();
    //await this.SelectRole();
  },
  watch: {
    "templateDoldur.starttext"() {
      this.replaceMethodstart();
    },
    "templateDoldur.textarea"() {
      this.replaceMethodstart();
    },
    "templateDoldur.url"() {
      this.replaceMethodstart();
    },
    "templateDoldur.fullname"() {
      this.replaceMethodstart();
    },
    "templateDoldur.title"() {
      this.replaceMethodstart();
    },
    "templateDoldur.phone"() {
      this.replaceMethodstart();
    },
    "templateDoldur.email"() {
      this.replaceMethodstart();
    },
    "templateDoldur.htmltext"() {
      this.templateDoldur.orjhtmltext = this.templateDoldur.htmltext;
    },
  },

  methods: {
    async replaceMethodstart() {
      this.templateDoldur.orjhtmltext = this.templateDoldur.htmltext
        .replaceAll(
          "{{STARTTEXT}}",
          this.templateDoldur.starttext !== ""
            ? this.templateDoldur.starttext
            : "{{STARTTEXT}}"
        )
        .replaceAll(
          "{{TEXTAREA}}",
          this.templateDoldur.textarea !== ""
            ? this.templateDoldur.textarea
            : "{{TEXTAREA}}"
        )
        .replaceAll(
          "{{URL}}",
          this.templateDoldur.url !== "" ? this.templateDoldur.url : "{{URL}}"
        )
        .replaceAll(
          "{{FULLNAME}}",
          this.templateDoldur.fullname !== ""
            ? this.templateDoldur.fullname
            : "{{FULLNAME}}"
        )
        .replaceAll(
          "{{TITLE}}",
          this.templateDoldur.title !== ""
            ? this.templateDoldur.title
            : "{{TITLE}}"
        )
        .replaceAll(
          "{{PHONE}}",
          this.templateDoldur.phone !== ""
            ? this.templateDoldur.phone
            : "{{PHONE}}"
        )
        .replaceAll(
          "{{EMAIL}}",
          this.templateDoldur.email !== ""
            ? this.templateDoldur.email
            : "{{EMAIL}}"
        );
    },

    async templatePopup() {
      this.yeniTemplatePopup = true;
    },
    async templateGetir() {
      this.$vs.loading();
      try {
        // var response = await this.$http.get("GenelAmacli/GetAll");

        var response = await this.$http.get(
          "GenelAmacli/GetByRef01?ref01=" + this.role
        );
        if (response.status == 200) {
          this.templates = response.data;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center",
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }
    },
    async templateKaydet() {
      this.$vs.loading();

      let templateRequest = {
        REFTEXT01: this.role,
        REFTEXT02: this.templateRequest.baslik,
        REFTEXT03: this.templateRequest.template,
        REFTEXT04: "",
        REFTEXT05: "",
        REFTEXT06: "",
        REFTEXT07: "",
        REFTEXT08: "",
        REFTEXT09: "",
        REFTEXT10: "",
      };

      this.$http
        .post("GenelAmacli/Create", templateRequest)
        .then((response) => {
          this.templateGetir();
          this.$vs.notify({
            title: "Başarılı",
            text: "Kayıt başarılı.",
            color: "success",
            position: "top-center",
          });
          this.templateRequest.baslik = "";
          this.templateRequest.template = "";
          this.yeniTemplatePopup = false;
          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },
    // Template Kısmı Üsttaraf

    async yeniMetinliSablon() {
      this.addMetinliSablonPopup = true;
    },
    async yeniMetinliSablonEkle() {
      this.metinsablonRequest.htmltext = this.templateDoldur.orjhtmltext;
      if (
        this.metinsablonRequest.baslik == null ||
        this.metinsablonRequest.baslik == ""
      ) {
        notify("Başlık Boş Olamaz", "error", 1000);
        return;
      }
      if (
        this.metinsablonRequest.htmltext == null ||
        this.metinsablonRequest.htmltext == ""
      ) {
        notify("HTML Template Boş Olamaz", "error", 1000);
        return;
      }
      if (
        this.metinsablonRequest.konu == null ||
        this.metinsablonRequest.konu == ""
      ) {
        notify("Konu Boş Olamaz", "error", 1000);
        return;
      }
      if (this.metinsablonRequest.activite == false) {
        this.metinsablonRequest.reftexT01 = "";
        this.metinsablonRequest.reftexT02 = "";
      } else {
        if (
          this.metinsablonRequest.reftexT02 == null ||
          this.metinsablonRequest.reftexT02 == ""
        ) {
          notify("Aktivite Türünü Seçiniz", "error", 1000);
          return;
        }
        if (
          this.metinsablonRequest.reftexT01 == null ||
          this.metinsablonRequest.reftexT01 == ""
        ) {
          notify("Aktivite DAC Bilgisi Seçiniz", "error", 1000);
          return;
        }
      }

      console.log(this.metinsablonRequest);

      this.$vs.loading();
      this.$http
        .post("EmailActivite/Create", this.metinsablonRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Şablon Kaydı başarılı.",
            color: "success",
            position: "top-center",
          });
          this.addMetinliSablonPopup = false;

          this.dataSource.store().insert(this.metinsablonRequest);
          this.InitData();

          this.dataSource.reload();
          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },
    // Metinli Sablon Ekle Üsttaraf
    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler));
      this.aktifPopupAc = true;
    },
    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      //grup popupdan sana gelen cevap
      if (basariDurumu == true) {
        if (kosulu == "|AD") {
          this.dacs = verileri;
        } else if (kosulu == "KOD") {
          this.types = verileri;
        }
      }
    },
    yeniSablonPopup() {
      this.addSablonPopup = true;
    },
    closePopup() {
      this.popupDelete = false;
    },
    async InitData() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      try {
        var response = await this.$http.get("EmailActivite/GetAll");
        if (response.status == 200) {
          var degerT = response.data;

          degerT.forEach((or) => {
            this.dataSource
              .store()
              .insert(or)
              .then(() => {
                this.dataSource.reload();
              });
          });
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center",
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }
    },
    async removeRecord() {
      this.$vs.loading();
      this.$http
        .delete("EmailActivite/Delete?id=" + this.selectedSablon.id)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Şablon Başarıyla silindi.",
            color: "success",
            position: "top-center",
          });
          this.popupDelete = false;
          this.dataSource.store()._array.forEach((keyId) => {
            this.dataSource.store().remove(this.selectedSablon.keyId);
          });
          this.InitData();
          this.dataSource.reload();
          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
      this.$vs.loading.close();
    },

    async yeniSablonEkle() {
      if (
        this.sablonRequest.baslik == null ||
        this.sablonRequest.baslik == ""
      ) {
        notify("Başlık Boş Olamaz", "error", 1000);
        return;
      }
      if (
        this.sablonRequest.htmltext == null ||
        this.sablonRequest.htmltext == ""
      ) {
        notify("HTML Template Boş Olamaz", "error", 1000);
        return;
      }
      if (this.sablonRequest.konu == null || this.sablonRequest.konu == "") {
        notify("Konu Boş Olamaz", "error", 1000);
        return;
      }
      if (this.sablonRequest.activite == false) {
        this.sablonRequest.reftexT01 = "";
        this.sablonRequest.reftexT02 = "";
      } else {
        if (
          this.sablonRequest.reftexT02 == null ||
          this.sablonRequest.reftexT02 == ""
        ) {
          notify("Aktivite Türünü Seçiniz", "error", 1000);
          return;
        }
        if (
          this.sablonRequest.reftexT01 == null ||
          this.sablonRequest.reftexT01 == ""
        ) {
          notify("Aktivite DAC Bilgisi Seçiniz", "error", 1000);
          return;
        }
      }

      //console.log(this.sablonRequest);
      this.$vs.loading();
      this.$http
        .post("EmailActivite/Create", this.sablonRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Şablon Kaydı başarılı.",
            color: "success",
            position: "top-center",
          });
          this.addSablonPopup = false;

          this.dataSource.store().insert(this.sablonRequest);
          this.InitData();

          this.dataSource.reload();
          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },

    async editSablon(data) {
      //console.log(data);
      if (data.id == null || data.id.id == "") {
        this.InitData();
        return;
      }
      this.editRequest.id = data.id;
      this.editRequest.baslik = data.baslik;
      this.editRequest.konu = data.konu;
      this.editRequest.htmltext = data.htmltext;
      this.editRequest.activite = data.activite;
      this.editRequest.desc = data.desc;
      this.editRequest.reftexT01 = data.reftexT01;
      this.editRequest.reftexT02 = data.reftexT02;
      this.editSablonPopup = true;
    },
    async editSablonUpdate() {
      if (
        this.editRequest.htmltext == null ||
        this.editRequest.htmltext == ""
      ) {
        notify("HTML Template Boş Olamaz", "error", 1000);
        return;
      }
      if (this.editRequest.baslik == null || this.editRequest.baslik == "") {
        notify("Başlık Boş Olamaz", "error", 1000);
        return;
      }
      if (this.editRequest.konu == null || this.editRequest.konu == "") {
        notify("Konu Boş Olamaz", "error", 1000);
        return;
      }
      if (this.editRequest.activite == false) {
        this.editRequest.reftexT01 = "";
        this.editRequest.reftexT02 = "";
      } else {
        if (
          this.editRequest.reftexT02 == null ||
          this.editRequest.reftexT02 == ""
        ) {
          notify("Aktivite Türünü Seçiniz", "error", 1000);
          return;
        }
        if (
          this.editRequest.reftexT01 == null ||
          this.editRequest.reftexT01 == ""
        ) {
          notify("Aktivite DAC Bilgisi Seçiniz", "error", 1000);
          return;
        }
      }

      this.$vs.loading();
      this.$http
        .put("EmailActivite/Update", this.editRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Şablon Güncelleme başarılı.",
            color: "success",
            position: "top-center",
          });
          this.InitData();
          this.editSablonPopup = false;

          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },

    async editRecords(e) {
      this.$vs.loading();

      let newRecordRequest = {
        id: e.data.id,
        REFTEXT01: e.data.reftexT01,
        REFTEXT02: e.data.reftexT02,
        REFTEXT03: e.data.reftexT03,
        REFTEXT04: "",
        REFTEXT05: "",
        REFTEXT06: "",
        REFTEXT07: "",
        REFTEXT08: "",
        REFTEXT09: "",
        REFTEXT10: "",
      };

      this.$http
        .put("GenelAmacli/Update", newRecordRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kullanıcı güncellendi.",
            color: "success",
            position: "top-center",
          });
          this.InitUsers();
        })
        .catch((error) => {
          window.setTimeout(function () {
            e.component.cancelEditData();
          }, 0);
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.InitUsers();
        });
    },

    async getDacs() {
      this.kriterler1 = {
        queryKey: "GetDacs",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.dacs = JSON.parse(response.data.data.dataJson);
    },
    async getTypes() {
      this.kriterler1 = {
        queryKey: "GetActivityTypes",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.types = JSON.parse(response.data.data.dataJson);
    },
    async getDatawithServer(code) {
      var response = await this.$http.get("v1/Dynamic/GetAll?queryKey=" + code);
      return response;
    },
    async getDatawithServerParams(code, params) {
      var request = {
        queryKey: code,
        args: params,
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetAllWithParams",
        request
      );
      return response;
    },
  },
  mounted() {},
};
</script>
<style scoped>
.options {
  padding: 20px;
  margin-top: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}
</style>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
